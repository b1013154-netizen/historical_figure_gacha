from pathlib import Path
import json,base64
b=Path('C:/AIMovie');root=b/'HomePage/public';p=json.loads((root/'history-people.json').read_text(encoding='utf8'));out=b/'history-sheets';out.mkdir(exist_ok=True)
ids=[i for i,r in enumerate(p,1) if not r.get('picture','').startswith('/') and r.get('file') and i not in (79,140,142,971)]
groups=[ids[i:i+30] for i in range(0,len(ids),30)]
(out/'groups.json').write_text(json.dumps(groups),encoding='utf8')
(out/'0.png').write_bytes(base64.b64decode((b/'history-atlas.b64').read_bytes()))
prompts=[]
for group in groups:
 names=[p[i-1]['name']+' ('+p[i-1]['field']+')' for i in group]
 while len(names)<30:names.append('an antique quill on parchment, no person')
 prompts.append('\n'.join('Row '+str(k//5+1)+': '+' | '.join(names[k:k+5]) for k in range(0,30,5)))
(out/'prompts.json').write_text(json.dumps(prompts,ensure_ascii=False),encoding='utf8')
print(len(groups),len(ids))
