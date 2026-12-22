from pathlib import Path
from urllib.parse import urlencode
import json,subprocess,time,re
base=Path('C:/AIMovie'); cache=base/'history-person-source';cache.mkdir(exist_ok=True)
people=json.loads((base/'HomePage/public/history-people.json').read_text(encoding='utf8'))
def api(params):
 url='https://ja.wikipedia.org/w/api.php?'+urlencode(dict(action='query',format='json',formatversion=2,**params))
 r=subprocess.run(['curl.exe','-fsSL','--max-time','26','-A','AsobibaHistoria/1.0 (https://asobiba-lab-bsa.pages.dev/history-gacha)',url],capture_output=True)
 if r.returncode:raise RuntimeError(str(r.stderr[:120]))
 return json.loads(r.stdout)['query']
def title(name):return name.replace('（',' (').replace('）',')')
def run():
 for i in range(0,len(people),20):
  f=cache/f'{i}.json'
  if f.exists():continue
  try:
   data=api(dict(titles='|'.join(title(p['name']) for p in people[i:i+20]),redirects=1,prop='extracts|pageimages|pageprops',exintro=1,explaintext=1,exlimit=20,piprop='thumbnail|name',pilimit=20,pithumbsize=330,pilicense='free'))
   f.write_text(json.dumps(data,ensure_ascii=False),encoding='utf8')
  except Exception as e: print(i,e,flush=True)
  time.sleep(.45)
 print('batches',len(list(cache.glob('*.json'))),flush=True)
if __name__=='__main__':run()
