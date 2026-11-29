#!/usr/bin/env python3
"""Ny version av Farm-Olsson: python3 release.py "Vad som är nytt"
Höjer versionsnumret i version.json och js/version.js och uppdaterar ?v= i HTML-filerna
så att telefonerna hämtar de nya filerna i stället för gamla sparade kopior."""
import json, re, sys
nytt = sys.argv[1] if len(sys.argv) > 1 else ''
v = json.load(open('version.json'))['v'] + 1
json.dump({'v': v, 'nytt': nytt}, open('version.json', 'w'), ensure_ascii=False)
open('js/version.js', 'w').write(f'const VERSION={v};\n')
for f in ['index.html', 'artifact.html']:
    s = open(f).read()
    s = re.sub(r'((?:src|href)="(?:js/[\w]+\.js|style\.css))(?:\?v=\d+)?"', rf'\1?v={v}"', s)
    open(f, 'w').write(s)
print('Version', v)
