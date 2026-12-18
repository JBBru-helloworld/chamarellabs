"""Lock blog covers to one pixel grid and palette.

Usage: python3 scripts/pixelate.py brand/blog-covers public/images/blog
Crops each PNG to 4:3, snaps it to a 320 x 240 pixel grid with at most 40 colours,
then scales it back up with hard edges and saves a lossless WebP.
"""

import sys
from pathlib import Path

from PIL import Image

GRID = (320, 240)
SCALE = 4
COLOURS = 40


def pixelate(src: Path, out: Path) -> None:
    img = Image.open(src).convert("RGB")
    w, h = img.size
    target_w = min(w, round(h * 4 / 3))
    target_h = round(target_w * 3 / 4)
    left, top = (w - target_w) // 2, (h - target_h) // 2
    img = img.crop((left, top, left + target_w, top + target_h))
    small = img.resize(GRID, Image.Resampling.BOX)
    small = small.quantize(COLOURS, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).convert("RGB")
    big = small.resize((GRID[0] * SCALE, GRID[1] * SCALE), Image.Resampling.NEAREST)
    big.save(out, "WEBP", lossless=True, method=6)


if __name__ == "__main__":
    src_dir, out_dir = Path(sys.argv[1]), Path(sys.argv[2])
    out_dir.mkdir(parents=True, exist_ok=True)
    for src in sorted(src_dir.glob("*.png")):
        out = out_dir / f"{src.stem}.webp"
        pixelate(src, out)
        print(f"{src.name} -> {out} ({out.stat().st_size // 1024} KB)")
