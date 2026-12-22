from pathlib import Path
import runpy,json,re,subprocess,time
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlencode,quote
b=Path('C:/AIMovie');d=runpy.run_path(str(b/'history-match.py'));aliases=json.loads((b/'history-alias.json').read_text(encoding='utf8'));extra=json.loads((b/'history-extra-img.json').read_text(encoding='utf8'))
out=b/'history-final';out.mkdir(exist_ok=True)
names={}
for i,r in enumerate(d['people'],1):
 p=d['page'](aliases.get(r['name'],r['name'])); fn=extra.get(r['name'],p.get('pageimage','')).replace('_',' ')
 if fn:names[i]=fn
(b/'history-img-map.json').write_text(json.dumps(names,ensure_ascii=False),encoding='utf8')
def download(item):
 i,fn=item;target=out/f'{i}.img'
 if target.exists():return
 p=d['page'](aliases.get(d['people'][i-1]['name'],d['people'][i-1]['name']))
 old=b/'history-thumbs'/f"{p.get('pageid')}.img"
 if old.exists() and p.get('pageimage','').replace('_',' ')==fn:target.write_bytes(old.read_bytes());return
 u='https://commons.wikimedia.org/wiki/Special:FilePath/'+quote(fn.replace(' ','_'))+'?width=330'
 proc=subprocess.run(['curl.exe','-fsSL','--max-time','18',u],capture_output=True);v=proc.stdout
 if v.startswith((b'\xff\xd8',b'\x89PNG',b'GIF8')) or v[8:12]==b'WEBP':target.write_bytes(v)
with ThreadPoolExecutor(4) as pool:list(pool.map(download,names.items()))
print('local',len(list(out.glob('*'))))
