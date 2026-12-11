"""Clean generated originals before tools/make-photos.py.

usage: python3 tools/prepare-originals.py <folder with generated files> <output folder>

Photos (prompts 1-40): removes the Gemini sparkle in the bottom-right corner by reversing its blend
(original = (seen - a*255) / (1 - a), with the mark's alpha measured once from all 40 photos and stored in
tools/gemini-mark-alpha.png, peak 0.31), heals its thin anti-aliased edge and adds matching grain back, then
trims any plain white frame around the picture. Cut-outs (41-50): removes the white background, including
white holes inside the object, and keeps a soft edge. Files named "...-alt" are skipped.
Needs: pip install pillow numpy scipy opencv-python-headless
"""
import glob, os, sys
import cv2, numpy as np
from PIL import Image
from scipy.ndimage import binary_dilation, binary_erosion, label

HERE = os.path.dirname(os.path.abspath(__file__))
A = np.asarray(Image.open(os.path.join(HERE, 'gemini-mark-alpha.png')), dtype=float) / 255 * 0.31
R, OFF, GAIN = A.shape[0] // 2, 90, 1.03   # the mark sits 90 px in from the right and bottom edges
BAND = (binary_dilation(A > 0.12, iterations=2) & ~binary_erosion(A > 0.2, iterations=2)).astype(np.uint8) * 255
rng = np.random.default_rng(7)

def unmark(im):
    h, w, _ = im.shape; y0, x0 = h - OFF - R, w - OFF - R
    a = (A * GAIN)[..., None]
    reg = np.clip((im[y0:y0 + 2 * R, x0:x0 + 2 * R] - a * 255) / (1 - a), 0, 255)
    u8 = np.ascontiguousarray(reg.round().astype(np.uint8))
    out = cv2.inpaint(u8, BAND, 3, cv2.INPAINT_TELEA).astype(float)
    g = u8.astype(float).mean(2); sd = (g - cv2.GaussianBlur(g, (0, 0), 1.5))[BAND == 0].std()
    noise = cv2.GaussianBlur(rng.normal(0, sd * 1.3, g.shape), (0, 0), 0.6)
    out[BAND > 0] += noise[BAND > 0][:, None]
    im[y0:y0 + 2 * R, x0:x0 + 2 * R] = np.clip(out, 0, 255)
    return im

def trim_white(im, thr=236):
    g = im.mean(2); h, w = g.shape
    light = lambda line: (line > thr).mean() > 0.97
    t = 0
    while t < h // 4 and light(g[t]): t += 1
    b = h
    while b > h * 3 // 4 and light(g[b - 1]): b -= 1
    l = 0
    while l < w // 4 and light(g[:, l]): l += 1
    r = w
    while r > w * 3 // 4 and light(g[:, r - 1]): r -= 1
    if (t, b, l, r) != (0, h, 0, w): t, l, b, r = t + 6, l + 6, b - 6, r - 6
    return im[t:b, l:r]

def cut_out(a):
    d = np.maximum(255 - a.min(2), (a.max(2) - a.min(2)) * 1.5)   # distance from white
    near = d < 14
    lab, _ = label(near)
    edge = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]]))) - {0}
    bg = np.isin(lab, list(edge))
    hole, _ = label(d < 9); hs = np.bincount(hole.ravel())
    for i in range(1, len(hs)):
        if hs[i] >= 250 and d[hole == i].mean() < 4: bg |= binary_dilation(hole == i, iterations=2) & near
    lf, nf = label(~bg); sz = np.bincount(lf.ravel())
    fg = np.isin(lf, [i for i in range(1, nf + 1) if sz[i] >= 400])
    band = binary_dilation(fg, iterations=3) & ~cv2.erode(fg.astype(np.uint8), np.ones((5, 5))).astype(bool)
    al = fg.astype(float); al[band] = np.clip((d - 6) / 50, 0, 1)[band]
    al = np.clip(cv2.GaussianBlur(al, (0, 0), 0.6), 0, 1); al[al < 0.03] = 0
    m = al[..., None]
    rgb = np.clip(np.where(m > 0.02, (a - (1 - m) * 255) / np.maximum(m, 0.02), 0), 0, 255)
    out = np.dstack([rgb, al * 255]).round().astype(np.uint8)
    ys, xs = np.where(al > 0.02); p = 12
    return out[max(ys.min() - p, 0):ys.max() + p + 1, max(xs.min() - p, 0):xs.max() + p + 1]

if __name__ == '__main__':
    src, dst = sys.argv[1:3]; os.makedirs(dst, exist_ok=True)
    for f in sorted(glob.glob(os.path.join(src, '*'))):
        n = os.path.splitext(os.path.basename(f))[0]
        if n.endswith('-alt') or not n[:1].isdigit(): continue
        k = int(n.split('-')[0])
        a = np.asarray(Image.open(f).convert('RGB'), dtype=float)
        if k <= 40: Image.fromarray(trim_white(unmark(a)).round().astype(np.uint8)).save(os.path.join(dst, n + '.png'))
        else: Image.fromarray(cut_out(a), 'RGBA').save(os.path.join(dst, n + '.png'))
        print(n)
