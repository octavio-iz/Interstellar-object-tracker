"""Builds the one-file page. Run: python3 src/build.py index.html"""
import sys,pathlib
d=pathlib.Path(__file__).parent; r=lambda n:(d/n).read_text(encoding='utf8')
fonts=r('fonts.css')
h=r('index.html')
for k,v in (('/*FONTS*/',fonts),('/*CSS*/',r('style.css')+r('theme.css')),('/*DATA*/',r('data.js')),('/*JS*/',r('main.js')+r('pages.js'))):
    assert h.count(k)==1,k; h=h.replace(k,v)
pathlib.Path(sys.argv[1]).write_text(h,encoding='utf8'); print(len(h))
