from pathlib import Path
p=Path('C:/AIMovie/HomePage/public/history-gacha.css');s=p.read_text(encoding='utf-8-sig');start=s.index('.portrait.seal');prefix=s[:start];parts=[];line='';depth=0
for c in s[start:]:
 if c=='{':
  parts.append('  '*depth+line.strip()+' {');depth+=1;line=''
 elif c=='}':
  if line.strip():parts.append('  '*depth+line.strip()+';')
  depth-=1;parts.append('  '*depth+'}');line=''
  if depth==0:parts.append('')
 elif c==';':
  if line.strip():parts.append('  '*depth+line.strip()+';')
  line=''
 else:line+=c
p.write_text(prefix.rstrip()+'\n\n'+'\n'.join(parts)+'\n',encoding='utf8')
