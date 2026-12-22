from pathlib import Path
from urllib.request import urlopen,Request
from urllib.parse import quote
from concurrent.futures import ThreadPoolExecutor
cache=Path('C:/AIMovie/history-sources')
cache.mkdir(exist_ok=True)
years=[-44,-322,-221,220,622,645,794,835,901,1000,1027,1185,1199,1227,1333,1338,1408,1453,1492,1519,1543,1564,1582,1598,1600,1616,1642,1685,1707,1750,1770,1789,1804,1815,1821,1849,1867,1868,1882,1890,1900,1905,1910,1912,1916,1920,1923,1927,1930,1934,1937,1945,1948,1950,1955,1960,1965,1970,1975,1980,1985,1990,1995,2000]
def fetch(y):
 p=cache/f'{y}.html'
 if p.exists(): return
 title=('紀元前' if y<0 else '')+str(abs(y))+'年'
 try:
  import subprocess
  data=subprocess.check_output(['curl.exe','-fsSL','--max-time','18','https://ja.wikipedia.org/wiki/'+quote(title)])
  if '死去'.encode() in data:p.write_bytes(data)
 except Exception as e: print(y,str(e))
with ThreadPoolExecutor(4) as pool:list(pool.map(fetch,years))
print(len(list(cache.glob('*.html'))))

