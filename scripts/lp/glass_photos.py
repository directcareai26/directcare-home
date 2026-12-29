# Crops the source photos to lp/assets/<slug>-{m,w}.webp. File names stay neutral (analytics can see them).
#   python3 scripts/lp/glass_photos.py <folder with 1.png .. 9.png>
import sys
from PIL import Image
SRC, W, H = sys.argv[1], 2048, 1360
# slug: (photo, horizontal focus %, mirrored strip added on top so the head clears the glass bar)
P = {'a6': (1, 47, 0), 'a7': (2, 50, 0), 'a8': (3, 46, 120), 'a9': (4, 51, 0),
     'a10': (5, 50, 0), 'a11': (7, 50, 0), 'a12': (8, 50, 120), 'a13': (9, 50, 0)}
for slug, (n, x, ext) in P.items():
    im = Image.open(f'{SRC}/{n}.png').convert('RGB')
    im = im.resize((W, H), Image.LANCZOS) if im.size != (W, H) else im
    if ext:
        c = Image.new('RGB', (W, H + ext)); c.paste(im.crop((0, 0, W, ext)).transpose(Image.FLIP_TOP_BOTTOM), (0, 0)); c.paste(im, (0, ext)); im = c
    im.resize((1800, round(im.height * 1800 / W)), Image.LANCZOS).save(f'lp/assets/{slug}-w.webp', quality=78, method=6)
    cw = 1224; left = round((W - cw) * x / 100)
    m = im.crop((left, 0, left + cw, im.height))
    m.resize((1000, round(im.height * 1000 / cw)), Image.LANCZOS).save(f'lp/assets/{slug}-m.webp', quality=76, method=6)
