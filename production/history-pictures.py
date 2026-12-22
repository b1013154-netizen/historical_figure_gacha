import importlib.util
from pathlib import Path
import json,subprocess,time,sys
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlencode
root=Path('C:/AIMovie'); cache=root/'history-person-source'; pics=root/'history-thumbs';pics.mkdir(exist_ok=True)
def fetch(row):
 id,url=row
 p=pics/f'{id}.img'
 if p.exists():return
 r=subprocess.run(['curl.exe','-fsSL','--max-time','12',url],capture_output=True)
 b=r.stdout
 if not r.returncode and (b.startswith((b'\xff\xd8',b'\x89PNG',b'GIF8')) or b[8:12]==b'WEBP'): p.write_bytes(b)
def main():
 seen=set()
 with ThreadPoolExecutor(5) as pool:
  for i in range(20):
   rows=[(p['pageid'],p['thumbnail']['source']) for f in cache.glob('*.json') for p in json.loads(f.read_text(encoding='utf8'))['pages'] if 'thumbnail' in p and p['pageid'] not in seen]
   seen.update(x[0] for x in rows)
   list(pool.map(fetch,rows))
   if len(list(cache.glob('*.json')))==50:break
   time.sleep(2)
 print('saved',len(list(pics.glob('*'))),'of',len(seen))
if __name__=='__main__':main()
