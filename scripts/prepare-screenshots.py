"""Prepare document WebP pairs from real release captures.

Usage: python scripts/prepare-screenshots.py --input artifacts/content-refresh-1115/captures
Original PNGs remain in the input directory. Homepage assets are managed separately.
"""
import argparse
import hashlib
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SCENES = ['creation', 'restore', 'migration', 'plugins', 'region']


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def build(input_dir):
    baseline = json.loads((ROOT / 'audit/baseline.json').read_text(encoding='utf-8'))
    version = '.'.join(baseline['hostProjectVersion'].split('.')[:3])
    destination = ROOT / 'static/img/docs' / ('v' + version.replace('.', '-'))
    destination.mkdir(parents=True, exist_ok=True)
    records = []
    for scene in SCENES:
        for locale in ['zh', 'en']:
            for theme in ['light', 'dark']:
                source = input_dir / f'{scene}-{locale}-{theme}.png'
                with Image.open(source) as original:
                    if original.size == (1625, 1125):
                        crop = (8, 0, 1617, 1117)
                    elif original.size == (1609, 1117):
                        crop = (0, 0, 1609, 1117)
                    else:
                        raise ValueError(f'Review crop for capture size: {source}: {original.size}')
                    frame = original.crop(crop).convert('RGB')
                    width = 1604
                    height = round(frame.height * width / frame.width)
                    frame = frame.resize((width, height), Image.Resampling.LANCZOS)
                name = f'{scene}-1115-{locale}-{theme}'
                full = destination / f'{name}-{width}.webp'
                small = destination / f'{name}-800.webp'
                frame.save(full, format='WEBP', lossless=True, method=6)
                frame.resize((800, round(height * 800 / width)), Image.Resampling.LANCZOS).save(
                    small, format='WEBP', quality=94, method=6)
                if max(full.stat().st_size, small.stat().st_size) > 512 * 1024:
                    raise ValueError(f'Capture exceeds image budget: {name}')
                records.append({
                    'scene': scene, 'locale': locale, 'theme': theme,
                    'applicationVersion': version, 'width': width, 'height': height,
                    'smallWidth': 800, 'smallHeight': round(height * 800 / width),
                    'full': full.relative_to(ROOT / 'static').as_posix(),
                    'small': small.relative_to(ROOT / 'static').as_posix(),
                    'source': source.name, 'sourceSha256': digest(source), 'crop': list(crop),
                    'sha256': digest(full), 'smallSha256': digest(small),
                    'bytes': full.stat().st_size, 'fullEncoding': 'lossless WebP after resize',
                })
    manifest = {
        'capturedOn': '2026-12-26', 'applicationVersion': version,
        'hostRef': baseline['hostRef'], 'bundledPluginVersion': baseline['bundledPlugin'],
        'bundledPluginSha256': baseline['bundledPluginSha256'],
        'captureTool': 'winapp ui, local target',
        'notes': [
            'WinApp CLI captured an isolated x64 build of the tagged Host with NativeArtifactAcceptance enabled.',
            'Documents is a synthetic project. The restore and migration captures show confirmation before writing.',
            'The plugin center displays the public catalog. Windows supplies some system toggle labels.',
            'Riverside is a synthetic Java world. MineRewind previews the actual bounds of the example coordinates.',
            'No user data was used. The original frames were resized and encoded as WebP.',
        ],
        'screenshots': records,
    }
    (destination / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    sizes = {r['full']: {key: r[key] for key in ['width', 'height', 'small', 'smallWidth']} for r in records}
    (destination / 'sizes.json').write_text(json.dumps(sizes, indent=2) + '\n', encoding='utf-8')
    print(f'Prepared {len(records)} document screenshots and responsive pairs in {destination}.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--input', type=Path, required=True)
    build(parser.parse_args().input.resolve())
