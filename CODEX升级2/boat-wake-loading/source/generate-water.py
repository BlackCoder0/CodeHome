"""烘焙无缝手绘夜海；浏览器只需平铺、漂移，不逐帧计算所有笔触。"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

width = height = 1024
rng = np.random.default_rng(19)
y, x = np.mgrid[:height, :width].astype(float)

def noise(nx, ny):
    lattice = rng.random((ny, nx))
    gx, gy = x * nx / width, y * ny / height
    ix, iy = gx.astype(int), gy.astype(int)
    fx, fy = gx - ix, gy - iy
    fx, fy = fx * fx * (3 - 2 * fx), fy * fy * (3 - 2 * fy)
    lower = lattice[iy % ny, ix % nx] * (1 - fx) + lattice[iy % ny, (ix + 1) % nx] * fx
    upper = lattice[(iy + 1) % ny, ix % nx] * (1 - fx) + lattice[(iy + 1) % ny, (ix + 1) % nx] * fx
    return lower * (1 - fy) + upper * fy


wash = noise(3, 13) * .7 + noise(8, 26) * .3
pigment = (np.floor(wash * 5) / 4)[..., None]
dark, light = np.array([12.75, 39.525, 52.275]), np.array([19.125, 56.1, 67.575])
rgb = dark + (light - dark) * pigment + rng.normal(0, .5, (height, width, 1))
image = Image.fromarray(np.uint8(np.clip(rgb, 0, 255))).convert('RGBA')
ink = Image.new('RGBA', (width * 2, height * 2))
draw = ImageDraw.Draw(ink)
for row in range(16):
    for col in range(8):
        start_x = col * 128 + rng.uniform(20, 62)
        start_y = row * 64 + rng.uniform(15, 47)
        span, phase = rng.uniform(25, 58), rng.uniform(0, np.pi)
        points = [(start_x + t, start_y + np.sin(t * .07 + phase) * 3) for t in np.arange(0, span, 1)]
        for offset, color, stroke in [(2, (4, 26, 38, 80), 4), (0, (78, 127, 137, 105), 2)]:
            draw.line([(int(px * 2), int((py + offset) * 2)) for px, py in points], fill=color, width=stroke)
        if rng.random() > .68:
            draw.line([(int(px * 2), int((py + 6) * 2)) for px, py in points[5:-4]], fill=(78, 127, 137, 64), width=2)
image = Image.alpha_composite(image, ink.resize((width, height), Image.Resampling.LANCZOS))
assert image.size == (1024, 1024) and image.getextrema()[3] == (255, 255)
image.convert('RGB').save(Path(__file__).resolve().parents[1] / 'assets' / 'water.png', optimize=True)

# A reusable irregular foam strip gives the software-rendering path the same white froth.
foam_height = 96
fy, fx = np.mgrid[:foam_height, :width].astype(float)
churn = noise(52, 96)[:foam_height]
grain = noise(256, 256)[:foam_height]
distance = fy - 32 - np.sin(fx * np.pi * 28 / width) * 1.7

def smoothstep(low, high, value):
    t = np.clip((value - low) / (high - low), 0, 1)
    return t * t * (3 - 2 * t)


crest = np.exp(-((distance - 1 - churn * 2) / (2.6 + churn * 1.8)) ** 2) * (.82 + grain * .18)
fringe = np.exp(-((distance - 5 - churn * 8) / 8) ** 2) * smoothstep(.28, .7, churn) * .72
spray = np.exp(-((distance + 3) / 5.5) ** 2) * smoothstep(.47, .77, grain) * .85
echo = np.exp(-((distance - 20 - churn * 10) / 2) ** 2) * smoothstep(.35, .8, churn) * .2
alpha = np.clip(crest + fringe + spray + echo, 0, .97)
# Eight feathered stamps overlap along the curve, avoiding straight segment seams.
alpha *= np.sin(np.pi * (fx % 128) / 128) ** 2
rgba = np.empty((foam_height, width, 4), dtype=np.uint8)
rgba[:, :, :3] = [240, 251, 249]
rgba[:, :, 3] = np.uint8(alpha * 255)
Image.fromarray(rgba).save(Path(__file__).resolve().parents[1] / 'assets' / 'foam.png', optimize=True)
