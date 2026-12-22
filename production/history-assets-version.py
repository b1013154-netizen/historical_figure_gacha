from pathlib import Path
base=Path('C:/AIMovie/HomePage/public'); p=base/'history-gacha.html';s=p.read_text(encoding='utf8').replace('/history-gacha.css"','/history-gacha.css?v=portraits-1"').replace('/history-gacha.js"','/history-gacha.js?v=portraits-1"');p.write_text(s,encoding='utf8')
p=base/'history-gacha.js';s=p.read_text(encoding='utf8').replace("fetch('/history-people.json')","fetch('/history-people.json?v=portraits-1')");p.write_text(s,encoding='utf8')
