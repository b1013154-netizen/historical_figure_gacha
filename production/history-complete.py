from pathlib import Path
import json
b=Path('C:/AIMovie');p=b/'HomePage/public/history-people.json';people=json.loads(p.read_text(encoding='utf8'))
notes=dict(line.split(' ',1) for line in (b/'history-bio-plus.txt').read_text(encoding='utf-8-sig').splitlines() if line)
for i,r in enumerate(people,1):
 if r['name'] in notes:r['bio']=notes[r['name']]
 if r.get('picture','').startswith('/') and not r['picture'].startswith('/assets/history-art/i-'):continue
 fn=f'/assets/history-art/i-{i}.jpg'
 assert (p.parent/fn.lstrip('/')).is_file(),(i,r['name'])
 if r.get('file'):r['referenceFile']=r['file']
 r['picture']=fn
 for k in ('credit','file','license','licenseUrl'):r.pop(k,None)
for r in people:r.pop('feminine',None)
assert len(people)==len({r['picture'] for r in people})==1000
assert all((p.parent/r['picture'].lstrip('/')).is_file() and len(r['bio'])>=10 for r in people)
p.write_text(json.dumps(people,ensure_ascii=False,separators=(',',':')),encoding='utf8')
print('archival',sum('file' in r for r in people),'illustrations',sum('file' not in r for r in people))
