from pathlib import Path
import json,time,subprocess
from urllib.parse import urlencode
base=Path('C:/AIMovie'); out=base/'history-credits-ja';out.mkdir(exist_ok=True)
seen=set()
for n in range(4):
 files=sorted({p['pageimage'].replace('_',' ') for f in (base/'history-person-source').glob('*.json') for p in json.loads(f.read_text(encoding='utf8'))['pages'] if 'pageimage' in p} .union(set(json.loads((base/'history-extra-img.json').read_text(encoding='utf8')).values())) - seen)
 for i in range(0,len(files),20):
  names=files[i:i+20]
  url='https://ja.wikipedia.org/w/api.php?'+urlencode(dict(action='query',format='json',formatversion=2,redirects=1,titles='|'.join('File:'+v for v in names),prop='imageinfo',iiprop='extmetadata',iiextmetadatafilter='Artist|Credit|LicenseShortName|LicenseUrl|Attribution'))
  p=subprocess.run(['curl.exe','-fsSL','--max-time','18',url],capture_output=True)
  if p.returncode:continue
  try:
   q=json.loads(p.stdout)['query']
   (out/f'{n}-{i}.json').write_text(json.dumps(q,ensure_ascii=False),encoding='utf8');seen.update(names)
  except Exception:pass
  time.sleep(.35)
 if len(list((base/'history-person-source').glob('*.json')))>=50 and n>=1:break
 time.sleep(2)
print(len(seen),'credits requested')

