"""Generate grayscale displacement maps for the displacement-map transition.
Run: python3 make-displacement-maps.py [OUT_DIR]  (needs numpy + Pillow). Default OUT_DIR: ./maps
All maps are procedural, so there is no licence question."""
import numpy as np
from PIL import Image
from pathlib import Path

N = 1024
rng = np.random.default_rng(7)
import sys
out = Path(sys.argv[1]) if len(sys.argv) > 1 else Path.cwd() / "maps"
out.mkdir(parents=True, exist_ok=True)

def value_noise(freq, seed):
    """Smooth tileable value noise at a given grid frequency."""
    r = np.random.default_rng(seed)
    g = r.random((freq, freq))
    x = np.linspace(0, freq, N, endpoint=False)
    i = x.astype(int); f = x - i
    f = f * f * (3 - 2 * f)
    i0, i1 = i % freq, (i + 1) % freq
    a = g[np.ix_(i0, i0)]; b = g[np.ix_(i0, i1)]
    c = g[np.ix_(i1, i0)]; d = g[np.ix_(i1, i1)]
    fy, fx = f[:, None], f[None, :]
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy

def fbm(seed, base=4, octaves=6):
    total, amp, norm = 0, 1.0, 0
    for o in range(octaves):
        total = total + amp * value_noise(base * 2 ** o, seed + o)
        norm += amp; amp *= 0.5
    return total / norm

def warp(field, wx, wy, k):
    """Sample field at positions pushed by (wx, wy) -> swirled, liquid look."""
    yy, xx = np.mgrid[0:N, 0:N]
    sx = ((xx + (wx - .5) * k * N) % N).astype(int)
    sy = ((yy + (wy - .5) * k * N) % N).astype(int)
    return field[sy, sx]

def norm01(a):
    a = a - a.min(); return a / a.max()

def save(a, name):
    Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8), "L").save(out / name)
    print("wrote", name)

base = fbm(1)
w1, w2 = fbm(11, 3), fbm(21, 3)
liquid = norm01(warp(base, w1, w2, 0.55))
save(liquid, "liquid.png")                      # smooth, watery swirls

# marble: same swirls folded into bands -> sharp edges become crack lines
marble = np.mod(norm01(warp(base, w1, w2, 0.9)) * 3.0, 1.0)
save(marble, "marble.png")

# ripple: rings pushed around by noise, like a pebble dropped in water
yy, xx = np.mgrid[0:N, 0:N] / N
r = np.hypot(xx - .5, yy - .55) + (fbm(31, 3) - .5) * .12
save(0.5 + 0.5 * np.sin(r * 60), "ripple.png")
