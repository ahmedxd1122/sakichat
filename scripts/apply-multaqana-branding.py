from pathlib import Path
from PIL import Image
import shutil, json, re

root = Path(__file__).resolve().parents[1]
source = Path('/home/ubuntu/upload/file_0000000087e48246a6b881832b5df784.png')
public = root / 'public'
android_res = root / 'android/app/src/main/res'

img = Image.open(source).convert('RGB')
# Preserve the supplied original inside the project for reproducible icon regeneration.
(public / 'branding').mkdir(exist_ok=True)
shutil.copy2(source, public / 'branding/multaqana-original.png')

# Use the complete supplied artwork; all outputs are deterministic resizes.
for name, size in [('saki-icon.png', 512), ('favicon.png', 192), ('icon-192.png', 192), ('icon-512.png', 512)]:
    img.resize((size, size), Image.Resampling.LANCZOS).save(public / name, optimize=True)

(public / 'icons').mkdir(exist_ok=True)
for size in [72, 96, 128, 144, 152, 192, 384, 512]:
    img.resize((size, size), Image.Resampling.LANCZOS).save(public / 'icons' / f'icon-{size}x{size}.png', optimize=True)

# Android launcher resources: same brand artwork in each density bucket.
for directory, size in [('mipmap-mdpi',48), ('mipmap-hdpi',72), ('mipmap-xhdpi',96), ('mipmap-xxhdpi',144), ('mipmap-xxxhdpi',192)]:
    target = android_res / directory
    target.mkdir(exist_ok=True)
    icon = img.resize((size, size), Image.Resampling.LANCZOS)
    for filename in ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png']:
        icon.save(target / filename, optimize=True)

manifest = json.loads((public / 'manifest.json').read_text())
manifest['name'] = 'ملتقانا - غرف الدردشة الصوتية'
manifest['short_name'] = 'ملتقانا'
manifest['description'] = 'تواصل وترفيه ومجتمع في غرف الدردشة الصوتية العربية'
manifest['theme_color'] = '#5b21b6'
manifest['background_color'] = '#16072d'
for icon in manifest.get('icons', []):
    icon['src'] = '/saki-icon.png'
for shot in manifest.get('screenshots', []):
    shot['label'] = 'ملتقانا - الشاشة الرئيسية'
for shortcut in manifest.get('shortcuts', []):
    for icon in shortcut.get('icons', []): icon['src'] = '/saki-icon.png'
(public / 'manifest.json').write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + '\n')

# Keep technical asset filenames for compatibility, but replace visual SVGs with image-backed brand marks.
for svg_name in ['icon.svg', 'icon-maskable.svg']:
    (public / svg_name).write_text('''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><image href="/saki-icon.png" width="512" height="512" preserveAspectRatio="xMidYMid slice"/></svg>\n''')

# Replace old user-facing metadata and splash alt text.
index = root / 'index.html'
s = index.read_text()
repls = {
    '<title>ساكي</title>': '<title>ملتقانا</title>',
    'تواصل • ترفيه • مجتمع - غرف الصوت العربية': 'تواصل • ترفيه • مجتمع - غرف الدردشة الصوتية العربية',
    'content="ساكي"': 'content="ملتقانا"',
    'content="ساكي - غرف الصوت العربية"': 'content="ملتقانا - غرف الدردشة الصوتية العربية"',
    'alt="ساكي"': 'alt="ملتقانا"',
    "app: 'Saki Chat'": "app: 'Multaqana'",
    'Saki startup diagnostics': 'Multaqana startup diagnostics',
}
for a,b in repls.items(): s = s.replace(a,b)
index.write_text(s)

cap = root / 'capacitor.config.json'
cap_data = json.loads(cap.read_text())
cap_data['appName'] = 'ملتقانا'
cap.write_text(json.dumps(cap_data, ensure_ascii=False, indent=2) + '\n')

strings = android_res / 'values/strings.xml'
if strings.exists():
    s = strings.read_text().replace('>Saki<', '>ملتقانا<')
    strings.write_text(s)
