"""Prepare blog covers from brand/blog-covers/<slug>.png.

1. Crop to 4:3.
2. Upscale 4x with Real-ESRGAN (anime model, suits illustration). Cached in .cache/covers.
3. Downscale to 2048 x 1536 and apply the brand grade: softer saturation, cooler lifted shadows.
4. Save public/images/blog/<slug>-<hash>.webp and record it in content/blog/covers.json.
   The hash changes whenever the image changes, so browsers never show a stale cover.

Usage:
  ESRGAN=/path/to/realesrgan-ncnn-vulkan python3 scripts/prepare-covers.py
The models folder must sit next to the binary. Without ESRGAN set, covers are resized with Lanczos only.
"""

import hashlib
import io
import json
import os
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageEnhance

SRC = Path("brand/blog-covers")
OUT = Path("public/images/blog")
CACHE = Path(".cache/covers")
MANIFEST = Path("content/blog/covers.json")
SIZE = (2048, 1536)

# Brand grade. Tune here, then re-run.
SATURATION = 0.68  # 1.0 is the original
CONTRAST = 0.9
SHADOW_LIFT = (16, 20, 30)  # RGB added at black, fading to 0 at white: lifts shadows towards a cool blue


def crop_4x3(img: Image.Image) -> Image.Image:
    w, h = img.size
    tw = min(w, round(h * 4 / 3))
    th = round(tw * 3 / 4)
    left, top = (w - tw) // 2, (h - th) // 2
    return img.crop((left, top, left + tw, top + th))


def upscaled(src: Path, esrgan: str | None) -> Image.Image:
    img = crop_4x3(Image.open(src).convert("RGB"))
    if not esrgan:
        return img
    cached = CACHE / src.name
    if not cached.exists() or cached.stat().st_mtime < src.stat().st_mtime:
        CACHE.mkdir(parents=True, exist_ok=True)
        with tempfile.TemporaryDirectory() as tmp:
            crop = Path(tmp, "crop.png")
            img.save(crop)
            models = str(Path(esrgan).parent / "models")
            subprocess.run(
                [esrgan, "-i", str(crop), "-o", str(cached), "-n", "realesrgan-x4plus-anime", "-m", models],
                check=True,
                capture_output=True,
            )
    return Image.open(cached).convert("RGB")


def grade(img: Image.Image) -> Image.Image:
    img = ImageEnhance.Color(img).enhance(SATURATION)
    img = ImageEnhance.Contrast(img).enhance(CONTRAST)
    channels = [
        band.point(lambda v, lift=lift: round(v + lift * (1 - v / 255))) for band, lift in zip(img.split(), SHADOW_LIFT)
    ]
    return Image.merge("RGB", channels)


def main() -> None:
    esrgan = os.environ.get("ESRGAN")
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = {}
    for src in sorted(SRC.glob("*.png")):
        img = grade(upscaled(src, esrgan).resize(SIZE, Image.Resampling.LANCZOS))
        buf = io.BytesIO()
        img.save(buf, "WEBP", quality=86, method=6)
        digest = hashlib.sha256(buf.getvalue()).hexdigest()[:8]
        for old in OUT.glob(f"{src.stem}-*.webp"):
            old.unlink()
        out = OUT / f"{src.stem}-{digest}.webp"
        out.write_bytes(buf.getvalue())
        manifest[src.stem] = f"/{out.relative_to('public')}"
        print(f"{src.name} -> {out} ({len(buf.getvalue()) // 1024} KB)")
    MANIFEST.write_text(json.dumps(manifest, indent=2) + "\n")


if __name__ == "__main__":
    main()
