from pathlib import Path
p=Path('C:/AIMovie/HomePage/public/history-gacha.js');s=p.read_text(encoding='utf8')
s=s.replace("article.textContent = '人物紹介：日本語版Wikipedia（編集済み）';","article.textContent = '人物紹介の参考：日本語版Wikipedia';")
s=s.replace("    el.append(sources);","""    if (!person.file) {
      sources.append(document.createElement('br'), '人物イラスト：遊び場制作（想像画）');
      if (person.referenceFile) {
        const record = link.cloneNode(false);
        record.href = 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(person.referenceFile);
        record.textContent = 'この人物の関連資料を見る';
        sources.append(document.createElement('br'), record);
      }
    }
    el.append(sources);""")
s=s.replace("    $('results').hidden = false;\n    $('front').replaceChildren();","""    $('results').hidden = false;
    const heading = $('results').querySelector('h2');
    heading.tabIndex = -1;
    heading.focus();
    $('front').replaceChildren();""")
p.write_text(s,encoding='utf8')
p=Path('C:/AIMovie/history-complete.py');s=p.read_text(encoding='utf-8-sig').replace(" r['picture']=fn"," if r.get('file'):r['referenceFile']=r['file']\n r['picture']=fn");p.write_text(s,encoding='utf8')
