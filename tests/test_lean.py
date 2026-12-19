"""Run from the repo root with python3 -B -m unittest discover -s tests."""
import http.client
import json
import os
import subprocess
import threading
import unittest
from unittest.mock import patch

import serve


class ReportTest(unittest.TestCase):
    src = 'theorem atlas : True := by\n  trivial'

    def event(self, line, text, severity='information', column=0):
        return (json.dumps({
            'severity': severity, 'data': text,
            'pos': {'line': line + serve.PRELUDE.count('\n'), 'column': column}
        }) + '\n').encode()

    def audit(self, deps):
        return self.event(4, json.dumps(['4.19.0', deps]))

    def test_dependencies(self):
        for axioms, state in [([], 'checked'), (['Quot.sound', 'propext'], 'checked'),
                              (['Classical.choice', 'other'], 'conditional'),
                              (['myAssumption', 'sorryAx'], 'incomplete')]:
            with self.subTest(axioms=axioms):
                result = serve.report(self.src, self.audit(axioms), 0)
                self.assertEqual(result['state'], state)
                self.assertEqual(result['axioms'], axioms)

    def test_earlier_messages_cannot_substitute_for_audit(self):
        self.assertEqual(serve.report(self.src, b'', 0)['state'], 'unknown')
        info = self.event(1, '["4.19.0",[]]')
        self.assertEqual(serve.report(self.src, info, 0)['state'], 'unknown')
        with self.assertRaises(RuntimeError):
            serve.report(self.src, b'not json', 0)

    def test_error_overrides_audit_and_uses_editor_positions(self):
        output = self.event(2, 'wrong tactic', 'error', 2) + self.audit(['sorryAx'])
        result = serve.report(self.src, output, 1)
        self.assertEqual(result['state'], 'error')
        self.assertIsNone(result['axioms'])
        self.assertEqual(result['messages'][0], dict(line=2, column=3,
                                                     severity='error', text='wrong tactic'))


class LocalApiTest(unittest.TestCase):
    def test_only_local_json_reaches_checker(self):
        with serve.ThreadingHTTPServer(('127.0.0.1', 0), serve.Atlas) as server:
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                def post(source, origin='http://' + serve.HOST, host=serve.HOST):
                    conn = http.client.HTTPConnection(*server.server_address, timeout=3)
                    try:
                        conn.request('POST', '/api/lean', json.dumps({'source': source}),
                                     {'Content-Type':'application/json','Host':host,'Origin':origin})
                        return conn.getresponse().status
                    finally:
                        conn.close()

                with patch.object(serve, 'check', return_value={'state':'checked'}) as check:
                    self.assertEqual(post('test', origin='https://example.org'), 403)
                    self.assertEqual(post('test', host='example.org'), 403)
                    self.assertEqual(post(''), 400)
                    self.assertEqual(post('x' * (serve.LIMIT+1)), 400)
                    check.assert_not_called()
                    self.assertEqual(post(ReportTest.src), 200)
                    check.assert_called_once_with(ReportTest.src)
                    check.side_effect = FileNotFoundError()
                    self.assertEqual(post(ReportTest.src), 503)
            finally:
                server.shutdown()
                thread.join()


@unittest.skipUnless(os.environ.get('ATLAS_TEST_DOCKER') == '1', 'requires the local checker image')
class DockerTest(unittest.TestCase):
    def test_real_lean(self):
        for source, expected in [
            (ReportTest.src, 'checked'),
            ('theorem atlas : False := by trivial', 'error'),
            ('def atlas := 1', 'error'),
            ('axiom a : True\ntheorem atlas : True := a', 'conditional'),
            ('theorem aux : True := by sorry\ntheorem atlas : True := aux', 'incomplete'),
        ]:
            with self.subTest(source=source):
                self.assertEqual(serve.check(source)['state'], expected)

    def test_all_templates(self):
        js = """
const src=require('fs').readFileSync('lean.js','utf8')
const examples=require('vm').runInNewContext(src+
  '\\nleanExamples.map(e=>[e[0],leanSample(e,true),leanSample(e)])')
console.log(JSON.stringify(examples))
"""
        examples = json.loads(subprocess.check_output(['node','-e',js], cwd=serve.ROOT))
        self.assertTrue({'q'+str(i) for i in range(10)} <= {e[0] for e in examples})
        for name, solution, starter in examples:
            with self.subTest(name=name):
                self.assertEqual(serve.check(solution)['state'], 'checked')
                self.assertEqual(serve.check(starter)['state'], 'incomplete')
