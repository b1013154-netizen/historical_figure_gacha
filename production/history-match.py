from pathlib import Path
import json,re,html
from urllib.parse import quote
base=Path('C:/AIMovie');root=base/'HomePage/public'
people=json.loads((root/'history-people.json').read_text(encoding='utf8'))
pages={};redirect={}
for f in (base/'history-person-source').glob('*.json'):
 q=json.loads(f.read_text(encoding='utf8'));pages.update({p['title']:p for p in q['pages']});redirect.update({a['from']:a['to'] for a in q.get('redirects',[])+q.get('normalized',[])})
def page(name):
 t=name.replace('（',' (').replace('）',')')
 for _ in range(5):t=redirect.get(t,t)
 return pages.get(t,{})
def clean(s):
 s=re.sub(r'\[[^\]]*\]','',s).replace('\n','')
 for _ in range(5):s=re.sub(r'（[^（）]*）|\([^()]*\)','',s)
 return re.sub(r'\s+',' ',s).strip()
def bio(p):
 s=clean(p.get('extract','')); sentences=re.split(r'(?<=。)',s); s=sentences[0]
 s=re.split(r'は[、,]',s,maxsplit=1)[-1]
 for x in sentences[1:]:
  if len(s)+len(x)>143:continue
  if len(x)>7:s+=x;break
 return s
if __name__=='__main__':
 bad=[]
 for i,r in enumerate(people):
  p=page(r['name'])
  if not p.get('extract') or 'disambiguation'in p.get('pageprops',{}):bad.append((i,r['name']))
 print('bad',bad)
 print('samples',[(r['name'],bio(page(r['name']))[:100]) for r in people[::60]])
 print('imgs',sum('thumbnail' in page(r['name']) for r in people))
