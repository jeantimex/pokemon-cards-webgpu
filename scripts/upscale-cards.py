"""Run from the card repo with the sibling upscaler project's Python interpreter."""
import json
import sys
import time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from urllib.parse import urlsplit

from PIL import Image

ROOT = Path("public")
OUT = ROOT / "cards-4x"
CATALOG = ROOT / "cards.json"


def pipeline():
    import torch
    from huggingface_hub import snapshot_download

    sys.path.insert(0, str(Path("../upscaler").resolve()))
    from kandinsky_image_sr import KandinskyImageSRPipeline

    weights = snapshot_download(
        "kandinskylab/Kandinsky-ImageSR-2.0",
        revision="a4c0b6cdb9456c7dca23771303d5059d8b610807",
        allow_patterns=["model_index.json", "transformer/*.json", "transformer/*.safetensors", "vae/*"],
        local_files_only=True,
    )
    return KandinskyImageSRPipeline.from_pretrained(
        weights, dtype=torch.bfloat16, local_files_only=True
    ).to("cuda")


def source(card):
    return ROOT / ("cards" + urlsplit(card["images"]["large"]).path)


def target(card):
    return OUT / (card["id"] + ".webp")


def encode(path, result, alpha):
    # Keep the source silhouette. The RGB model does not process transparency.
    if result.size != (alpha.width * 4, alpha.height * 4):
        raise ValueError(f"Unexpected output size for {path}")
    result.putalpha(alpha.resize(result.size, Image.Resampling.LANCZOS))
    tmp = path.with_suffix(".partial")
    result.save(tmp, "WEBP", quality=90, method=4)
    with Image.open(tmp) as check:
        check.load()
        if check.size != result.size:
            raise ValueError(f"Unexpected WebP size for {path}")
    tmp.replace(path)


def generate(cards):
    pipe = pipeline()
    start = time.monotonic()
    with ThreadPoolExecutor(2) as pool:
        pending = []
        for i, card in enumerate(cards, 1):
            with Image.open(source(card)) as original:
                image = original.convert("RGBA")
            result = pipe(image.convert("RGB"), upscale_factor=4, creativity=0).images[0]
            pending.append(pool.submit(encode, target(card), result, image.getchannel("A")))
            if len(pending) > 2:
                pending.pop(0).result()
            print(f"{i}/{len(cards)} {card['id']} {result.size} {time.monotonic()-start:.1f}s", flush=True)
        for job in pending:
            job.result()


def main():
    OUT.mkdir(exist_ok=True)
    cards = json.loads(CATALOG.read_bytes())
    missing = [card for card in cards if not target(card).is_file()]
    if missing:
        generate(missing)
    for card in cards:
        path = target(card)
        with Image.open(source(card)) as original, Image.open(path) as image:
            image.load()
            if image.size != (4 * original.width, 4 * original.height):
                raise ValueError(f"Invalid 4x dimensions for {path}")
        card["images"]["upscaled"] = path.relative_to(ROOT).as_posix()
    CATALOG.write_text(json.dumps(cards, ensure_ascii=False, indent=2) + "\n", encoding="utf8")
    print(f"Verified {len(cards)} upscaled cards")


if __name__ == "__main__":
    main()
