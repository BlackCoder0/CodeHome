"""生成《追光》纸雕灯箱与《原稿/色纸》烫金背面所需素材。输入只用 assets/bg_big2.webp。"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np
import os
from scipy import ndimage
from scipy.ndimage import gaussian_filter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'assets', 'bg_big2.webp')
OUT = os.path.join(ROOT, 'assets', 'gen')
os.makedirs(OUT, exist_ok=True)

FONT_PIXEL = os.path.join(ROOT, 'assets', 'site-pixel.ttf')
FONT_CN = 'C:/Windows/Fonts/msyhbd.ttc'
FONT_CN_REG = 'C:/Windows/Fonts/msyh.ttc'
FONT_BRUSH = 'C:/Windows/Fonts/STXINGKA.TTF'
FONT_KAI = 'C:/Windows/Fonts/STKAITI.TTF'

im = Image.open(SRC).convert('RGB')
W, H = im.size
a = np.asarray(im).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
lum = 0.299 * r + 0.587 * g + 0.114 * b

# ---------------------------------------------------------------
# 1. 天空 / 人物 蒙版
# ---------------------------------------------------------------
cand = ((b - r) > 44) & (b > 115)
lab, _ = ndimage.label(cand)
border_labels = set(np.unique(np.concatenate([lab[0], lab[-1], lab[:, 0], lab[:, -1]])).tolist()) - {0}
sky = np.isin(lab, list(border_labels))
char = ~sky
char_soft = gaussian_filter(char.astype(np.float32), 1.3)
char_a = np.clip((char_soft - 0.62) / 0.28, 0, 1)

# ---------------------------------------------------------------
# 2. 追光：天空层（去掉人物，按行插值补出干净天空）
# ---------------------------------------------------------------
fill = a.copy()
for y in range(H):
    row = np.where(sky[y])[0]
    if len(row) >= 2:
        xs0, xs1 = row[0], row[-1]
        left_col, right_col = a[y, xs0], a[y, xs1]
        xs = np.arange(W, dtype=np.float32)
        t = np.clip((xs - xs0) / max(1, xs1 - xs0), 0, 1)[:, None]
        lin = left_col[None, :] * (1 - t) + right_col[None, :] * t
        mask = ~sky[y]
        fill[y, mask] = lin[mask]
fill_blur = np.stack([gaussian_filter(fill[..., c], 12) for c in range(3)], axis=-1)
# blend: keep blur deep inside character, keep original sky elsewhere
inner = ~binary_dilate_safe(sky) if False else ~ndimage.binary_dilation(sky, iterations=0)
sky_layer = np.where(sky[..., None], a, fill_blur)
Image.fromarray(np.clip(sky_layer, 0, 255).astype(np.uint8)).save(os.path.join(OUT, 'sky_color.jpg'), quality=92)

ivory = np.array([244, 238, 226], np.float32)
sky_lum = 0.299 * sky_layer[..., 0] + 0.587 * sky_layer[..., 1] + 0.114 * sky_layer[..., 2]
lo, hi = np.percentile(sky_lum, [2, 98])
k = np.clip((sky_lum - lo) / max(1.0, hi - lo), 0, 1)
paper = ivory[None, None, :] * (0.86 + 0.16 * k[..., None])
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
glow = np.clip(1 - np.hypot(xx / W - 0.32, yy / H - 0.22) / 0.85, 0, 1)
paper = paper + glow[..., None] * np.array([9, 5, 0], np.float32)
Image.fromarray(np.clip(paper, 0, 255).astype(np.uint8)).save(os.path.join(OUT, 'sky_paper.jpg'), quality=90)

# 人物彩色层
Image.fromarray(np.dstack([a, char_a * 255]).astype(np.uint8), 'RGBA').save(os.path.join(OUT, 'char_color.png'), optimize=True)

# 人物纸雕线稿层（象牙纸 + 明暗淡墨 + 墨线）
lum_s = gaussian_filter(lum, 0.8)
gx = ndimage.sobel(lum, axis=1)
gy = ndimage.sobel(lum, axis=0)
edge = np.clip(np.hypot(gx, gy) / 255.0, 0, 1)
lum_n = lum / 255.0
shade = 0.80 + 0.20 * np.clip(lum_n * 1.05, 0, 1)
base = ivory[None, None, :] * shade[..., None]
wash = np.clip((0.50 - lum_n) * 1.1, 0, 1)
base = base * (1 - 0.35 * wash[..., None])
ink_amt = np.clip((0.36 - lum_n) * 1.9 + edge * 5.5, 0, 1)
ink_amt = np.clip(gaussian_filter(ink_amt, 0.4), 0, 1) * 0.92
ink = np.array([28, 38, 54], np.float32)
col = base * (1 - ink_amt[..., None]) + ink * ink_amt[..., None]
Image.fromarray(np.dstack([np.clip(col, 0, 255), char_a * 255]).astype(np.uint8), 'RGBA').save(os.path.join(OUT, 'char_paper.png'), optimize=True)

# 纸背剪影
sil = np.zeros((H, W, 4), np.uint8)
sil[..., 0], sil[..., 1], sil[..., 2] = 214, 204, 186
sil[..., 3] = (char_a * 255).astype(np.uint8)
Image.fromarray(sil, 'RGBA').save(os.path.join(OUT, 'char_sil.png'), optimize=True)

# ---------------------------------------------------------------
# 3. 色纸：4:5 正面裁切 + 烫金背面 + 全息遮罩
# ---------------------------------------------------------------
cx0, cx1 = int(0.285 * W), int(0.735 * W)
cy0, cy1 = int(0.02 * H), int(0.98 * H)
CW, CH = 1200, 1500
crop = im.crop((cx0, cy0, cx1, cy1)).resize((CW, CH), Image.LANCZOS)
crop.save(os.path.join(OUT, 'foil_front.jpg'), quality=93)

cg = np.asarray(crop.convert('L')).astype(np.float32)
cgs = gaussian_filter(cg, 1.3)
cgx = ndimage.sobel(cgs, axis=1)
cgy = ndimage.sobel(cgs, axis=0)
mag = np.hypot(cgx, cgy)
lo2, hi2 = np.percentile(mag, [78, 96])
m = np.clip((mag - lo2) / (hi2 - lo2 + 1e-6), 0, 1) ** 1.05
dark = np.clip((0.26 - cg / 255.0) * 2.6, 0, 1)
lines = np.clip(m * 0.92 + dark * 0.16, 0, 1)
lines = gaussian_filter(lines, 0.5)

# 深色卡面
Y, X = np.mgrid[0:CH, 0:CW].astype(np.float32)
d = np.hypot((X / CW - 0.5) / 0.62, (Y / CH - 0.42) / 0.72)
bg = np.zeros((CH, CW, 3), np.float32)
bg[..., 0] = 10 + 14 * np.clip(1 - d, 0, 1)
bg[..., 1] = 16 + 20 * np.clip(1 - d, 0, 1)
bg[..., 2] = 30 + 34 * np.clip(1 - d, 0, 1)
rs = np.random.RandomState(11)
bg += rs.normal(0, 2.2, (CH, CW, 1))

# 烫金渐层
gyv = np.clip((Y / CH + X / CW * 0.25) / 1.1, 0, 1)
stops = [(0.00, (252, 232, 170)), (0.28, (205, 152, 66)), (0.48, (248, 222, 150)),
         (0.70, (176, 122, 46)), (0.88, (246, 226, 168)), (1.00, (214, 168, 82))]
gold = np.zeros((CH, CW, 3), np.float32)
for c in range(3):
    gold[..., c] = np.interp(gyv, [s[0] for s in stops], [s[1][c] for s in stops])

out = bg * (1 - lines[..., None] * 0.94) + gold * (lines[..., None] * 0.94)
hl = np.roll(lines, 2, axis=0)
sh = np.roll(lines, -3, axis=0)
out = out + hl[..., None] * 0.22 * np.array([255, 246, 220], np.float32)
out = out * (1 - np.clip(sh[..., None] * 0.35, 0, 0.5))

back = Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), 'RGB')
dr = ImageDraw.Draw(back)
GOLD = (238, 208, 134)
GOLD_DIM = (170, 132, 68)
GOLD_DARK = (96, 70, 32)


def text(dst, xy, s, font, fill=GOLD, anchor='la', shadow=True):
    if shadow:
        dst.text((xy[0] + 2, xy[1] + 3), s, font=font, fill=(8, 10, 18), anchor=anchor)
    dst.text(xy, s, font=font, fill=fill, anchor=anchor)


def diamond(dst, x, y, r, fill=GOLD):
    dst.polygon([(x, y - r), (x + r, y), (x, y + r), (x - r, y)], outline=fill, width=2)
    dst.polygon([(x, y - r * 0.4), (x + r * 0.4, y), (x, y + r * 0.4), (x - r * 0.4, y)], fill=fill)


# 双层边框
dr.rectangle([40, 40, CW - 40, CH - 40], outline=GOLD_DIM, width=3)
dr.rectangle([54, 54, CW - 54, CH - 54], outline=GOLD, width=2)
dr.rectangle([64, 64, CW - 64, CH - 64], outline=GOLD_DARK, width=1)
for cx, cy in [(54, 54), (CW - 54, 54), (54, CH - 54), (CW - 54, CH - 54)]:
    diamond(dr, cx, cy, 15)

f_px_s = ImageFont.truetype(FONT_PIXEL, 17)
f_px = ImageFont.truetype(FONT_PIXEL, 22)
f_cn = ImageFont.truetype(FONT_CN, 30)
f_cn_big = ImageFont.truetype(FONT_CN, 56)
f_cn_s = ImageFont.truetype(FONT_CN_REG, 21)
f_brush = ImageFont.truetype(FONT_BRUSH, 92)

text(dr, (CW // 2, 88), 'CODERAINS ARCHIVE', f_px, anchor='ma')
text(dr, (CW // 2, 122), '原稿线稿  /  LINE ART', f_cn, fill=(236, 214, 158), anchor='ma')

# 左上角：No. 编号
text(dr, (92, 92), 'NO.071', f_px, anchor='la')
# 右上角：圆形印章
seal_c = (CW - 132, 132)
dr.ellipse([seal_c[0] - 46, seal_c[1] - 46, seal_c[0] + 46, seal_c[1] + 46], outline=GOLD, width=3)
dr.ellipse([seal_c[0] - 38, seal_c[1] - 38, seal_c[0] + 38, seal_c[1] + 38], outline=GOLD_DARK, width=1)
text(dr, seal_c, '071', f_px, anchor='mm', shadow=False)

# 底部信息
dr.line([96, CH - 176, CW - 96, CH - 176], fill=GOLD_DIM, width=2)
text(dr, (100, CH - 150), '阵雨', f_cn_big, fill=(247, 224, 158), anchor='la')
text(dr, (256, CH - 132), 'Zhenyu  /  Racing Suit', ImageFont.truetype(FONT_PIXEL, 16), fill=(214, 182, 110), anchor='la')
text(dr, (100, CH - 78), '墨间黑沢 绘   ·   全息色纸 1 of 1', f_cn_s, fill=(226, 204, 150), anchor='la')
diamond(dr, CW - 118, CH - 112, 13)
text(dr, (CW - 150, CH - 124), '色纸', ImageFont.truetype(FONT_KAI, 34), fill=(236, 212, 148), anchor='ra')

back = back.filter(ImageFilter.GaussianBlur(0.35))
back.save(os.path.join(OUT, 'foil_back.jpg'), quality=93)

# 全息遮罩（亮部 + 线稿处显影）
cl = cg / 255.0
mask = np.clip((cl - 0.58) * 1.9, 0, 1) * 0.85 + np.clip(mag / (hi2 + 1e-6), 0, 1) * 0.35
mask = np.clip(gaussian_filter(mask, 1.0), 0, 1)
Image.fromarray((mask * 255).astype(np.uint8)).save(os.path.join(OUT, 'foil_mask.png'))

# 小尺寸预览，便于检查
back.resize((480, 600)).save(os.path.join(ROOT, '_scratch', 'foil_back_preview.png'))
Image.fromarray(np.dstack([np.clip(col, 0, 255), char_a * 255]).astype(np.uint8), 'RGBA').resize((711, 400)).save(os.path.join(ROOT, '_scratch', 'char_paper_preview.png'))
Image.open(os.path.join(OUT, 'sky_paper.jpg')).resize((711, 400)).save(os.path.join(ROOT, '_scratch', 'sky_paper_preview.png'))
print('assets built ok')
