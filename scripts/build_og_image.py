"""Generate a matte architectural 1200x630 Open Graph preview image at public/og-image.png
matching the Stone Paper + Oxford Steel portfolio palette."""

from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT = Path(__file__).resolve().parent.parent / "public" / "og-image.png"
W, H = 1200, 630

BG = (244, 241, 234)       # Stone Paper
GRID = (226, 222, 212)     # Architectural drafting rule
BORDER = (196, 191, 180)
INK = (20, 22, 25)         # Deep charcoal
INK_DIM = (58, 63, 72)
INK_FAINT = (89, 94, 104)
STEEL = (184, 55, 20)      # Burnt Vermilion accent
BRASS = (20, 22, 25)       # Deep charcoal registration mark


def load_font(paths, size):
    for p in paths:
        if Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


def main():
    img = Image.new("RGB", (W, H), BG)
    draw = ImageDraw.Draw(img)

    # Subtle architectural drafting grid
    step = 60
    for x in range(0, W, step):
        draw.line([(x, 0), (x, H)], fill=GRID, width=1)
    for y in range(0, H, step):
        draw.line([(0, y), (W, y)], fill=GRID, width=1)

    # Right-side clean geometric elevation rule marks (no neon, no 3D blobs)
    for i in range(6):
        cx = 920
        cy = 315
        r = 65 + i * 38
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], outline=(212, 207, 196), width=1)
    draw.line([(920, 60), (920, H - 60)], fill=(208, 203, 192), width=1)
    draw.line([(650, 315), (W - 60, 315)], fill=(208, 203, 192), width=1)
    draw.rectangle([914, 309, 926, 321], fill=STEEL)

    # Outer hairline frame + steel corner brackets
    pad = 36
    draw.rectangle([pad, pad, W - pad, H - pad], outline=BORDER, width=1)
    tick = 16
    for cx, cy, dx, dy in [
        (pad, pad, 1, 1),
        (W - pad, pad, -1, 1),
        (pad, H - pad, 1, -1),
        (W - pad, H - pad, -1, -1),
    ]:
        draw.line([(cx, cy), (cx + dx * tick, cy)], fill=STEEL, width=2)
        draw.line([(cx, cy), (cx, cy + dy * tick)], fill=STEEL, width=2)

    f_bold = load_font(["/usr/share/fonts/liberation/LiberationSans-Bold.ttf"], 112)
    f_tag = load_font(["/usr/share/fonts/liberation/LiberationSans-BoldItalic.ttf"], 34)
    f_mono = load_font(["/usr/share/fonts/liberation/LiberationMono-Regular.ttf"], 16)
    f_mono_b = load_font(["/usr/share/fonts/liberation/LiberationMono-Bold.ttf"], 18)
    f_body = load_font(["/usr/share/fonts/liberation/LiberationSans-Bold.ttf"], 22)

    left = 86
    # Eyebrow
    draw.rectangle([left, 98, left + 9, 107], fill=STEEL)
    draw.text((left + 20, 94), "GR-0X076  /  BENGALURU  /  2026", font=f_mono, fill=INK_FAINT)

    # Headline
    draw.text((left, 160), "MOHITH", font=f_bold, fill=INK)
    draw.text((left, 266), "GR", font=f_bold, fill=INK)
    gr_bbox = draw.textbbox((left, 266), "GR", font=f_bold)
    draw.rectangle([gr_bbox[2] + 12, gr_bbox[3] - 20, gr_bbox[2] + 32, gr_bbox[3]], fill=STEEL)

    # Subtitle
    draw.text((left, 404), "systems, open source & applied ml", font=f_tag, fill=STEEL)

    # Divider + stats strip
    draw.line([(left, 474), (W - 86, 474)], fill=BORDER, width=1)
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

    # Small brass registration mark near divider right edge
    draw.line([(W - 130, 474), (W - 86, 474)], fill=BRASS, width=2)

    OUT.parent.mkdir(parents=True, exist_ok=True)
    img.save(OUT, "PNG", optimize=True)
    print(f"Wrote {OUT} ({OUT.stat().st_size} bytes)")


if __name__ == "__main__":
    main()
