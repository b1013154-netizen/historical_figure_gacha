from pathlib import Path

import json
root=Path('C:/AIMovie/HomePage/public')
raw=Path('C:/AIMovie/history-list.txt').read_text(encoding='utf-8-sig').replace('世界史\n','近代の教育と政治|鳩山一郎 吉田茂 原敬 高橋是清 犬養毅 森有礼 大久保利通の盟友黒田清隆\n世界史\n').replace('大久保利通の盟友黒田清隆','後藤新平')
raw+='革命と独立|ナポレオン・ボナパルト ジルベール・デュ・モティエ・ド・ラファイエット マクシミリアン・ロベスピエール ジュゼッペ・ガリバルディ カミッロ・カヴール エメリン・パンクハースト ホセ・リサール\n'
for a,b in {'スレイマン大帝の妃ヒュッレム':'ヒュッレム・スルタン','葛飾北斎の同時代人ターナー':'ジョゼフ・マロード・ウィリアム・ターナー','グリム兄弟のヤーコプ':'ヤーコプ・グリム','グリム兄弟のヴィルヘルム':'ヴィルヘルム・グリム','隋文帝':'楊堅','武帝 張騫':'武帝（前漢） 張騫','世宗大王':'世宗（朝鮮王）','アンデルセン グ':'ハンス・クリスチャン・アンデルセン グ','ゲーテ フ':'ヨハン・ヴォルフガング・フォン・ゲーテ フ','門左衛門':'門左衛門'}.items():raw=raw.replace(a,b)
rows=[]
for line in raw.splitlines():
 if '|' not in line:
  if line:region=line
  continue
 field,names=line.split('|')
 for name in names.split():rows.append(dict(name=name,region=region,field=field))
assert len({r['name'] for r in rows})==len(rows)==1000
(root/'history-people.json').write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':')),encoding='utf8')

