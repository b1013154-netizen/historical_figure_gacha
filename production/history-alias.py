import runpy,json,subprocess
from pathlib import Path
from urllib.parse import urlencode
base=Path('C:/AIMovie')
aliases={'源信':'源信 (僧侶)','佐竹義重':'佐竹義重 (十八代当主)','フィリッポス2世':'ピリッポス2世','武帝（前漢）':'武帝 (漢)','玄宗':'玄宗 (唐)','スリニヴァーサ・ラマヌジャン':'シュリニヴァーサ・ラマヌジャン','ザラ・ヤコブ':'ザラ・ヤコブ (エチオピア皇帝)','シャカ':'シャカ・ズールー','テオドラ（ユスティニアヌス1世の皇后）':'テオドラ (ユスティニアヌスの皇后)','オットー1世':'オットー1世 (神聖ローマ皇帝)','カール5世':'カール5世 (神聖ローマ皇帝)','メアリー・ステュアート':'メアリー (スコットランド女王)','オラニエ公ウィレム1世':'ウィレム1世 (オラニエ公)','フランシス・ベーコン':'フランシス・ベーコン (哲学者)','ショーペンハウアー':'アルトゥル・ショーペンハウアー','シモーヌ・ヴェイユ':'シモーヌ・ヴェイユ (哲学者)','ジョット':'ジョット・ディ・ボンドーネ','ジョルジュ・ビゼ':'ジョルジュ・ビゼー','アンデルセン':'ハンス・クリスチャン・アンデルセン'}
q=runpy.run_path(str(base/'history-profiles.py'))['api'](dict(titles='|'.join(aliases.values()),redirects=1,prop='extracts|pageimages|pageprops',exintro=1,explaintext=1,exlimit=20,piprop='thumbnail|name',pilimit=20,pithumbsize=330,pilicense='free'))
(base/'history-person-source/zz.json').write_text(json.dumps(q,ensure_ascii=False),encoding='utf8')
(base/'history-alias.json').write_text(json.dumps(aliases,ensure_ascii=False),encoding='utf8')
