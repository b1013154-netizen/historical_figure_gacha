from pathlib import Path
root=Path('C:/AIMovie/HomePage/public')
p=root/'history-gacha.html';s=p.read_text(encoding='utf-8-sig').replace('人物カードの中央には名前と分野にちなんだ収集用の紋様を配しました。','人物カードには肖像資料または遊び場で制作した想像画を掲載しています。人物紹介は日本語版Wikipediaの記事をもとに抜粋・編集しました（<a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>）。出典と画像クレジットは各カードから確認できます。')
s=s.replace('</main>', '''</main>
<dialog id="opening" aria-labelledby="open-title"><div class="opening-head"><div><small id="progress"></small><h2 id="open-title">パックを開封</h2></div><button id="skip" type="button">一覧へ</button></div>
<div class="chamber" id="chamber"><div class="rays" aria-hidden="true"></div><div class="turntable"><div class="turner" id="turner"><div class="back foilback" aria-hidden="true"><b>H</b><span>HISTORIA</span></div><div id="front"></div></div></div><div class="wrapper" aria-hidden="true"><div class="tear"></div><div class="packet"><span>HISTORIA</span><b>歴史人物集</b><small>COLLECTOR PACK</small></div></div></div>
<div class="controls"><p id="reveal-status" role="status"></p><button id="step" type="button">パックを開ける</button></div></dialog>''')
p.write_text(s,encoding='utf8')
p=root/'history-gacha.js';s=p.read_text(encoding='utf-8-sig')
s=s[:s.index('  function engrave')]+s[s.index('  function card'):]
s=s.replace('<div class="seal" aria-hidden="true"><canvas></canvas><strong></strong></div><h3></h3><p></p>', '<div class="seal portrait"><img loading="lazy" alt=""><small></small></div><h3></h3><p class="category"></p><p class="bio"></p>')
l=s.index('    const sigil');r=s.index('    el.querySelector(\'h3\')',l)
s=s[:l]+'''    const img = el.querySelector('img');
    img.src = person.picture || '/assets/history-art/' + person.id + '.svg';
    img.alt = person.name + (person.picture ? 'の肖像資料' : 'の想像画');
    el.querySelector('.portrait small').textContent = person.picture ? '肖像資料' : '想像画';
    el.querySelector('.bio').textContent = person.bio;
'''+s[r:]
s=s.replace("    link.href = 'https://ja.wikipedia.org/w/index.php?search=' + encodeURIComponent(person.name.replace('（',' (').replace('）',')'));","""    link.href = 'https://ja.wikipedia.org/wiki/' + encodeURIComponent(person.article || person.name);
    const sources = document.createElement('details');
    const label = document.createElement('summary');
    label.textContent = '出典・クレジット';
    sources.append(label);
    const article = link.cloneNode(false);
    article.textContent = '人物紹介：日本語版Wikipedia（編集済み）';
    sources.append(article, document.createElement('br'));
    const license = link.cloneNode(false);
    license.href = 'https://creativecommons.org/licenses/by-sa/4.0/';
    license.textContent = '本文：CC BY-SA 4.0';
    sources.append(license);
    if (person.file) {
      const credit = link.cloneNode(false);
      credit.href = 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(person.file);
      credit.textContent = '画像：' + person.credit;
      sources.append(document.createElement('br'), credit);
      if (person.licenseUrl) {
        const terms = link.cloneNode(false);
        terms.href = person.licenseUrl;
        terms.textContent = person.license;
        sources.append(' ／ ', terms);
      }
    }
    el.append(sources);""")
s=s.replace("    $('results').hidden = false;\n    $('drawn').replaceChildren(...pulls);","    beginOpening(pulls);")
i=s.index('  async function start')
s=s[:i]+'''  const opening = $('opening');
  let pack = [], cursor = 0, phase = '', timer;
  function stage(next, action, message) {
    phase = next;
    opening.dataset.phase = next;
    $('step').textContent = action;
    $('step').disabled = next === 'extracting';
    $('reveal-status').textContent = message;
  }
  function beginOpening(cards) {
    pack = cards;
    cursor = 0;
    $('front').replaceChildren();
    opening.removeAttribute('data-level');
    $('progress').textContent = cards.length + '枚入り';
    stage('sealed','パックを開ける','封を切ってカードを取り出そう。');
    opening.showModal();
    $('step').focus();
  }
  function showBack() {
    opening.removeAttribute('data-level');
    $('front').replaceChildren();
    $('progress').textContent = (cursor+1) + ' / ' + pack.length + ' 枚';
    stage('back','カードをめくる','裏向きのカードを1枚めくろう。');
    $('step').focus();
  }
  function advance() {
    if (phase === 'sealed') {
      stage('extracting','取り出しています…','パックからカードを取り出しています。');
      timer = setTimeout(showBack, matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 920);
    } else if (phase === 'back') {
      const face = pack[cursor];
      const rank = grades.findIndex(([g])=>g===face.dataset.grade);
      opening.dataset.level = String(rank);
      $('front').replaceChildren(face);
      stage('face',cursor+1===pack.length?'結果を見る':'次の1枚へ', face.dataset.grade+'　'+face.querySelector('h3').textContent);
    } else if (phase === 'face') {
      if (++cursor === pack.length) opening.close();
      else showBack();
    }
  }
  $('step').onclick = advance;
  $('chamber').onclick = e => { if (!e.target.closest('a,details') && phase !== 'face') advance(); };
  $('skip').onclick = ()=>opening.close();
  opening.addEventListener('close',()=>{
    clearTimeout(timer);
    $('drawn').replaceChildren(...pack);
    $('results').hidden = false;
    $('front').replaceChildren();
    pack = [];
    phase = '';
  });
'''+s[i:]
p.write_text(s,encoding='utf8')
