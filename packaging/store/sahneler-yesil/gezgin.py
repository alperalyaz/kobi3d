"""Explorer thumbnail screenshot for the Store: crops the file area of yakalama/gezgin.png (Explorer window
capture, extra large icons) and puts a heading above it. Usage: gezgin.py <store_dir>"""
import sys
from PIL import Image, ImageDraw, ImageFont

store = sys.argv[1]
src = Image.open(f'{store}/yakalama/gezgin.png').convert('RGB')
bg = src.getpixel((1100, 940))  # Explorer content background
# hide the focus rectangle around the first item
d = ImageDraw.Draw(src)
d.rectangle((216, 178, 488, 460), outline=bg, width=3)
body = src.crop((206, 172, 1906, 1000))  # file area only (no Turkish address bar, menu or sidebar)

TEXT = {
    'tr': ('Dosyayı açmadan görün', 'STEP, IGES ve STL dosyaları Windows Gezgini\'nde 3D küçük resim olarak görünür'),
    'en': ('See it without opening it', 'STEP, IGES and STL files show 3D thumbnails right in File Explorer'),
}
fb = ImageFont.truetype('C:/Windows/Fonts/segoeuib.ttf', 60)
fr = ImageFont.truetype('C:/Windows/Fonts/segoeui.ttf', 34)
for lang, (title, sub) in TEXT.items():
    c = Image.new('RGB', (1920, 1080), bg)
    top = 200
    s = (1080 - top - 10) / body.height
    b = body.resize((int(body.width * s), 1080 - top - 10), Image.LANCZOS)
    c.paste(b, ((1920 - b.width) // 2, top))
    dr = ImageDraw.Draw(c)
    dr.text((960, 78), title, fill=(240, 240, 240), font=fb, anchor='mm')
    dr.text((960, 145), sub, fill=(170, 185, 205), font=fr, anchor='mm')
    out = f'{store}/screenshots/{lang}-5-gezgin.png'
    c.save(out)
    print(out)
