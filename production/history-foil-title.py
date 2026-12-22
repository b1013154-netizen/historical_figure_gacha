from pathlib import Path
p=Path('C:/AIMovie/HomePage/public/history-gacha.js');s=p.read_text(encoding='utf8')
s=s.replace("    phase = next;\n    opening.dataset.phase", """    phase = next;
    const titles = {sealed:'パックを開封', extracting:'カードを取り出す', back:'次のカード', face:'引いたカード'};
    $('open-title').textContent = titles[next];
    opening.dataset.phase""")
s=s.replace("      stage('face',cursor+1===pack.length?'結果を見る':'次の1枚へ', face.dataset.grade+'　'+face.querySelector('h3').textContent);","""      stage('face', cursor+1===pack.length ? '結果を見る' : '次の1枚へ',
        face.dataset.grade + '　' + face.querySelector('h3').textContent);
      if (rank >= 2) $('open-title').textContent = grades[rank][1] + 'のカード';""")
p.write_text(s,encoding='utf8')
