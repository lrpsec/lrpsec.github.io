#!/usr/bin/env python3
"""Composite a screenshot into a Brutalist Apps device mockup.

The light site theme uses the black-framed device; the dark site theme
uses the white-framed device. The green screen in the mockup is replaced
by the screenshot (or a neutral paper color if no screenshot is given).
Output is a lossless PNG with a transparent background.

Usage:
  python3 compose.py --device laptop|phone --theme light|dark \\
      --out framed.png [--shot screenshot.png] [--extract-bezel laptop|phone]

  --shot            App screenshot to place in the screen. Omit for an empty
                    device (paper-colored screen: white on light, black on dark).
  --extract-bezel   Crop a previous framed mockup down to its inner screen
                    before compositing. Use only for the original Camera
                    device images; new screenshots should be raw app UI.

Examples:
  python3 /workspace/site-assets/compose.py --device laptop --theme light \\
      --shot ./shots/camera-desktop.png --out camera-desktop-light.png

  python3 /workspace/site-assets/compose.py --device phone --theme dark \\
      --out empty-mobile-dark.png
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

import numpy as np
from PIL import Image

def mockup_dir() -> Path:
    candidates = [
        Path(__file__).resolve().parent / "mockups",
        Path("/workspace/site-assets/mockups"),
    ]
    for c in candidates:
        if (c / "laptop-black.png").is_file():
            return c
    return candidates[0]


MOCKUP_DIR = mockup_dir()

# light theme -> black frame; dark theme -> white frame
MOCKUPS = {
    ("laptop", "light"): "laptop-black.png",
    ("laptop", "dark"): "laptop-white.png",
    ("phone", "light"): "phone-black.png",
    ("phone", "dark"): "phone-white.png",
}

PAPER = {
    "light": (255, 255, 255, 255),
    "dark": (0, 0, 0, 255),
}

# Inner-screen crops for the original Camera device images (inclusive x,y + size).
BEZEL_CROP = {
    "laptop": (438, 155, 3840, 2206),
    "phone": (139, 146, 2462, 5584),
}


def _hq_resize(im: Image.Image, size: tuple[int, int]) -> Image.Image:
    """Downscale with stepwise box filter, then Lanczos, for max quality."""
    tw, th = size
    w, h = im.size
    if (w, h) == (tw, th):
        return im
    # Step down by ~50% with BOX while both axes stay at least 2x the target.
    while w >= tw * 2 and h >= th * 2:
        w = (w + 1) // 2
        h = (h + 1) // 2
        im = im.resize((w, h), Image.Resampling.BOX)
    return im.resize((tw, th), Image.Resampling.LANCZOS)


def resize_cover(im: Image.Image, size: tuple[int, int]) -> Image.Image:
    """Scale to fully cover `size`, then center-crop. No letterboxing."""
    tw, th = size
    sw, sh = im.size
    if sw <= 0 or sh <= 0:
        raise SystemExit("screenshot has empty size")
    scale = max(tw / sw, th / sh)
    nw = max(tw, int(round(sw * scale)))
    nh = max(th, int(round(sh * scale)))
    im = _hq_resize(im, (nw, nh))
    left = max(0, (im.size[0] - tw) // 2)
    top = max(0, (im.size[1] - th) // 2)
    return im.crop((left, top, left + tw, top + th))


def green_coverage(arr: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Soft coverage mask for the chroma-key green screen (0..1) plus a core mask."""
    r = arr[..., 0].astype(np.int16)
    g = arr[..., 1].astype(np.int16)
    b = arr[..., 2].astype(np.int16)
    a = arr[..., 3]
    score = g - np.maximum(r, b)
    core = (score >= 180) & (g >= 180) & (a >= 200)
    t0, t1 = 50, 180
    cov = np.clip((score.astype(np.float32) - t0) / (t1 - t0), 0.0, 1.0)
    cov = np.where(a >= 40, cov, 0.0)
    cov = np.where(core, 1.0, cov)
    return cov, core


def screen_rect(core: np.ndarray) -> tuple[int, int, int, int]:
    ys, xs = np.where(core)
    if ys.size == 0:
        raise SystemExit("no green screen area found in the mockup")
    x0, x1 = int(xs.min()), int(xs.max())
    y0, y1 = int(ys.min()), int(ys.max())
    return x0, y0, x1 - x0 + 1, y1 - y0 + 1


def crop_bezel(im: Image.Image, kind: str) -> Image.Image:
    if kind not in BEZEL_CROP:
        raise SystemExit("unknown --extract-bezel value (use laptop or phone)")
    x, y, w, h = BEZEL_CROP[kind]
    if x + w > im.size[0] or y + h > im.size[1]:
        raise SystemExit(
            f"extract-bezel crop {w}x{h} at {x},{y} does not fit image {im.size}"
        )
    return im.crop((x, y, x + w, y + h))


def compose(
    device: str,
    theme: str,
    out_path: Path,
    shot_path: Path | None = None,
    extract_bezel: str | None = None,
) -> Path:
    key = (device, theme)
    if key not in MOCKUPS:
        raise SystemExit("device must be laptop or phone, theme must be light or dark")
    mock_file = MOCKUP_DIR / MOCKUPS[key]
    if not mock_file.is_file():
        raise SystemExit(f"missing mockup: {mock_file}")

    mockup = Image.open(mock_file).convert("RGBA")
    device_arr = np.array(mockup)
    cov, core = green_coverage(device_arr)
    x, y, w, h = screen_rect(core)

    shot_layer = np.zeros_like(device_arr)
    if shot_path is None:
        shot_layer[y : y + h, x : x + w] = PAPER[theme]
    else:
        shot = Image.open(shot_path).convert("RGBA")
        if extract_bezel:
            shot = crop_bezel(shot, extract_bezel)
        shot = resize_cover(shot, (w, h))
        # Paste into a full-size layer (screenshot is opaque).
        full = Image.new("RGBA", mockup.size, (0, 0, 0, 0))
        full.paste(shot, (x, y))
        shot_layer = np.array(full)

    # Despill remaining green on the frame before blending.
    despill = device_arr.astype(np.int16)
    r, g, b = despill[..., 0], despill[..., 1], despill[..., 2]
    cap = np.maximum(r, b)
    g = np.minimum(g, cap)
    despill[..., 1] = g
    despill = np.clip(despill, 0, 255).astype(np.float32)
    shot_f = shot_layer.astype(np.float32)
    cov3 = cov[..., None]

    out = np.empty_like(shot_f)
    out[..., :3] = shot_f[..., :3] * cov3 + despill[..., :3] * (1.0 - cov3)
    out[..., 3] = np.maximum(despill[..., 3], shot_f[..., 3] * cov)
    out = np.clip(np.round(out), 0, 255).astype(np.uint8)

    out_path = Path(out_path)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(out, "RGBA").save(out_path, format="PNG", optimize=True, compress_level=9)
    return out_path


def build_site(site_devices: Path, shots_dir: Path) -> None:
    """Rebuild Camera framed shots and empty devices for the site."""
    src = site_devices
    shots_dir.mkdir(parents=True, exist_ok=True)

    # Extract inner screens first so we can overwrite the site files safely.
    extracts = {
        "desktop-light": src / "camera-desktop-light.png",
        "desktop-dark": src / "camera-desktop-dark.png",
        "mobile-light": src / "camera-mobile-light.png",
        "mobile-dark": src / "camera-mobile-dark.png",
    }
    bezel = {"desktop": "laptop", "mobile": "phone"}
    extracted = {}
    for name, path in extracts.items():
        kind = bezel[name.split("-")[0]]
        im = Image.open(path).convert("RGBA")
        x, y, w, h = BEZEL_CROP[kind]
        if im.size[0] < x + w or im.size[1] < y + h:
            dest = shots_dir / f"camera-{name}.png"
            if dest.is_file():
                extracted[name] = dest
                print(f"reused {dest} {Image.open(dest).size}")
                continue
            raise SystemExit(f"{path} is too small to extract a bezel and {dest} is missing")
        crop = crop_bezel(im, kind)
        dest = shots_dir / f"camera-{name}.png"
        crop.save(dest, format="PNG", optimize=True, compress_level=9)
        extracted[name] = dest
        print(f"extracted {dest} {crop.size}")

    jobs = []
    for tone in ("light", "dark"):
        jobs.append(("laptop", tone, extracted[f"desktop-{tone}"], src / f"camera-desktop-{tone}.png"))
        jobs.append(("phone", tone, extracted[f"mobile-{tone}"], src / f"camera-mobile-{tone}.png"))
        jobs.append(("laptop", tone, None, src / f"empty-desktop-{tone}.png"))
        jobs.append(("phone", tone, None, src / f"empty-mobile-{tone}.png"))

    for device, theme, shot, out in jobs:
        compose(device, theme, out, shot_path=shot)
        print(f"wrote {out}")


def main(argv: list[str] | None = None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--device", choices=("laptop", "phone"))
    p.add_argument("--theme", choices=("light", "dark"))
    p.add_argument("--shot", type=Path, default=None, help="Screenshot to place in the screen")
    p.add_argument("--out", type=Path, help="Output PNG path")
    p.add_argument(
        "--extract-bezel",
        choices=("laptop", "phone"),
        default=None,
        help="Crop an old framed mockup to its inner screen first",
    )
    p.add_argument(
        "--build-site",
        action="store_true",
        help="Rebuild Camera and empty device images for lrpsec.github.io",
    )
    p.add_argument(
        "--site-devices",
        type=Path,
        default=Path("/workspace/site-work/lrpsec.github.io/brutalist-apps/assets/devices"),
    )
    p.add_argument(
        "--shots-dir",
        type=Path,
        default=Path("/workspace/site-assets/shots"),
    )
    args = p.parse_args(argv)

    if args.build_site:
        build_site(args.site_devices, args.shots_dir)
        return 0
    if not (args.device and args.theme and args.out):
        p.error("--device, --theme and --out are required (or pass --build-site)")
    compose(args.device, args.theme, args.out, shot_path=args.shot, extract_bezel=args.extract_bezel)
    print(f"wrote {args.out}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
