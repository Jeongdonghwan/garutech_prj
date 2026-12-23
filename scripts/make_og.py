"""페이지별 og 이미지(1200x630 JPEG) → public/og/<key>.jpg.  python -I scripts/make_og.py [--force]
사진 없이 남색 바탕 + 글자(쓸 수 있는 실제 사진이 없다). 네이버가 가운데 정사각형으로 자르므로 글자는 가운데 600px 안쪽.
키 = 경로의 칸을 '-' 로 이은 것(lib/site.ts ogKey 와 같게), 글자 = lib/pages.ts 의 kw + content/<key>.json 의 h1sub."""
import json, re, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'public' / 'og'
W, H, L, SW = 1200, 630, 300, 600
NAVY, RED = (31, 42, 99), (209, 40, 60)
_F = [(r'C:\Windows\Fonts\malgunbd.ttf', r'C:\Windows\Fonts\malgun.ttf'), ('/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc', '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc')]
BOLD, REG = next((f for f in _F if Path(f[0]).exists()), _F[0])


def wrap(d, text, font):
    lines, cur = [], ''
    for w in text.split():
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=font) <= SW: cur = t
        else: lines.append(cur); cur = w
    return lines + [cur] if cur else lines


def render(key, title, sub):
    im = Image.new('RGB', (W, H), NAVY); d = ImageDraw.Draw(im)
    for x in range(0, W, 300): d.line((x, 0, x, H), fill=(44, 56, 116))
    size = 78
    while True:
        f = ImageFont.truetype(BOLD, size); lines = wrap(d, title, f)
        if (len(lines) <= 3 and all(d.textlength(x, font=f) <= SW for x in lines)) or size <= 40: break
        size -= 4
    y = 290 - len(lines) * size * 0.62
    d.rectangle((L, y - 36, L + 70, y - 28), fill=RED)
    for ln in lines: d.text((L, y), ln, font=f, fill='white'); y += size * 1.2
    fs = ImageFont.truetype(REG, 30)
    for ln in wrap(d, sub, fs)[:2]: d.text((L, y + 14), ln, font=fs, fill=(214, 220, 240)); y += 42
    im.save(OUT / f'{key}.jpg', 'JPEG', quality=80, optimize=True, progressive=True)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    src = (ROOT / 'lib' / 'pages.ts').read_text(encoding='utf-8')
    hub = json.loads((ROOT / 'content' / 'hub.json').read_text(encoding='utf-8'))
    jobs = [('home', '진주 개인회생·개인파산', '신청자격 · 절차 · 관할 법원'), ('bbs-board.php', hub['h1'], hub['h1sub']), ('content-privacy', '개인정보처리방침', '')]
    for key, path, kw in re.findall(r"key: '([^']+)', path: '([^']+)', kw: '([^']+)'", src):
        sub = json.loads((ROOT / 'content' / f'{key}.json').read_text(encoding='utf-8'))['h1sub']
        jobs.append(('-'.join(x for x in path.split('/') if x), kw, sub))
    jobs = [j for j in jobs if '--force' in sys.argv or not (OUT / f'{j[0]}.jpg').exists()]
    for j in jobs: render(*j)
    print('og 생성', len(jobs))


if __name__ == '__main__':
    main()
