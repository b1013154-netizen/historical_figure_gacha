from pathlib import Path
p=Path('C:/AIMovie/HomePage/public/history-gacha.html');s=p.read_text(encoding='utf8')
s=s.replace('<img src="/assets/history-wave.jpg" alt="葛飾北斎の浮世絵『神奈川沖浪裏』"><figcaption><small>日本史 ／ 芸術と芸能</small><strong>葛飾北斎</strong><em>PR</em></figcaption>', '<img src="/assets/history-art/i-1.jpg" alt="銅鏡を手にする卑弥呼の想像画"><figcaption><small>日本史 ／ 想像画</small><strong>卑弥呼</strong><em>PR</em><span>魏に使者を送った邪馬台国の女王。</span></figcaption>')
s=s.replace('表紙は葛飾北斎','パックにあしらった版画は葛飾北斎');p.write_text(s,encoding='utf8')
