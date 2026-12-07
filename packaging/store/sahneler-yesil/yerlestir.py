"""Places a real screenshot onto the green (#00FF00) monitor of a scene, with perspective.
Output is cropped to 16:9 and resized to 1920x1080 (Microsoft Store screenshot size).
Usage: python yerlestir.py <scene.png> <screenshot.png> <out.png>   (needs: pip install numpy pillow)"""
import sys
import numpy as np
from PIL import Image, ImageFilter

def coeffs(dst, src):
    A, B = [], []
    for (x, y), (u, v) in zip(dst, src):
        A.append([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.append(u)
        A.append([0, 0, 0, x, y, 1, -v * x, -v * y]); B.append(v)
    return np.linalg.solve(np.array(A, float), np.array(B, float)).tolist()

scene, shot, out = sys.argv[1:4]
bg = Image.open(scene).convert('RGB')
a = np.asarray(bg).astype(int)
m = (a[:, :, 1] > 150) & (a[:, :, 0] < 120) & (a[:, :, 2] < 120) & (a[:, :, 1] - a[:, :, 0] > 80)
ys, xs = np.nonzero(m)
s, d = xs + ys, xs - ys
tl = (xs[s.argmin()], ys[s.argmin()]); br = (xs[s.argmax()], ys[s.argmax()])
tr = (xs[d.argmax()], ys[d.argmax()]); bl = (xs[d.argmin()], ys[d.argmin()])
sc = Image.open(shot).convert('RGB'); W, H = sc.size
warped = sc.transform(bg.size, Image.PERSPECTIVE, coeffs([tl, tr, br, bl], [(0, 0), (W, 0), (W, H), (0, H)]), Image.BICUBIC)
mask = Image.fromarray((m * 255).astype('uint8')).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(0.8))
bg.paste(Image.eval(warped, lambda v: int(v * 0.96)), (0, 0), mask)
h = int(bg.width * 9 / 16); cy = (min(tl[1], tr[1]) + max(bl[1], br[1])) // 2
top = max(0, min(bg.height - h, cy - h // 2))
bg.crop((0, top, bg.width, top + h)).resize((1920, 1080), Image.LANCZOS).save(out)
print(out)
