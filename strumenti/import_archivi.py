#!/usr/bin/env python3
"""Importa gli archivi originali 2023–2026 senza modificarli. Richiede Pillow."""
import argparse
import concurrent.futures
import hashlib
import html
import io
import json
import re
import zipfile
from pathlib import Path

from PIL import Image, ImageCms, ImageOps


def natural_key(name):
    return [int(part) if part.isdigit() else part.lower()
            for part in re.split(r"(\d+)", name)]


def page(year, photos):
    cards = []
    for i, photo in enumerate(photos):
        name = photo['file']
        load = 'eager' if i < 8 else 'lazy'
        cards.append(
            f'<a href="photos/{name}" aria-label="Apri fotografia {i + 1}">'
            f'<img src="thumbs/{name}" width="{photo["thumbWidth"]}" '
            f'height="{photo["thumbHeight"]}" alt="" loading="{load}" '
            f'decoding="async"></a>')
    return f'''<!doctype html>
<html lang="it">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="color-scheme" content="light">
  <title>Giochi della Chimica — Liguria {year}</title>
  <link rel="stylesheet" href="../assets/gallery.css">
  <link rel="stylesheet" href="../assets/viewer.css">
  <script defer src="../assets/viewer.js"></script>
  <script defer src="../assets/gallery.js"></script>
</head>
<body>
  <main class="restauro-gallery" aria-label="Galleria fotografica {year}">
    {chr(10).join(cards)}
  </main>
</body>
</html>
'''


def convert(item, year_dir):
    number, archive, name, sha256 = item
    with zipfile.ZipFile(archive) as z:
        data = z.read(name)
    with Image.open(io.BytesIO(data)) as original:
        image = ImageOps.exif_transpose(original)
        profile = image.info.get('icc_profile')
        if profile:
            try:
                image = ImageCms.profileToProfile(
                    image, ImageCms.ImageCmsProfile(io.BytesIO(profile)),
                    ImageCms.createProfile('sRGB'), outputMode='RGB')
            except (ValueError, OSError):
                image = image.convert('RGB')
        else:
            image = image.convert('RGB')
        original_size = image.size
        image.thumbnail((2048, 2048), Image.Resampling.LANCZOS)
        image.info.clear()
        output_name = f'{number:03d}.webp'
        full = year_dir / 'photos' / output_name
        image.save(full, 'WEBP', quality=85, method=5)
        size = image.size
        image.thumbnail((640, 640), Image.Resampling.LANCZOS)
        thumb = year_dir / 'thumbs' / output_name
        image.save(thumb, 'WEBP', quality=78, method=5)
        return {
            'file': output_name, 'original': Path(name).name,
            'archive': archive.name, 'sha256Original': sha256,
            'originalWidth': original_size[0], 'originalHeight': original_size[1],
            'width': size[0], 'height': size[1],
            'thumbWidth': image.width, 'thumbHeight': image.height,
            'bytes': full.stat().st_size, 'thumbBytes': thumb.stat().st_size,
        }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--input', type=Path, required=True)
    parser.add_argument('--output', type=Path, default=Path(__file__).resolve().parents[1])
    args = parser.parse_args()
    selection = re.findall(r'IMG_[\w]+\.jpg', (args.input / 'README2026.txt').read_text())
    if len(selection) != len(set(selection)) or not selection:
        raise ValueError('La selezione 2026 contiene duplicati oppure è vuota.')
    report = {}
    for year in range(2023, 2027):
        sources = []
        excluded = []
        for archive in sorted(args.input.glob(f'GdCh{year}_gallery_*.zip')):
            with zipfile.ZipFile(archive) as z:
                for name in sorted(z.namelist(), key=natural_key):
                    if not name.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')):
                        continue
                    if year == 2026 and Path(name).name not in selection:
                        excluded.append(name)
                        continue
                    sources.append((archive, name))
        if year == 2026:
            if sorted(Path(n).name for _, n in sources) != sorted(selection):
                raise ValueError('Immagini mancanti o ripetute negli archivi 2026.')
            sources.sort(key=lambda pair: selection.index(Path(pair[1]).name))
        unique, seen, duplicates = [], {}, []
        original_bytes = 0
        for archive, name in sources:
            with zipfile.ZipFile(archive) as z:
                data = z.read(name)
            digest = hashlib.sha256(data).hexdigest()
            if digest in seen:
                duplicates.append({'excluded': name, 'sameAs': seen[digest]})
                continue
            seen[digest] = name
            original_bytes += len(data)
            unique.append((len(unique) + 1, archive, name, digest))
        year_dir = args.output / 'gallerie' / str(year)
        (year_dir / 'photos').mkdir(parents=True, exist_ok=True)
        (year_dir / 'thumbs').mkdir(exist_ok=True)
        print(f'{year}: elaborazione di {len(unique)} fotografie', flush=True)
        with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
            photos = list(pool.map(lambda item: convert(item, year_dir), unique))
        (year_dir / 'index.html').write_text(page(year, photos), encoding='utf-8')
        (year_dir / 'album.json').write_text(
            json.dumps({'year': year, 'photos': photos}, ensure_ascii=False, indent=2) + '\n',
            encoding='utf-8')
        report[str(year)] = {
            'photos': len(photos), 'originalBytes': original_bytes,
            'webBytes': sum(p['bytes'] for p in photos),
            'thumbnailBytes': sum(p['thumbBytes'] for p in photos),
            'duplicatesRemoved': duplicates, 'excludedBySelection': excluded,
        }
        print(f'{year}: completato, {report[str(year)]["webBytes"] / 1e6:.1f} MB + miniature', flush=True)
    (args.output / 'documentazione' / 'inventario.json').write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
