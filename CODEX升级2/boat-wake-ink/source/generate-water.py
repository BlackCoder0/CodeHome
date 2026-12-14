"""Generate a seamless pen-and-ink sea from code; no pixels from the reference screenshot."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

SIZE, SCALE = 1024, 2
rng = np.random.default_rng(273)
mask = Image.new("L", (SIZE*SCALE, SIZE*SCALE))
draw = ImageDraw.Draw(mask)
TAU = np.pi*2

def wave_y(xs, row):
    return (row + 7*np.sin(TAU*(2*xs/SIZE + 2*row/SIZE))
            + 3.5*np.sin(TAU*(5*xs/SIZE - 3*row/SIZE))
            + 1.2*np.sin(TAU*(17*xs/SIZE + 7*row/SIZE)))

def polygon_wrapped(xs, ys, thick):
    top = list(zip(xs, ys-thick/2))
    bottom = list(zip(xs[::-1], (ys+thick/2)[::-1]))
    for dx in [-SIZE, 0, SIZE]:
        for dy in [-SIZE, 0, SIZE]:
            if max(xs)+dx < 0 or min(xs)+dx > SIZE or max(ys)+dy < -10 or min(ys)+dy > SIZE+10:
                continue
            draw.polygon([(round((px+dx)*SCALE), round((py+dy)*SCALE)) for px,py in top+bottom], fill=255)

# Broad coherent swells carry broken strokes and darker tapered troughs.
for row in np.arange(0,SIZE,12.8):
    x = rng.uniform(-85,0)
    while x < SIZE:
        length = rng.uniform(36,176)
        xs = np.arange(x,x+length,1.6)
        pressure = .8 + .7*np.sin(TAU*(xs*3/SIZE-row*2/SIZE))**2
        if rng.random() < .42:
            pressure += rng.uniform(2.2,6)*np.sin(np.linspace(0,np.pi,len(xs)))**1.6
        taper = np.minimum(1,np.minimum(np.arange(len(xs))/4,(len(xs)-1-np.arange(len(xs)))/4))
        thickness = np.maximum(.3,pressure*taper+rng.normal(0,.16,len(xs)))
        ys = wave_y(xs,row)+rng.normal(0,.26,len(xs))
        polygon_wrapped(xs,ys,thickness)
        if rng.random()<.38:
            polygon_wrapped(xs[3:-4],ys[3:-4]+3.8,np.full(len(xs)-7,.5))
        x += length + rng.uniform(9,57)

# Occasional thicker, sweeping under-ridges supply the dark/white rhythm of the reference.
for _ in range(23):
    x,y = rng.uniform(0,SIZE,2)
    length = rng.uniform(65,155)
    xs = np.arange(x,x+length,1.5)
    ys = wave_y(xs,y)
    taper = np.sin(np.linspace(0,np.pi,len(xs)))**1.1
    polygon_wrapped(xs,ys,1+taper*rng.uniform(3,5))
    for offset in [5.5,9.5]:
        polygon_wrapped(xs[5:-7],ys[5:-7]+offset,np.full(len(xs)-12,.65))

alpha = np.asarray(mask.resize((SIZE,SIZE),Image.Resampling.LANCZOS)).astype(float)/255
paper_noise = rng.normal(0,.8,(SIZE,SIZE))
paper = np.array([237.,235.,220.]) + paper_noise[:,:,None]
tooth = np.clip(rng.normal(.93,.075,(SIZE,SIZE)),.62,1)
alpha *= tooth
ink = np.array([25.,34.,45.])
rgb = paper*(1-alpha[:,:,None])+ink*alpha[:,:,None]
out = Path(__file__).resolve().parents[1]/"assets"/"water.png"
Image.fromarray(np.uint8(np.clip(rgb,0,255))).save(out,optimize=True)
assert .08 < (alpha>.5).mean() < .4
print(f"Ink sea: {out}, ink coverage {(alpha>.5).mean():.1%}")
