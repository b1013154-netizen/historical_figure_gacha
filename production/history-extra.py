from pathlib import Path
import runpy,json,re,subprocess,time
from urllib.parse import urlencode,quote
b=Path('C:/AIMovie');d=runpy.run_path(str(b/'history-match.py'))
aliases=json.loads((b/'history-alias.json').read_text(encoding='utf8'))
bad=re.compile('花押|歌碑|_ka[oō]|Kaou|Takenakakao|signature|monument|墓|grave|tomb|plaque|temple|birthplace|家紋|autograph|記念館|記念碑|manuscript|Memorial_hall',re.I)
items=[]
for r in d['people']:
 p=d['page'](aliases.get(r['name'],r['name'])); im=p.get('pageimage','')
 if im and not bad.search(im):continue
 if q:=p.get('pageprops',{}).get('wikibase_item'):items.append((r['name'],q))
extra={}
for i in range(0,len(items),18):
 batch=items[i:i+18]
 url='https://www.wikidata.org/w/api.php?'+urlencode(dict(action='wbgetentities',format='json',ids='|'.join(q for _,q in batch),props='claims'))
 proc=subprocess.run(['curl.exe','-fsSL','--max-time','30',url],capture_output=True)
 try:
  ent=json.loads(proc.stdout)['entities']
  for name,q in batch:
   claims=ent[q]['claims'].get('P18',[])
   if claims:extra[name]=claims[0]['mainsnak']['datavalue']['value']
 except Exception:pass
(b/'history-extra-img.json').write_text(json.dumps(extra,ensure_ascii=False),encoding='utf8')
print('extra',len(extra))
