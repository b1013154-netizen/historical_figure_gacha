from pathlib import Path
p=Path('C:/AIMovie/HomePage/public/history-gacha.js')
s=p.read_text(encoding='utf8')
s=s.replace("img.src = person.picture || '/assets/history-art/' + person.id + '.svg';","img.src = person.picture;")
s=s.replace("person.picture ? 'の肖像資料' : 'の想像画'","person.file ? 'の肖像資料' : 'の想像画'")
s=s.replace("person.picture ? '肖像資料' : '想像画'","person.file ? '肖像資料' : '想像画'")
s=s.replace("      $('front').replaceChildren(face);","""      $('front').replaceChildren(face);
      const sparks = $('sparks');
      sparks.replaceChildren();
      if (rank >= 2) {
        const fragment = document.createDocumentFragment();
        const number = 4 + rank * 3;
        for (let i=0;i<number;i++) {
          const spark = document.createElement('i');
          const angle = 2*Math.PI*i/number;
          const radius = (i%3===0?125:90) + rank*3;
          spark.style.setProperty('--x',Math.round(Math.cos(angle)*radius)+'px');
          spark.style.setProperty('--y',Math.round(Math.sin(angle)*radius)+'px');
          spark.style.setProperty('--trail',(i%4)*75+'ms');
          fragment.append(spark);
        }
        sparks.append(fragment);
      }""")
s=s.replace("    $('front').replaceChildren();\n    $('progress')","    $('front').replaceChildren();\n    $('sparks').replaceChildren();\n    $('progress')")
p.write_text(s,encoding='utf8')
p=Path('C:/AIMovie/HomePage/public/history-gacha.html');s=p.read_text(encoding='utf8').replace('<div class="rays" aria-hidden="true"></div>','<div class="rays" aria-hidden="true"></div><div id="sparks" aria-hidden="true"></div>');p.write_text(s,encoding='utf8')
