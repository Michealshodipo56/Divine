"""Recreate optimized portfolio images from the owner's original ZIP.

Requires Pillow. Curated metadata lives in src/lib/photo-manifest.json.
"""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import zipfile
from PIL import Image, ImageOps
from io import BytesIO

parser = argparse.ArgumentParser()
parser.add_argument('--archive', required=True)
args = parser.parse_args()
project = Path(__file__).resolve().parent.parent
manifest = json.loads((project / 'src/lib/photo-manifest.json').read_text())
public = (project / 'public').resolve()
with zipfile.ZipFile(args.archive) as archive:
    members = {}
    for entry in archive.infolist():
        path = PurePosixPath(entry.filename)
        if path.is_absolute() or '..' in path.parts or (entry.external_attr >> 16) & 0o170000 == 0o120000:
            raise ValueError('Unsafe archive entry')
        if not entry.is_dir():
            if path.name in members:
                raise ValueError('Ambiguous archive filename')
            members[path.name] = entry
    for photo in manifest:
        raw = archive.read(members[photo['sourceFile']])
        if hashlib.sha256(raw).hexdigest() != photo['sourceSha256']:
            raise ValueError('Source hash differs: ' + photo['sourceFile'])
        with Image.open(BytesIO(raw)) as source:
            image = ImageOps.exif_transpose(source).convert('RGB')
        for key, bounds, quality in [('image', (1000, 1200), 81), ('thumbnail', (480, 600), 75)]:
            destination = (public / photo[key].lstrip('/')).resolve()
            if not destination.is_relative_to(public):
                raise ValueError('Unsafe output path')
            destination.parent.mkdir(parents=True, exist_ok=True)
            resized = image.copy()
            resized.thumbnail(bounds)
            resized.save(destination, quality=quality, method=6)
print(f"Recreated {len(manifest)} full photos and browsing thumbnails.")
