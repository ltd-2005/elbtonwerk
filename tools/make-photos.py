"""Build the site's photos from cleaned originals.

usage: python3 tools/make-photos.py <folder with originals> [--force]

The folder holds one file per prompt, named as in docs/image-prompts.md ("2-iron-column-in-the-saal.png",
"42-gear-mic.png"); the leading number is ignored when matching. Photos (1-40) become AVIF and WebP at several
widths; cut-outs (41-50) keep their transparency. Quality is set per picture by measurement: the lowest quality
whose result still scores SSIM >= TARGET against the resized original, so smooth pictures stay small and busy
ones get the bits they need. Writes public/photos/* and src/assets/photos.json (read by src/core/files.ts).
Needs Pillow with AVIF support (pip install pillow numpy).
"""
import base64, io, json, os, re, sys, unicodedata
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageFilter

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
OUT = os.path.join(ROOT, 'public', 'photos')
MANIFEST = os.path.join(ROOT, 'src', 'assets', 'photos.json')
WIDTHS = [480, 800, 1200, 1600, 2048]  # never upscaled past the original
TARGET = 0.97                          # SSIM on luminance; above the usual 0.96, Đạt asked for high quality
AVIF_Q = list(range(54, 91, 4))
WEBP_Q = list(range(76, 96, 3))
GEAR_W = 720                           # floating gear is at most ~16vw wide, so 720 px covers 2x screens

def slugify(s):
    s = unicodedata.normalize('NFKD', s).encode('ascii', 'ignore').decode().lower()
    s = re.sub(r'[^a-z0-9]+', '-', s).strip('-')
    return s[:60].strip('-')

def lum(im):
    a = np.asarray(im.convert('RGB'), dtype=np.float64)
    return a[..., 0] * .299 + a[..., 1] * .587 + a[..., 2] * .114

def box(x, k=8):
    h, w = (x.shape[0] // k) * k, (x.shape[1] // k) * k
    return x[:h, :w].reshape(h // k, k, w // k, k).mean((1, 3))

def ssim(a, b):
    mx, my = box(a), box(b)
    vx, vy, cv = box(a * a) - mx ** 2, box(b * b) - my ** 2, box(a * b) - mx * my
    return float((((2 * mx * my + 6.5025) * (2 * cv + 58.5225)) / ((mx ** 2 + my ** 2 + 6.5025) * (vx + vy + 58.5225))).mean())

def enc(im, ext, q):
    b = io.BytesIO()
    if ext == 'avif': im.save(b, 'AVIF', quality=q, speed=4)
    else: im.save(b, 'WEBP', quality=q, method=6, alpha_quality=95)
    return b.getvalue()

def pick_q(ref, ext, qs):
    L = lum(ref.convert('RGB'))
    for q in qs:
        data = enc(ref, ext, q)
        if ssim(L, lum(Image.open(io.BytesIO(data)))) >= TARGET: return q
    return qs[-1]

def build(path):
    name = os.path.basename(path)
    m = re.match(r'^(\d+)[-_ .]+(.*)\.[a-z]+$', name, re.I)
    n, stem = (int(m.group(1)), m.group(2)) if m else (0, os.path.splitext(name)[0])
    slug = slugify(stem)
    im = Image.open(path); im.load()
    cut = im.mode in ('RGBA', 'LA') or slug.startswith('gear-') or slug.startswith('cut-out')
    im = im.convert('RGBA' if cut else 'RGB')
    W, H = im.size
    base = f'{n}-{slug}' if n else slug
    ws = [w for w in WIDTHS if w < W] + [min(W, WIDTHS[-1])]
    # quality chosen on the 1200 px rendition (or the largest below it), then used for every width
    probe_w = max([w for w in ws if w <= 1200] or [ws[0]])
    probe = im.resize((probe_w, round(H * probe_w / W)), Image.LANCZOS)
    qa, qw = pick_q(probe, 'avif', AVIF_Q), pick_q(probe, 'webp', WEBP_Q)
    sizes = {}
    for w in ws:
        r = im.resize((w, round(H * w / W)), Image.LANCZOS) if w != W else im
        for ext, q in (('avif', qa), ('webp', qw)):
            data = enc(r, ext, q)
            open(os.path.join(OUT, f'{base}-{w}.{ext}'), 'wb').write(data)
            sizes[f'{w}.{ext}'] = len(data)
    entry = {'n': n, 'f': base, 'w': W, 'h': H, 'ws': ws, 'qa': qa, 'qw': qw}
    if cut:
        entry['cut'] = True
        if slug.startswith('gear-'):  # one file for the floating gear (also used as a CSS mask)
            g = im.resize((GEAR_W, round(H * GEAR_W / W)), Image.LANCZOS) if W > GEAR_W else im
            open(os.path.join(OUT, f'{base}-g.webp'), 'wb').write(enc(g, 'webp', 90))
            entry['g'] = f'{base}-g.webp'
    else:
        # tiny blurred preview, inlined, shown under the photo while it loads
        t = im.resize((24, max(1, round(24 * H / W))), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.6))
        b = io.BytesIO(); t.save(b, 'WEBP', quality=40)
        entry['lq'] = 'data:image/webp;base64,' + base64.b64encode(b.getvalue()).decode()
    return slug, entry, sizes

if __name__ == '__main__':
    src = sys.argv[1]
    os.makedirs(OUT, exist_ok=True)
    files = sorted(os.path.join(src, f) for f in os.listdir(src) if re.search(r'\.(png|jpe?g|webp|tiff?)$', f, re.I))
    for f in os.listdir(OUT):
        os.remove(os.path.join(OUT, f))
    man, total = {}, 0
    with ProcessPoolExecutor() as ex:
        for slug, entry, sizes in ex.map(build, files):
            man[slug] = entry
            big = max(w for w in entry['ws'] if w <= 1200)
            total += sum(sizes.values())
            print(f"{entry['n']:>2} {slug[:44]:44} {entry['w']}x{entry['h']} avif q{entry['qa']} webp q{entry['qw']}  1200w avif {sizes.get(f'{big}.avif', 0) // 1024} KB")
    man = dict(sorted(man.items(), key=lambda kv: kv[1]['n']))
    json.dump(man, open(MANIFEST, 'w'), indent=0, separators=(',', ':'))
    print(len(man), 'pictures,', total // 1024, 'KB in all formats and widths')
