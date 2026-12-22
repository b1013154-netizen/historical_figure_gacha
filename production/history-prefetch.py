from pathlib import Path
p=Path('C:/AIMovie/HomePage/public/history-gacha.js');s=p.read_text(encoding='utf8')
s=s.replace("  function showBack() {\n    opening.removeAttribute", """  function showBack() {
    // Load the next portrait while the back is on screen, especially on mobile.
    const image = pack[cursor].querySelector('img');
    image.loading = 'eager';
    image.decode().catch(() => {});
    opening.removeAttribute""")
p.write_text(s,encoding='utf8')
p=Path('C:/AIMovie/HomePage/public/history-gacha.css');s=p.read_text(encoding='utf8');p.write_text(s.rstrip()+'\n',encoding='utf8')
