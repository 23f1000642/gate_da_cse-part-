# Keeps index.html and sw.js in sync with the data files.
import glob,re
files=sorted(glob.glob('data/dsa/*.js'))+sorted(glob.glob('data/dbms/*.js'))+sorted(glob.glob('data/calc/*.js'))+sorted(glob.glob('data/logic/*.js'))+sorted(glob.glob('data/pyq/*.js'))
tags='\n'.join(f'<script src="{f}"></script>' for f in files)
s=open('index.html').read()
s=re.sub(r'<script src="js/registry.js"></script>.*?<script src="js/app.js"></script>', '<script src="js/registry.js"></script>\n'+tags+'\n<script src="js/app.js"></script>', s, flags=re.S)
open('index.html','w').write(s)
w=open('sw.js').read()
lst=',\n'.join(f'  "./{f}"' for f in files)
w=re.sub(r"(icons/icon.svg',\n).*?(\n\];)", lambda m: m.group(1)+lst+m.group(2), w, flags=re.S)
w=re.sub(r"da-guru-v\d+", "da-guru-v"+str(len(files)+100), w)
open('sw.js','w').write(w)
print(len(files),'files')
