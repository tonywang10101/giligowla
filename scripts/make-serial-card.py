#!/usr/bin/env python3
"""產生序號信裡的「打開信封」動畫 assets/img/mail/serial-card.gif。

需要：Google Chrome、ffmpeg、_work/huninn.ttf（先跑過 scripts/subset-font.sh）。
先畫一張放了所有影格的大圖，再切成 GIF。只播放一次，最後停在打開的卡片。
"""
import math, pathlib, random, subprocess, tempfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets/img/mail/serial-card.gif"
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
W, H, COLS, ROWS = 600, 400, 6, 6
N = COLS * ROWS
INK, PINK, PINKL, SUN, SUNL, MINT, MINTL = "#143A43", "#F24690", "#FDE3EF", "#FFD84D", "#FFF3B8", "#43B5CF", "#DDF3F7"

def seg(i, a, b):
    t = min(1, max(0, (i - a) / (b - a)))
    return t * t * (3 - 2 * t)

def card():
    return f'''<rect x="4" y="5" width="320" height="200" rx="16" fill="{INK}"/>
<rect width="320" height="200" rx="16" fill="{SUNL}" stroke="{INK}" stroke-width="3"/>
<image href="{(ROOT/'assets/img/duck.png').as_uri()}" x="18" y="30" width="104" height="98"/>
<text x="136" y="62" font-size="30">嘰哩呱啦</text>
<text x="136" y="92" font-size="21">公開測試序號卡</text>
<rect x="136" y="106" width="136" height="30" rx="15" fill="{PINK}" stroke="{INK}" stroke-width="2"/>
<text x="204" y="127" font-size="17" text-anchor="middle" style="fill:#fff">可以用 3 個月</text>
<line x1="16" y1="152" x2="304" y2="152" stroke="{INK}" stroke-width="2" stroke-dasharray="6 6"/>
<text x="160" y="182" font-size="18" text-anchor="middle">你的序號在下面 ↓</text>'''

def confetti(p):
    if p <= 0: return ""
    r, out = random.Random(7), []
    for k in range(26):
        a = 2 * math.pi * k / 26 + r.uniform(-.1, .1)
        d = r.uniform(.86, 1.08) * p
        x, y = 300 + math.cos(a) * 285 * d, 200 + math.sin(a) * 188 * d
        c = [PINK, SUN, MINT, "#fff"][k % 4]
        out.append(f'<rect x="{x-6:.1f}" y="{y-4:.1f}" width="12" height="8" rx="2" fill="{c}" stroke="{INK}" stroke-width="1.5" transform="rotate({r.randrange(360)} {x:.1f} {y:.1f})"/>')
    return "".join(out)

def frame(i):
    wig = math.sin(i * 1.6) * 3 if 2 <= i <= 8 else 0          # 信封抖一抖
    flap = 1 - 2 * seg(i, 9, 15)                               # 1 闔上，-1 打開
    rise = seg(i, 14, 22)                                      # 卡片升起
    big = seg(i, 23, 30)                                       # 卡片放大到最前面
    s = 1 + .5 * big
    cx, cy = 300, (283 - 138 * rise) * (1 - big) + 200 * big
    c = f'<g transform="translate({cx-160*s:.1f} {cy-100*s:.1f}) scale({s:.3f})">{card()}</g>'
    env = f'transform="translate(0 {350*big:.1f}) rotate({wig:.2f} 300 290)"'
    tri = f'<path d="M120 190 L300 {190+118*flap:.1f} L480 190 Z" fill="{PINKL if flap > 0 else PINK}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
    back = f'<rect x="120" y="190" width="360" height="196" rx="10" fill="{PINK}" stroke="{INK}" stroke-width="3"/>'
    front = f'<path d="M120 192 L300 306 L480 192 V376 Q480 386 470 386 H130 Q120 386 120 376 Z" fill="{PINKL}" stroke="{INK}" stroke-width="3" stroke-linejoin="round"/>'
    seal = f'<circle cx="300" cy="298" r="20" fill="{SUN}" stroke="{INK}" stroke-width="3"/><path d="M300 308 l-9 -9 a5.5 5.5 0 0 1 9 -6 a5.5 5.5 0 0 1 9 6 z" fill="{PINK}"/>' if i < 9 else ""
    hint = f'<text x="300" y="130" font-size="34" text-anchor="middle" opacity="{1-seg(i,8,11):.2f}">有一張卡片給你</text>'
    parts = [f'<g {env}>{back}{tri if flap <= 0 else ""}</g>']
    parts += [f'<g {env}>{front}</g>', confetti(seg(i, 26, 33)), c] if big > 0 else \
             [c if i >= 12 else "", f'<g {env}>{front}{tri if flap > 0 else ""}{seal}</g>']
    x, y = i % COLS * W, i // COLS * H
    return f'<svg style="left:{x}px;top:{y}px" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><rect width="{W}" height="{H}" fill="{MINTL}"/>{hint}{"".join(parts)}</svg>'

html = f'''<meta charset="utf-8"><style>@font-face{{font-family:H;src:url({(ROOT/'_work/huninn.ttf').as_uri()})}}
body{{margin:0}}svg{{position:absolute;overflow:hidden}}text{{font-family:H;fill:{INK}}}</style>''' + "".join(frame(i) for i in range(N))
with tempfile.TemporaryDirectory() as d:
    d = pathlib.Path(d); (d / "s.html").write_text(html, encoding="utf-8")
    subprocess.run([CHROME, "--headless", f"--user-data-dir={d/'p'}", "--hide-scrollbars", "--allow-file-access-from-files",
        "--force-device-scale-factor=1.5", "--virtual-time-budget=4000", f"--window-size={W*COLS},{H*ROWS}",
        f"--screenshot={d/'s.png'}", (d / "s.html").as_uri()], check=True, capture_output=True, timeout=60)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(d / "s.png"), "-filter_complex",
        f"untile={COLS}x{ROWS},setpts=N/12/TB,split[a][b];[a]palettegen=max_colors=160[p];[b][p]paletteuse=dither=none",
        "-r", "12", "-loop", "-1", str(OUT)], check=True, timeout=60)
print(OUT, OUT.stat().st_size // 1024, "KB")
