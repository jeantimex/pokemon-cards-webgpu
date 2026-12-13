"""Compare the full parity runs and quantify transient bright pixels during a short drag."""
import csv
import json
from pathlib import Path
from statistics import mean
from concurrent.futures import ThreadPoolExecutor

import cv2
import numpy as np

root = Path("reports/parity")
out = root / "final"
manifest = json.loads((out / "manifest.json").read_text(encoding="utf8"))
items = manifest["items"]
cv2.setNumThreads(1)


def ring(xy):
    # Undo the card's perspective at each screen pixel center.
    x, y = xy or (.5, .5)
    yaw, pitch = np.deg2rad([(0.5-x)*100/3.5, (y-0.5)*100/3.5])
    v, u = np.indices((600, 500), dtype=np.float32) + .5
    u -= 250
    v -= 300
    z = (v*np.tan(pitch) - u*np.sin(yaw)) / np.cos(yaw)
    k = 600 / (600 + z)
    local_y = v*k/np.cos(pitch)
    local_x = (u*k - local_y*np.sin(pitch)*np.sin(yaw))/np.cos(yaw)
    dx = np.abs(local_x) - 180
    dy = np.abs(local_y + .5) - 250.5
    radius = 17
    distance = np.hypot(np.maximum(dx + radius, 0), np.maximum(dy + radius, 0)) - radius
    return (distance >= 2) & (distance <= 32) & (u > -248)


def measure_shadow(path, mask):
    img = cv2.imread(str(path))
    assert img.shape == (600, 1000, 3), path
    return float(cv2.absdiff(img[:, :500], img[:, 500:])[mask].mean())


def shadow(pair):
    i, item = pair
    return dict(entry=i, category=item["category"], id=item["id"], card=item["name"],
                **{pose: round(measure_shadow(out / "raw" / f"{i:03}-{pose}.png", area), 4)
                   for pose, area in rings.items()})


def motion(pair):
    i, item = pair
    frames = []
    for j in range(11):
        path = out / "raw" / f"{i:03}-drag{j}.png"
        image = cv2.imread(str(path))
        assert image.shape == (600, 1000, 3), path
        # Same interior rectangle in both panes, inside every projected face.
        crop = np.stack([image[107:492, x+110:x+390] for x in (0, 500)])
        frames.append(crop.astype(np.float32).mean(axis=-1))
    frames = np.stack(frames)
    peaks = frames[1:-1] - np.maximum(frames[:-2], frames[2:])
    css, gpu = (peaks > 15).sum(axis=(0, 2, 3))
    delta = np.diff(frames, axis=0)
    return dict(entry=i, category=item["category"], id=item["id"], card=item["name"],
                css_peaks=css, gpu_peaks=gpu, excess=gpu-css,
                delta_mae=round(float(np.abs(delta[:, 0]-delta[:, 1]).mean()), 4))


def read(folder):
    with (folder / "measurements.csv").open(encoding="utf8") as f:
        rows = list(csv.DictReader(f))
    assert len(rows) == len(items)*len(manifest["poses"])
    data = {(int(r["entry"]), r["pose"]): r for r in rows}
    for i, item in enumerate(items):
        for pose in manifest["poses"]:
            row = data[i, pose]
            assert (row["id"], row["category"]) == (item["id"], item["category"])
    return data


def write_csv(name, rows):
    with (out / name).open("w", newline="", encoding="utf8") as f:
        writer = csv.DictWriter(f, fieldnames=rows[0], lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)


before, previous, final = map(read, [root, root / "updated", out])
active = [k for k in final if k[1] != "idle"]


def score(data, keys):
    return mean(float(data[k]["mae"]) for k in keys)


def summarize(keys):
    worst = max(keys, key=lambda k: float(final[k]["mae"]))
    return dict(original=round(score(before, keys), 4), previous=round(score(previous, keys), 4),
                active=round(score(final, keys), 4), worst_pose=worst[1],
                peak=float(final[worst]["mae"]), over_1=sum(float(final[k]["mae"]) > 1 for k in keys))


cards = [dict(entry=i, category=item["category"], id=item["id"], card=item["name"],
              **summarize([k for k in active if k[0] == i])) for i, item in enumerate(items)]
write_csv("cards.csv", cards)
rings = {pose: ring(xy) for pose, xy in manifest["poses"].items()}
rings.update(focus=rings["center"], focusBR=rings["BR"])
with ThreadPoolExecutor(4) as pool:
    shadows = list(pool.map(shadow, enumerate(items)))
    drag = list(pool.map(motion, enumerate(items)))
write_csv("motion.csv", drag)
write_csv("shadows.csv", shadows)
summary = summarize(active)
worst = max(cards, key=lambda r: r["peak"])
categories = sorted(set(item["category"] for item in items))
lines = [
    "# CSS and WebGPU card-face comparison",
    "",
    f"Across {len(cards)} entries in {len(categories)} categories, active RGB MAE went from "
    f"{summary['original']:.2f} in the original audit to {summary['previous']:.2f} in the earlier update "
    f"and **{summary['active']:.3f}** in this run. Idle MAE was {score(final, [k for k in final if k[1]=='idle']):.3f}.",
    "",
    f"**{sum(c['active'] <= 1 for c in cards)} of {len(cards)}** card averages and "
    f"**{len(active)-summary['over_1']} of {len(active)}** active views were at or below 1. "
    f"The largest active-view MAE was {worst['peak']:.3f} for {worst['card']} ({worst['id']}, {worst['worst_pose']}).",
    "",
    "[Interactive viewer with local captures](../index.html) · [All angles and visual comparisons](results.md) · [Per-card comparison](cards.csv) · "
    "[RGB errors, bias and pixel percentiles](measurements.csv) · [Motion test](motion.csv)",
    "",
    "## Category averages",
    "",
    "|Category|Entries|Original|Earlier update|Final|Highest card average|",
    "|---|---:|---:|---:|---:|---:|",
]
for category in categories:
    group = [r for r in cards if r["category"] == category]
    scores = [mean(r[k] for r in group) for k in ("original", "previous", "active")]
    lines.append(f"|{category}|{len(group)}|" + "|".join(f"{v:.3f}" for v in scores)
                 + f"|{max(r['active'] for r in group):.3f}|")
lines += ["", "## Individual views above 1", "",
          "Idle measures the image before pointer movement. The capture batches started with entries "
          "0, 22, 44, 66 and 84. At first load Chrome may rasterize the artwork differently from the "
          "transformed layer used after interaction. Idle outliers are included below.", "",
          "|Category|Card|ID|Pose|MAE|", "|---|---|---|---|---:|"]
for r in sorted(final.values(), key=lambda r: -float(r["mae"])):
    if float(r["mae"]) > 1:
        lines.append(f"|{r['category']}|{r['card']}|{r['id']}|{r['pose']}|{r['mae']}|")
lines += [
    "", "## Shadows and focus glow", "",
    "Shadow MAE is measured independently in a band 2 to 32 CSS pixels outside the projected rounded card. "
    "The innermost two pixels are omitted to avoid counting the artwork edge. "
    "The two focus poses use the same angles as center and BR after the 400 ms glow transition. "
    "See [all shadow measurements](shadows.csv).", "",
    "|Pose|Mean shadow MAE|Highest shadow MAE|", "|---|---:|---:|",
]
for pose in rings:
    values = [row[pose] for row in shadows]
    lines.append(f"|{pose}|{mean(values):.3f}|{max(values):.3f}|")
lines += [
    "", "The following examples show CSS on the left and WebGPU on the right.", "",
]
for pose in ["BR", "focusBR"]:
    i = next(i for i, item in enumerate(items) if item["id"] == "swsh12pt5-160")
    example = f"{i:03}-{pose}.png"
    image = cv2.imread(str(out / "raw" / example))
    assert cv2.imwrite(str(out / "examples" / f"{pose}.webp"), image, [cv2.IMWRITE_WEBP_QUALITY, 101])
    lines += [f"![Pikachu {pose}](examples/{pose}.webp)", ""]
lines += [
    "## Drag check", "",
    "Eleven settled positions move from x = 0.645 to 0.670 in 0.0025 steps at y = 0.32. "
    "A peak is a pixel whose RGB mean exceeds both adjacent frames by more than 15 levels. "
    "Counts cover a fixed 280 × 385 interior rectangle over nine frame triplets per card. "
    "The delta MAE compares signed changes in RGB mean at the same screen positions. "
    "Artwork motion and intentional glitter also produce peaks. This test does not measure frame pacing.",
    "",
    f"CSS produced {sum(r['css_peaks'] for r in drag):,} peaks and WebGPU produced "
    f"{sum(r['gpu_peaks'] for r in drag):,}. Mean delta MAE was {mean(r['delta_mae'] for r in drag):.3f}.",
    "",
    "|Largest peak count differences|ID|CSS|WebGPU|Difference|", "|---|---|---:|---:|---:|",
]
for r in sorted(drag, key=lambda r: -abs(r["excess"]))[:5]:
    if not r["excess"]:
        continue
    lines.append(f"|{r['card']}|{r['id']}|{r['css_peaks']}|{r['gpu_peaks']}|{r['excess']:+}|")
lines += [
    "", "## Scope and method", "",
    f"Chrome {manifest['browser']} on {' '.join(filter(None, manifest['hardware']))}, sRGB, 1000 × 600, DPR 1. "
    "Each pane measures 500 × 600. The projected face is inset by six pixels with clipped corners to exclude shadows and borders. "
    "Each score averages absolute differences over all three 8-bit channels and included pixels. "
    "Active averages weight the center, four sides and four corners equally. Idle is separate. "
    "The target applies to raw MAE. Smoothed scores are diagnostic only. "
    "Results may vary with browser rasterization, device scale and viewport.",
    "",
    "The audit covers the complete Card Library menu. The three unlisted promo IDs in [the manifest](manifest.json) "
    "have no menu entry. Historical values come from the [original](../measurements.csv) and "
    "[earlier](../updated/measurements.csv) runs, matched by entry, category, ID and pose.",
    "",
    "The renderer blends glare, masks and shine on the local artwork grid before projecting the result. "
    "Repeating glitter uses fractional tile positions and a separate reduction step. "
    "Trainer Gallery gold has its own unmasked exclusion and conic-gradient layers.",
    "", "## Reproduction", "",
    "Run Vite on 127.0.0.1 port 5187. Use Python with Playwright, Chrome, NumPy and OpenCV. "
    "The capture enables both panes independently of the default Show CSS checkbox.",
    "", "```powershell", "$env:PARITY_OUT = 'reports/parity/final'", "$env:PARITY_DRAG = '1'", "$env:PARITY_FOCUS = '1'",
    "python scripts/parity_capture.py", "python scripts/parity_measure.py", "python scripts/parity_final.py", "```",
]
(out / "README.md").write_text("\n".join(lines)+"\n", encoding="utf8")
