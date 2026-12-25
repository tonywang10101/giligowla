#!/usr/bin/env bash
# 重新產生標題字型子集（粉圓 Huninn，SIL OFL 1.1）。改了頁面文字後跑一次。
# 需要：python3、網路（只在第一次下載原始字型時）。
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p _work
if [ ! -f _work/huninn.ttf ]; then
  curl -sL -o _work/huninn.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/huninn/Huninn-Regular.ttf"
fi
if [ ! -x _work/venv/bin/pyftsubset ]; then
  python3 -m venv _work/venv
  _work/venv/bin/pip install -q fonttools brotli
fi
# 收集頁面上用到的字（HTML＋JS）再加上 ASCII 與常用標點
_work/venv/bin/python - <<'PY'
import pathlib
chars=set()
for p in ["index.html","privacy.html","guide.html","assets/js/guide.js",*map(str,sorted(pathlib.Path("notes").glob("*.html"))),"assets/js/main.js","assets/js/config.js","og.html"]:
    f=pathlib.Path(p)
    if f.exists(): chars|=set(f.read_text(encoding="utf-8"))
chars|=set(chr(c) for c in range(0x20,0x7f))
chars|=set("，。、；：？！「」『』（）《》〈〉…—～・／％＋－＝①②③④⑤▲▶✓★←→↩")
pathlib.Path("_work/chars.txt").write_text("".join(sorted(c for c in chars if c.isprintable())),encoding="utf-8")
PY
_work/venv/bin/pyftsubset _work/huninn.ttf --text-file=_work/chars.txt --flavor=woff2 \
  --layout-features='*' --output-file=assets/fonts/huninn-subset.woff2
ls -la assets/fonts/huninn-subset.woff2
