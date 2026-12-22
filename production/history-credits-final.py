from pathlib import Path
import json,subprocess,time
from urllib.parse import urlencode
b=Path('C:/AIMovie');out=b/'history-credits-final';out.mkdir(exist_ok=True)
def key(s):return s.split(':',1)[-1].replace('_',' ').casefold()
known={key(p['title']) for folder in b.glob('history-credits*') for f in folder.glob('*.json') for p in json.loads(f.read_text(encoding='utf8'))['pages'] if 'imageinfo' in p}
names=list(set(json.loads((b/'history-img-map.json').read_text(encoding='utf8')).values()))
names=sorted(n for n in names if key(n) not in known)
for i in range(0,len(names),8):
 batch=names[i:i+8]
 params=dict(action='query',format='json',formatversion=2,titles='|'.join('File:'+n for n in batch),prop='imageinfo',iiprop='extmetadata',iiextmetadatafilter='Artist|LicenseShortName|LicenseUrl')
 url='https://ja.wikipedia.org/w/api.php?'+urlencode(params)
 r=subprocess.run(['curl.exe','-sL','--max-time','15',url],capture_output=True)
 try:
  q=json.loads(r.stdout)['query'];(out/f'{i}.json').write_text(json.dumps(q,ensure_ascii=False),encoding='utf8')
 except Exception:print(i,r.stdout[:70],flush=True)
 time.sleep(.4)
