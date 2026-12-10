"""Assemble index.html from index.src.html + components/ (replaces <!--@include path--> markers).
Usage: python tools/build.py   (no dependencies)"""
import re, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
read = lambda p: open(os.path.join(ROOT, p), encoding='utf-8').read()
html = re.sub(r'<!--@include ([\w./-]+)-->', lambda m: read(m.group(1)).rstrip('\n'), read('index.src.html'))
open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8').write(html)
print('index.html built:', len(html) // 1024, 'KB')
