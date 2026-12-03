"""Crop a flattened design reference into labeled layout regions, not original layers."""
import argparse
import json
from pathlib import Path
from PIL import Image, ImageDraw

parser = argparse.ArgumentParser()
parser.add_argument("source", type=Path)
parser.add_argument("output", type=Path)
args = parser.parse_args()
args.output.mkdir(parents=True, exist_ok=True)
image = Image.open(args.source).convert("RGB")
image.save(args.output / "reference.jpg", quality=95)
regions = [
    ("01-topbar", "Top bar", (20, 12, 718, 51)),
    ("02-hero", "Hero composition", (20, 51, 721, 548)),
    ("03-title-composite", "Background title (occluded)", (20, 56, 722, 381)),
    ("04-person-composite", "Person region (not a cutout)", (220, 100, 606, 548)),
    ("05-identity", "Identity and introduction", (21, 216, 226, 539)),
    ("06-aside", "Aside and metrics", (535, 272, 718, 538)),
    ("07-projects", "Selected projects", (20, 550, 719, 789)),
    ("08-education-skills", "Education and skills", (20, 791, 285, 1091)),
    ("09-process", "Work process", (286, 791, 573, 1091)),
    ("10-quote", "Quote panel", (574, 791, 735, 1091)),
    ("11-contact", "Contact and mockup", (20, 1094, 735, 1306)),
]
manifest = {"source_size": list(image.size), "measurement": "Approximate pixel bounds on the supplied flattened screenshot", "regions": []}
annotated = image.copy()
draw = ImageDraw.Draw(annotated)
for index, (slug, label, bounds) in enumerate(regions, 1):
    image.crop(bounds).save(args.output / f"{slug}.jpg", quality=95)
    manifest["regions"].append({"file": f"{slug}.jpg", "label": label, "bounds": list(bounds), "layer_asset": False})
    if index in (1, 2, 7, 8, 9, 10, 11):
        draw.rectangle(bounds, outline="#00e5ff", width=2)
        x, y = bounds[:2]
        draw.rectangle((x, y, x + 28, y + 17), fill="#ffffff")
        draw.text((x + 3, y + 2), str(index).zfill(2), fill="#111111")
annotated.save(args.output / "annotated.jpg", quality=95)
(args.output / "regions.json").write_text(json.dumps(manifest, indent=2), encoding="utf-8")
print(f"Created {len(regions)} crops and an annotated reference; source size {image.size}.")
