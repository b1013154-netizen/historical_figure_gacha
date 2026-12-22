from pathlib import Path
import json,time,subprocess,re,html,hashlib
from urllib.parse import urlencode,quote
b=Path('C:/AIMovie'); root=b/'HomePage/public';dest=root/'assets/history-art'; people=json.loads((root/'history-people.json').read_text(encoding='utf8'));ids=json.loads((b/'history-sheets/groups.json').read_text(encoding='utf8'))[19]
def get(url):
 r=subprocess.run(['curl.exe','-sSL','--max-time','15','-A','HistorianCards/1.0 (https://asobiba-lab-bsa.pages.dev/history-gacha)',url],capture_output=True)
 return r.stdout
changes={}
for start in range(0,30,10):
 group=[i for i in ids[start:start+10] if i not in (666,681)]
 q=get('https://ja.wikipedia.org/w/api.php?'+urlencode(dict(action='query',format='json',formatversion=2,titles='|'.join('File:'+people[i-1]['file'] for i in group),prop='imageinfo',iiprop='url|extmetadata',iiurlwidth=330,iiextmetadatafilter='Artist|LicenseUrl|LicenseShortName')))
 try:pages=json.loads(q)['query']['pages']
 except Exception:time.sleep(3);continue
 for i in group:
  file=people[i-1]['file'];pg=next((p for p in pages if p['title'].split(':',1)[-1].replace('_',' ').casefold()==file.casefold()),{});info=pg.get('imageinfo',[{}])[0];m=info.get('extmetadata',{})
  if not m or not info.get('thumburl'):continue
  old=b/'history-final'/f'{i}.img'
  data=old.read_bytes() if old.exists() else get(info['thumburl'])
  if not data.startswith((b'\xff\xd8',b'\x89PNG')):continue
  ext='jpg' if data[:2]==b'\xff\xd8' else 'png';f=f'{i}.{ext}';(dest/f).write_bytes(data)
  clean=lambda x:html.unescape(re.sub(r'<[^>]+>',' ',m.get(x,{}).get('value',''))).strip()
  changes[str(i)]=dict(picture='/assets/history-art/'+f,credit=(clean('Artist')+' ／ '+clean('LicenseShortName')).strip(),license=clean('LicenseShortName'),licenseUrl=clean('LicenseUrl'))
  time.sleep(.5)
 time.sleep(2)
(b/'history-recovered.json').write_text(json.dumps(changes,ensure_ascii=False),encoding='utf8');print('historical images',len(changes))
