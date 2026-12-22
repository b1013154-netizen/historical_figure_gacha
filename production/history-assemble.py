from pathlib import Path
import json,runpy,re,html
from urllib.parse import quote
b=Path('C:/AIMovie');d=runpy.run_path(str(b/'history-match.py'));root=d['root'];people=d['people']
aliases=json.loads((b/'history-alias.json').read_text(encoding='utf8'))
names=json.loads((b/'history-img-map.json').read_text(encoding='utf8'))
notes={}
for line in """
卑弥呼|邪馬台国の女王。魏に使者を送り、「親魏倭王」の称号を得たと中国の史書に記される。
壱与|卑弥呼の後に倭国の女王に立ったと『魏志倭人伝』に記される。台与とも呼ばれる。
蘇我蝦夷|父の馬子に続いて大臣となり、子の入鹿とともに飛鳥の朝廷で権勢を振るった。
額田王|天智・天武天皇の時代の歌人。近江の都への旅などを詠んだ歌が『万葉集』に残る。
紫式部|平安時代の宮廷に仕え、光源氏とその子孫を描く長編『源氏物語』を書いた。
清少納言|中宮定子に仕え、宮廷のひとこまや自然の表情を随筆『枕草子』に書き留めた。
山上憶良|奈良時代の歌人。貧しい暮らしを対話の形で描いた「貧窮問答歌」を残した。
稗田阿礼|天武天皇の命で帝紀などを覚え伝え、その語りが太安万侶による『古事記』編纂のもとになった。
徳川家康|関ヶ原の戦いに勝利し、1603年に征夷大将軍となって江戸幕府を開いた。
織田信長|桶狭間で今川義元を破り、近畿を中心に勢力を拡大。安土城を築いて天下統一を進めた。
豊臣秀吉|小田原攻めなどを経て全国を統一。太閤検地と刀狩を進め、土地と身分の仕組みを変えた。
葛飾北斎|富士山をさまざまな土地や天候から描いた浮世絵師。連作『冨嶽三十六景』に「神奈川沖浪裏」がある。
長谷川等伯|安土桃山時代の絵師。墨の濃淡と余白で霧の中の林を表した『松林図屏風』で知られる。
狩野永徳|城や御殿を飾る大画面の障壁画を制作。力強い巨木や獅子を描き、桃山文化を代表した。
俵屋宗達|やまと絵の伝統を生かし、金地に大胆な構図を配した『風神雷神図屏風』などを描いた。
尾形光琳|絵画と工芸を手がけた琳派の芸術家。『燕子花図屏風』に草花をリズミカルに配した。
尾形乾山|京焼の陶工。兄の光琳とも協力し、草花や和歌を器のかたちと結びつけた。
鈴木春信|多色摺りの浮世絵「錦絵」の初期を代表する絵師。季節の風俗や若者の姿を描いた。
快慶|鎌倉時代の仏師。東大寺の復興に携わり、阿弥陀如来像など数多くの仏像を制作した。
世阿弥|父の観阿弥とともに能を発展させ、演技や修業の考え方を『風姿花伝』にまとめた。
観阿弥|大和猿楽の役者・作者。歌舞を取り入れ、子の世阿弥とともに後の能へつながる舞台を築いた。
建部賢弘|江戸時代の数学者。円周率の精密な計算に取り組み、関孝和の数学を発展させた。
梅棹忠夫|民族学者。各地の生活を調査して文明を比較し、国立民族学博物館の初代館長を務めた。
石ノ森章太郎|『サイボーグ009』を描き、『仮面ライダー』の原作を手がけた漫画家。
フィリッポス2世|マケドニア王。軍制を改革し、カイロネイアの戦いでアテナイ・テーバイの連合軍を破った。
ザラ・ヤコブ|15世紀のエチオピア皇帝。王権を強化し、教会の教義や礼拝の統一を進めた。
三浦義村|鎌倉幕府の御家人。承久の乱では幕府側に立ち、北条氏を支えた。
日野富子|将軍足利義政の妻。応仁の乱の前後に幕府の財政や将軍の後継問題に深く関わった。
島津歳久|兄の義久らとともに島津氏の九州進出を支えた戦国武将。
島津家久|沖田畷の戦いで龍造寺隆信の軍を破るなど、島津氏の領土拡大に貢献した。
李斯|秦の始皇帝を補佐し、郡県制の整備や文字の統一を進めた丞相。
フランシス・ベーコン|観察と実験から知識を組み立てる帰納法を重視し、『ノヴム・オルガヌム』を著した。
徳川慶喜|江戸幕府最後の将軍。1867年に朝廷へ政権を返す大政奉還を申し出た。
メアリー・ステュアート|幼くしてスコットランド女王となった。退位後はイングランドで長く拘禁された。
ジョルジュ・ビゼ|フランスの作曲家。セビリアを舞台にしたオペラ『カルメン』を作曲した。
アンデルセン|デンマークの童話作家。『人魚姫』『みにくいアヒルの子』『雪の女王』を著した。
ジョット|イタリアの画家。パドヴァのスクロヴェーニ礼拝堂に人物の感情と物語を描く壁画群を制作した。
スリニヴァーサ・ラマヌジャン|インドの数学者。整数の分割や無限級数を研究し、ハーディと共同研究を行った。
ジョン・フォン・ノイマン|数学者。ゲーム理論を発展させ、プログラムを記憶するコンピューターの設計に貢献した。
幸田文|随筆や小説で暮らしと人の手仕事を描いた作家。代表作に芸者置屋を舞台とした『流れる』がある。
沢庵宗彭|江戸初期の臨済宗の僧。紫衣事件で流罪となり、のちに品川の東海寺を開いた。
高野長英|蘭学者。異国船打払令を批判する『戊戌夢物語』を書き、蛮社の獄で投獄された。
マリ・キュリー|放射能を研究してポロニウムとラジウムの発見に携わり、物理学賞と化学賞の両方でノーベル賞を受けた。
""".strip().splitlines():
 name,text=line.split('|');notes[name]=text
def summary(p):
 text=d['clean'](p.get('extract',''))
 parts=[s.strip()+'。' for s in text.split('。') if s.strip()]
 first=re.split('は[、,]',parts[0],maxsplit=1)[-1] if parts else ''
 def score(s):
  if len(s)>150 or len(s)<9:return -100
  points=sum(3 for k in ['創','築','確立','開発','編纂','発見','記した','設立','建設','著し','受賞','発表','描い','発明','開い','勝利','率い','制作','作曲','活躍','導い','整備','代表作','尽力','統一','改革','提唱','指揮','残し','執筆','即位','中心','締結','発展','を務め','を行','に任','として知ら','を著','を進','である。'] if k in s)
  if '『' in s:points+=4
  if re.search('別名|本名|法名|改名|洗礼名|号は|諱|幼名|通称|渾名|爵位|長男|次男|三男|四男|次女|長女|生まれ|の子。|表記|発音|読み|他の|曖昧|転送',s):points-=8
  return points
 ranked=sorted(enumerate(parts[1:]),key=lambda x:(-score(x[1]),x[0]))
 if len(first)>130:first=''
 for _,s in ranked:
  if score(s)>0 and len(first+s)<=165:return first+s
 return first or (parts and min(parts,key=len)) or ''
credits={}
def tidy(t):return html.unescape(re.sub(r'<[^>]*>',' ',t)).strip()
for folder in b.glob('history-credits*'):
 if not folder.is_dir():continue
 for f in folder.glob('*.json'):
  for p in json.loads(f.read_text(encoding='utf8'))['pages']:
   m=p.get('imageinfo',[{}])[0].get('extmetadata',{})
   if m:credits[p['title'].split(':',1)[-1].casefold()]=m
fem=set('卑弥呼 壱与 額田王 日野富子 申師任堂 フローレンス・ナイチンゲール'.split())
unfit={14,264,265,299} # Checked again by filename below.
unfitnames={'額田王','長谷川等伯','狩野永徳','快慶','張保皐'}
out=root/'assets/history-art';out.mkdir(exist_ok=True)
for i,r in enumerate(people,1):
 p=d['page'](aliases.get(r['name'],r['name']));name=r['name'];r['bio']=notes.get(name) or summary(p)
 assert r['bio'],name
 r['article']=p.get('title') or name
 if name=='フィリッポス2世':r['article']='ピリッポス2世 (マケドニア王)'
 if name=='ザラ・ヤコブ':r['article']='ザラ・ヤコブ'
 fn=names.get(str(i),'')
 if name=='徳川家康':fn='Portrait of Tokugawa Ieyasu.jpg'
 if name in unfitnames or re.search('花押|歌碑|_ka[oō]|[ _]Kaou|signature|monument|墓|grave|tomb|plaque|temple|birthplace|家紋|記念館|記念碑|manuscript',fn,re.I):fn=''
 m=credits.get(fn.casefold(),{})
 if fn:
  r['file']=fn;r['picture']='https://commons.wikimedia.org/wiki/Special:FilePath/'+quote(fn.replace(' ','_'))+'?width=330'
  credit=tidy(m.get('Artist',{}).get('value','')); lic=tidy(m.get('LicenseShortName',{}).get('value',''));url=m.get('LicenseUrl',{}).get('value','')
  r['credit']=((credit[:230]+' ／ ') if credit else '')+(lic or 'Wikimedia Commons・作者と利用条件')
  if lic:r['license']=lic
  if url.startswith(('http://','https://')):r['licenseUrl']=url
  local=b/'history-final'/f'{i}.img'
  if local.exists() and m and fn==names.get(str(i)):
   data=local.read_bytes();ext='jpg' if data.startswith(b'\xff\xd8') else 'png' if data.startswith(b'\x89PNG') else 'webp' if data[8:12]==b'WEBP' else 'gif'
   if len(data)<1400000:
    (out/f'{i}.{ext}').write_bytes(data);r['picture']=f'/assets/history-art/{i}.{ext}'
 r['feminine']=name in fem or bool(re.search('女王|女帝|皇女|皇后|女流|女性|王女|女優|女神|の妃|正室|女房|の妻',p.get('extract','')[:210]))
(root/'history-people.json').write_text(json.dumps(people,ensure_ascii=False,separators=(',',':')),encoding='utf8')
print('total',len(people),'sources',sum('file'in r for r in people),'local',len(list(out.glob('*'))),'short biographies',[(r['name'],r['bio']) for r in people if len(r['bio'])<10][:30])
