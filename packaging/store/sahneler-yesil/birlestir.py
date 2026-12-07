"""Composite feature screenshots into green-screen scenes. Usage: birlestir.py <store_dir> <lang>"""
import sys, numpy as np
from PIL import Image, ImageFilter, ImageDraw, ImageFont

store, lang = sys.argv[1], sys.argv[2]
Y = f'{store}/yakalama'
SC = f'{store}/sahneler-yesil'
OUT = f'{store}/screenshots'

def coeffs(dst, src):
    A, B = [], []
    for (x, y), (u, v) in zip(dst, src):
        A.append([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.append(u)
        A.append([0, 0, 0, x, y, 1, -v * x, -v * y]); B.append(v)
    return np.linalg.solve(np.array(A, float), np.array(B, float)).tolist()

def with_titlebar(shot, pad=34):
    """Add a thin window title bar above the client-area capture."""
    W, H = shot.size
    c = Image.new('RGB', (W, H + pad), (32, 32, 32))
    c.paste(shot, (0, pad))
    d = ImageDraw.Draw(c)
    try:
        f = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', int(pad * 0.36))
    except OSError:
        f = ImageFont.load_default()
    d.text((16, pad / 2), 'kobiSTEP', fill=(230, 230, 230), font=f, anchor='lm')
    return c

def place(scene, shot, out, x0=0):
    bg = Image.open(scene).convert('RGB')
    a = np.asarray(bg).astype(int)
    m = (a[:, :, 1] > 150) & (a[:, :, 0] < 120) & (a[:, :, 2] < 120) & (a[:, :, 1] - a[:, :, 0] > 80)
    ys, xs = np.nonzero(m)
    s, d = xs + ys, xs - ys
    tl = (xs[s.argmin()], ys[s.argmin()]); br = (xs[s.argmax()], ys[s.argmax()])
    tr = (xs[d.argmax()], ys[d.argmax()]); bl = (xs[d.argmin()], ys[d.argmin()])
    # crop screenshot to the monitor's aspect (keep left edge: toolbar lives there)
    mw = (np.hypot(tr[0] - tl[0], tr[1] - tl[1]) + np.hypot(br[0] - bl[0], br[1] - bl[1])) / 2
    mh = (np.hypot(bl[0] - tl[0], bl[1] - tl[1]) + np.hypot(br[0] - tr[0], br[1] - tr[1])) / 2
    W, H = shot.size
    if W / H > mw / mh:
        cw = int(H * mw / mh)
        x0 = min(x0, W - cw)
        shot = shot.crop((x0, 0, x0 + cw, H))
    else:
        shot = shot.crop((0, 0, W, int(W * mh / mw)))
    W, H = shot.size
    warped = shot.transform(bg.size, Image.PERSPECTIVE,
                            coeffs([tl, tr, br, bl], [(0, 0), (W, 0), (W, H), (0, H)]), Image.BICUBIC)
    mask = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(0.8))
    bg.paste(Image.eval(warped, lambda v: int(v * 0.96)), (0, 0), mask)
    h = int(bg.width * 9 / 16); cy = (min(tl[1], tr[1]) + max(bl[1], br[1])) // 2
    top = max(0, min(bg.height - h, cy - h // 2))
    bg.crop((0, top, bg.width, top + h)).resize((1920, 1080), Image.LANCZOS).save(out)
    print(out, 'monitor', tl, tr, br, bl)

ld = lambda n: Image.open(f'{Y}/{lang}-{n}.png').convert('RGB')
# hero: thin title bar, then trim the right edge of the viewport to reach exactly 16:9
hero = with_titlebar(ld('agac'))
hero.save(f'{OUT}/{lang}-1-uygulama.png'); print('1-uygulama')
place(f'{SC}/office.png', with_titlebar(ld('kesit')), f'{OUT}/{lang}-2-ofis.png')
place(f'{SC}/workshop.png', with_titlebar(ld('olcu')), f'{OUT}/{lang}-3-atolye.png')
place(f'{SC}/meeting.png', with_titlebar(ld('gizli-cizgi')), f'{OUT}/{lang}-4-toplanti.png', x0=40)
