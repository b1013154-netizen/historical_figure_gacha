from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import json,re,subprocess,time
base=Path('C:/AIMovie');pics=base/'history-thumbs'
rows={p['pageid']:p['thumbnail']['source'] for f in (base/'history-person-source').glob('*.json') for p in json.loads(f.read_text(encoding='utf8'))['pages'] if 'thumbnail' in p}
def download(row):
 id,url=row;p=pics/f'{id}.img'
 if p.exists():return
 url=url.split('?')[0].replace('thumb.wikimedia.org','upload.wikimedia.org')
 for u in [url,re.sub(r'/\d+px-', '/250px-',url)]:
  r=subprocess.run(['curl.exe','-fsSL','--max-time','10',u],capture_output=True);b=r.stdout
  if not r.returncode and (b[:2]==b'\xff\xd8' or b.startswith((b'\x89PNG',b'GIF8')) or b[8:12]==b'WEBP'):
   p.write_bytes(b);return
with ThreadPoolExecutor(4) as pool:list(pool.map(download,rows.items()))
print(len(list(pics.glob('*'))))
