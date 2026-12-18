"""Prepare blog covers: crop to 4:3, upscale 4x with Real-ESRGAN (anime model, suits illustration),
then downscale to 2048 x 1536 and save as WebP.

Usage:
  ESRGAN=/path/to/realesrgan-ncnn-vulkan python3 scripts/prepare-covers.py brand/blog-covers public/images/blog
The models folder must sit next to the binary. Without ESRGAN set, covers are resized with Lanczos only.
"""

import os
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

SIZE = (2048, 1536)


def crop_4x3(img: Image.Image) -> Image.Image:
    w, h = img.size
    tw = min(w, round(h * 4 / 3))
    th = round(tw * 3 / 4)
    left, top = (w - tw) // 2, (h - th) // 2
    return img.crop((left, top, left + tw, top + th))


def prepare(src: Path, out: Path, esrgan: str | None) -> None:
    img = crop_4x3(Image.open(src).convert("RGB"))
    if esrgan:
        with tempfile.TemporaryDirectory() as tmp:
            crop, up = Path(tmp, "crop.png"), Path(tmp, "up.png")
            img.save(crop)
            models = str(Path(esrgan).parent / "models")
            subprocess.run(
                [esrgan, "-i", str(crop), "-o", str(up), "-n", "realesrgan-x4plus-anime", "-m", models],
                check=True,
                capture_output=True,
            )
            img = Image.open(up).convert("RGB")
    img.resize(SIZE, Image.Resampling.LANCZOS).save(out, "WEBP", quality=86, method=6)


if __name__ == "__main__":
    src_dir, out_dir = Path(sys.argv[1]), Path(sys.argv[2])
    out_dir.mkdir(parents=True, exist_ok=True)
    for src in sorted(src_dir.glob("*.png")):
        out = out_dir / f"{src.stem}.webp"
        prepare(src, out, os.environ.get("ESRGAN"))
        print(f"{src.name} -> {out} ({out.stat().st_size // 1024} KB)")
