"""Generate a crisp 1200x630 Open Graph preview image at public/og-image.png
featuring mathematical iso-contours matching the portfolio's WebGL Eigen-Manifold."""

from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent.parent / "public" / "og-image.png"
W, H = 1200, 630

BG = (7, 8, 11)
INK = (242, 241, 236)
INK_DIM = (196, 200, 208)
INK_FAINT = (130, 139, 156)
ACCENT = (255, 90, 31)
SERIF_INK = (245, 230, 220)


def load_font(paths, size):
    for p in paths:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def main():
    # Compute smooth topographic contour raster using numpy (matching ManifoldCanvas wave field)
    y_idx, x_idx = np.mgrid[0:H, 0:W]
    xn = (x_idx - W * 0.68) / 230.0
    yn = (y_idx - H * 0.50) / 170.0

    z = (
        np.sin(xn * 1.15 + 0.4) * np.cos(yn * 1.05 - 0.3) * 1.1
        + np.sin((xn * 0.7 - yn * 0.85) * 1.9) * 0.55
        + np.cos(np.hypot(xn * 0.9, yn * 1.1) * 1.55) * 0.42
    )

    # Anti-aliased iso-contours
    c_major = np.abs(np.sin(z * np.pi * 2.4))
    line_major = np.clip(1.0 - (c_major - 0.015) / 0.085, 0.0, 1.0)
    c_minor = np.abs(np.sin(z * np.pi * 7.2))
    line_minor = np.clip(1.0 - (c_minor - 0.01) / 0.075, 0.0, 1.0) * 0.25

    # Spatial fade concentrating contours behind the right/center area
    dist_r = np.hypot((x_idx - W * 0.72) / 520.0, (y_idx - H * 0.48) / 360.0)
    fade = np.clip(1.0 - (dist_r - 0.28) / 0.95, 0.0, 1.0)
    peak = np.clip((z - 0.45) / 1.1, 0.0, 1.0)

    canvas = np.zeros((H, W, 3), dtype=np.float32)
    canvas[:, :, 0] = BG[0]
    canvas[:, :, 1] = BG[1]
    canvas[:, :, 2] = BG[2]

    silver = np.array([150, 158, 174], dtype=np.float32)
    accent = np.array(ACCENT, dtype=np.float32)

    mix_s = (line_major * 0.34 + line_minor * 0.38) * fade
    mix_a = line_major * (peak * 0.85 + 0.14) * fade

    for ch in range(3):
        canvas[:, :, ch] = (
            canvas[:, :, ch] * (1 - mix_s) + silver[ch] * mix_s
        )
        canvas[:, :, ch] = (
            canvas[:, :, ch] * (1 - mix_a * 0.85) + accent[ch] * (mix_a * 0.85)
        )

    # Subtle diagonal ambient glow
    glow = np.exp(-((xn * 0.85) ** 2 + (yn * 0.95) ** 2) * 0.55) * 0.09
    for ch in range(3):
        canvas[:, :, ch] = np.clip(canvas[:, :, ch] + accent[ch] * glow, 0, 255)

    img = Image.fromarray(canvas.astype(np.uint8), mode="RGB")
    draw = ImageDraw.Draw(img)

    # Outer architectural hairline frame + corner reticles
    pad = 36
    draw.rectangle([pad, pad, W - pad, H - pad], outline=(46, 50, 60), width=1)
    r = 14
    for cx, cy, dx, dy in [
        (pad, pad, 1, 1),
        (W - pad, pad, -1, 1),
        (pad, H - pad, 1, -1),
        (W - pad, H - pad, -1, -1),
    ]:
        draw.line([(cx, cy), (cx + dx * r, cy)], fill=ACCENT, width=2)
        draw.line([(cx, cy), (cx, cy + dy * r)], fill=ACCENT, width=2)

    f_bold = load_font(["/usr/share/fonts/liberation/LiberationSans-Bold.ttf"], 112)
    f_tag = load_font(["/usr/share/fonts/liberation/LiberationSans-BoldItalic.ttf"], 34)
    f_mono = load_font(["/usr/share/fonts/liberation/LiberationMono-Regular.ttf"], 16)
    f_mono_b = load_font(["/usr/share/fonts/liberation/LiberationMono-Bold.ttf"], 18)
    f_body = load_font(["/usr/share/fonts/liberation/LiberationSans-Bold.ttf"], 22)

    left = 86
    # Eyebrow
    draw.ellipse([left, 98, left + 10, 108], fill=ACCENT)
    draw.text((left + 22, 93), "GR-0X076  /  BENGALURU  /  2026", font=f_mono, fill=INK_FAINT)

    # Headline
    draw.text((left, 160), "MOHITH", font=f_bold, fill=INK)
    draw.text((left, 266), "GR", font=f_bold, fill=INK)
    gr_bbox = draw.textbbox((left, 266), "GR", font=f_bold)
    draw.ellipse([gr_bbox[2] + 10, gr_bbox[3] - 24, gr_bbox[2] + 34, gr_bbox[3]], fill=ACCENT)

    # Subtitle
    draw.text((left, 404), "systems, open source & applied ml", font=f_tag, fill=SERIF_INK)

    # Divider + stats strip
    draw.line([(left, 474), (W - 86, 474)], fill=(46, 50, 60), width=1)
    stats = [
        ("SciPy v2.0.0rc1", "2 merged PRs · author"),
        ("statsmodels", "merged #10704 (xlogy)"),
        ("0.8875 LB", "Cassava ConvNeXt-Tiny"),
        ("4,945 LOC", "Flask + Java Shell"),
    ]
    col_w = (W - 172) // 4
    for i, (val, lbl) in enumerate(stats):
        sx = left + i * col_w
        draw.text((sx, 496), val, font=f_body, fill=INK)
        draw.text((sx, 530), lbl, font=f_mono, fill=INK_FAINT)

    # Top right handle badge aligned cleanly inside border
    url_text = "gr-0x076.github.io/portfolio"
    url_w = draw.textbbox((0, 0), url_text, font=f_mono_b)[2]
    draw.text((W - 86 - url_w, 92), url_text, font=f_mono_b, fill=INK_DIM)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "PNG", optimize=True)
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
