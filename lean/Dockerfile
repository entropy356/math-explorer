# Build from the lean/ directory. Only the compiled libraries enter the runtime.
FROM debian:bookworm-slim AS compiler
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates git curl zstd build-essential && rm -rf /var/lib/apt/lists/*
RUN curl -fsSL --retry 3 https://releases.lean-lang.org/lean4/v4.19.0/lean-4.19.0-linux.tar.zst -o /tmp/lean.tar.zst \
 && echo "6fe3ce97a58f44e2b3567d455b994eacec5bfe9ae7774f2a573444480ba813fe  /tmp/lean.tar.zst" | sha256sum -c - \
 && mkdir /opt/lean && tar --zstd -xf /tmp/lean.tar.zst --strip-components=1 -C /opt/lean && rm /tmp/lean.tar.zst
ENV PATH="/opt/lean/bin:${PATH}"
RUN git clone --depth=1 --branch v4.19.0 https://github.com/leanprover-community/mathlib4.git /math
WORKDIR /math
RUN lake exe cache get Mathlib/Analysis/SpecialFunctions/Trigonometric/ArctanDeriv.lean Mathlib/Analysis/SpecialFunctions/Log/Deriv.lean Mathlib/Tactic/Ring.lean \
 && mkdir /compiled && for dir in .lake/packages/*/.lake/build/lib/lean .lake/build/lib/lean; do \
      if [ -d "$dir" ]; then cp -a "$dir"/. /compiled/; fi; done \
 && find /compiled -type f ! -name '*.olean' -delete
FROM debian:bookworm-slim
RUN apt-get update && apt-get install -y --no-install-recommends libgmp10 libstdc++6 && rm -rf /var/lib/apt/lists/*
COPY --from=compiler /opt/lean /opt/lean
COPY --from=compiler /compiled /compiled
ENV LEAN_PATH=/compiled
USER 65534:65534
WORKDIR /tmp
RUN printf 'import Mathlib.Tactic.Ring\nimport Mathlib.Analysis.SpecialFunctions.Trigonometric.ArctanDeriv\nimport Mathlib.Analysis.SpecialFunctions.Log.Deriv\n#check Real.hasDerivAt_arctan\n' | /opt/lean/bin/lean --stdin
ENTRYPOINT ["/opt/lean/bin/lean","--stdin","--json","-j1"]
