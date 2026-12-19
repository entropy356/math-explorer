"""Loopback-only Math Atlas preview. No host execution of submitted Lean code."""
import json
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import secrets
import subprocess
import threading

ROOT = Path(__file__).resolve().parent
HOST = '127.0.0.1:8000'
IMAGE = 'math-atlas-lean:4.19.0'
LIMIT = 32 * 1024
MAX_OUTPUT = 96 * 1024
SLOTS = threading.BoundedSemaphore(2)
PUBLIC = {'/', '/index.html', '/style.css', '/paper.css', '/data.js', '/map.js',
          '/app.js', '/calculus.js', '/lean.js', '/packs.js',
          '/packs/ivory.json', '/packs/draft.json', '/packs/indigo.json'}
STANDARD = {'propext', 'Classical.choice', 'Quot.sound'}


# Have Lean identify the declaration and walk its transitive dependencies.
# A definition or an axiom named atlas is not a theorem.
PRELUDE = "import Lean.Elab.Command\nimport Lean.Util.CollectAxioms\n"
AUDIT = """
open Lean in
run_cmd do
  let some (.thmInfo _) := (← getEnv).find? `atlas
    | throwError "expected theorem atlas"
  let deps ← Lean.collectAxioms `atlas
  logInfo (Lean.toJson (Lean.versionString, deps.map fun n => n.toString)).compress
"""


def with_audit(source):
    return PRELUDE + source + AUDIT


def report(source, output, exitcode):
    """Map Lean positions to the editor, and accept only the appended audit result."""
    messages = []
    axioms = None
    version = None
    lines = source.count('\n') + 1
    audit_line = lines + 2  # run_cmd follows the open Lean line
    for line in output.decode('utf-8', errors='replace').splitlines():
        try:
            event = json.loads(line)
            severity, pos, text = event['severity'], event['pos'], event['data']
            row = int(pos['line']) - PRELUDE.count('\n')
            col = int(pos['column'])
            if not isinstance(text, str) or severity not in ('error','warning','information'):
                raise ValueError
            if row == audit_line and col == 0 and severity == 'information':
                version, axioms = json.loads(text)
                if not isinstance(version, str) or not isinstance(axioms, list) or not all(
                        isinstance(a, str) for a in axioms):
                    raise ValueError
                continue
        except (KeyError, TypeError, ValueError, RecursionError, OverflowError):
            raise RuntimeError('无法读取 Lean 输出，请检查所用模块并移除额外的终端输出。') from None
        if row == audit_line and text == 'expected theorem atlas':
            text = '未找到目标定理。请在顶层使用 theorem atlas，不能用 def 或 axiom 代替。'
        if not 1 <= row <= lines:
            row = 0
        messages.append(dict(severity=severity, line=row, column=col+1, text=text))
    if exitcode or any(m['severity']=='error' for m in messages):
        if not messages or exitcode not in (0, 1):
            raise RuntimeError('检查中断，请确认 Docker 已启动、镜像已构建且内存充足。')
        state = 'error'
        axioms = None
    elif axioms is None:
        state = 'unknown'
    elif 'sorryAx' in axioms:
        state = 'incomplete'
    elif set(axioms) - STANDARD:
        state = 'conditional'
    else:
        state = 'checked'
    return dict(state=state, axioms=axioms, messages=messages, version=version or '4.19.0')


def check(source):
    # No shell, host directories, network or credentials in the runner.
    name = 'atlas-' + secrets.token_hex(12)
    args = ['docker','run','--rm','--platform=linux/amd64','--pull=never','--name',name,'-i','--network=none',
            '--read-only','--user=65534:65534','--cap-drop=ALL','--security-opt=no-new-privileges',
            '--memory=2g','--memory-swap=2g','--cpus=1','--pids-limit=64',
            '--log-driver=none','--tmpfs=/tmp:rw,noexec,nosuid,size=16m',IMAGE]
    with subprocess.Popen(args, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          stderr=subprocess.DEVNULL) as process:
        timer = threading.Timer(25, process.kill)
        timer.start()
        try:
            try:
                process.stdin.write(with_audit(source).encode())
                process.stdin.close()
            except BrokenPipeError:
                pass
            output = process.stdout.read(MAX_OUTPUT+1)
            if len(output)>MAX_OUTPUT:
                process.kill()
                raise RuntimeError('输出过长，请减少打印内容。')
            code = process.wait()
            if code < 0:
                raise RuntimeError('检查超时或中断，请缩短证明。')
            return report(source,output,code)
        finally:
            timer.cancel()
            if process.poll() is None or process.returncode < 0:
                process.kill()
                subprocess.run(['docker','rm','-f',name], stdout=subprocess.DEVNULL,
                               stderr=subprocess.DEVNULL,timeout=5,check=False)


class Atlas(SimpleHTTPRequestHandler):
    timeout = 15

    def __init__(self,*args,**kwargs):
        super().__init__(*args,directory=str(ROOT),**kwargs)

    def end_headers(self):
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Frame-Options','DENY')
        super().end_headers()

    def send_head(self):
        if self.headers.get('Host') != HOST or self.path.split('?')[0] not in PUBLIC:
            self.send_error(404)
            return None
        return super().send_head()

    def reply(self,status,data):
        body=json.dumps(data,ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type','application/json; charset=utf-8')
        self.send_header('Content-Length',str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_POST(self):
        if (self.path!='/api/lean' or self.headers.get('Host')!=HOST
                or self.headers.get('Origin')!='http://'+HOST
                or self.headers.get('Content-Type')!='application/json'
                or 'Transfer-Encoding' in self.headers):
            return self.reply(403,{'error':'只接受本机地图的请求。'})
        try:
            size=int(self.headers.get('Content-Length','0'))
            if not 0<size<=LIMIT*2:
                raise ValueError
            source=json.loads(self.rfile.read(size))['source']
            if not isinstance(source,str) or not source.strip() or len(source.encode())>LIMIT:
                raise ValueError
        except (ValueError,KeyError,TypeError,RecursionError):
            return self.reply(400,{'error':'请输入不超过 32 KB 的 Lean 源码。'})
        if not SLOTS.acquire(False):
            return self.reply(429,{'error':'检查器忙，请稍后再试。'})
        try:
            result=check(source)
        except (OSError,subprocess.SubprocessError):
            return self.reply(503,{'error':'Docker 不可用。请启动 Docker 并构建 Lean 镜像。'})
        except RuntimeError as ex:
            return self.reply(503,{'error':str(ex)})
        finally:
            SLOTS.release()
        self.reply(200,result)


if __name__=='__main__':
    print('Math Atlas: http://'+HOST,flush=True)
    ThreadingHTTPServer(('127.0.0.1',8000),Atlas).serve_forever()
