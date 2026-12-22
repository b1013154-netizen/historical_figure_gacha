from pathlib import Path
p=Path('public/history-gacha.js')
s=p.read_text(encoding='utf8').replace("['SR','紋章ホロ'","['SR','銀霞ホロ'")
s=s.replace('    el.append(sources);', '''    const copy = document.createElement('div');
    copy.className = 'card-copy';
    copy.append(el.querySelector('h3'), el.querySelector('.category'), el.querySelector('.bio'), el.querySelector('.cardfoot'), sources);
    el.append(copy);''')
a=s.index("    if (grade !== 'N'");z=s.index('    return el;',a)
s=s[:a]+'''    if (grade !== 'N') {
      const sheen = document.createElement('div');
      sheen.className = 'foil';
      sheen.ariaHidden = 'true';
      el.querySelector('.portrait').append(sheen);
      function reflect(e) {
        if (reduced.matches) return;
        const box = el.getBoundingClientRect();
        const x = (e.clientX - box.left) / box.width;
        const y = (e.clientY - box.top) / box.height;
        el.style.setProperty('--lx', (x * 100) + '%');
        el.style.setProperty('--ly', (y * 100) + '%');
        el.style.setProperty('--angle', (110 + 24*x - 16*y) + 'deg');
      }
      el.addEventListener('pointermove', reflect);
      el.addEventListener('pointerdown', reflect);
      el.addEventListener('pointerleave', () => {
        for (const key of ['--lx','--ly','--angle']) el.style.removeProperty(key);
      });
    }
'''+s[z:]
s=s.replace("  const opening = $('opening');", """  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const opening = $('opening');
  const gradeIndex = card => grades.findIndex(([code]) => code === card.dataset.grade);

  // A fixed microstructure catches different bands of the travelling reflection.
  function makeFoilGrain() {
    const tile = document.createElement('canvas');
    tile.width = tile.height = 256;
    const ctx = tile.getContext('2d');
    if (!ctx) return;
    const pixels = ctx.createImageData(256, 256);
    let seed = 711;
    for (let i = 0; i < pixels.data.length; i += 4) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const v = seed >>> 24;
      const intensity = v > 246 ? 255 : v * .53;
      pixels.data.set([intensity, intensity, intensity, 255], i);
    }
    ctx.putImageData(pixels, 0, 0);
    document.documentElement.style.setProperty('--grain', 'url(' + tile.toDataURL() + ')');
  }
  makeFoilGrain();

  function illuminate(rank) {
    const sparks = $('sparks');
    sparks.replaceChildren();
    if (rank < 2 || reduced.matches) return;
    const fragment = document.createDocumentFragment();
    const count = rank * 7;
    for (let i = 0; i < count; i++) {
      const mote = document.createElement('i');
      const side = i % 2 ? 1 : -1;
      const size = i % 9 === 0 ? 3 : 1 + i % 3 * .45;
      mote.style.left = (side === 1 ? 100 : 0) + '%';
      mote.style.top = (5 + (i * 47) % 89) + '%';
      mote.style.setProperty('--length', size + 'px');
      mote.style.setProperty('--dx', (side * (9 + (i * 17) % 72)) + 'px');
      mote.style.setProperty('--dy', (-12 - (i * 29) % 95) + 'px');
      mote.style.setProperty('--lag', (255 + (i * 59) % 400) + 'ms');
      fragment.append(mote);
    }
    sparks.append(fragment);
  }""")
s=s.replace('    pack = cards;', """    pack = cards;
    const highest = Math.max(...cards.map(gradeIndex));
    opening.dataset.aura = highest >= 5 ? 'prism' : highest >= 3 ? 'gold' : 'plain';
    $('sparks').replaceChildren();""")
s=s.replace("    $('step').focus();","    $('step').focus({preventScroll:true});")
s=s.replace("      const rank = grades.findIndex(([g])=>g===face.dataset.grade);","      const rank = gradeIndex(face);")
a=s.index("      const sparks = $('sparks');",s.index("function advance()"));z=s.index("      stage('face'",a)
s=s[:a]+"""      const copy = face.querySelector('.card-copy');
      copy.tabIndex = 0;
      copy.setAttribute('aria-label', '人物紹介と出典');
      illuminate(rank);
"""+s[z:]
s=s.replace("    $('drawn').replaceChildren(...pack);","""    for (const face of pack) {
      const copy = face.querySelector('.card-copy');
      copy.removeAttribute('tabindex');
      copy.removeAttribute('aria-label');
    }
    $('drawn').replaceChildren(...pack);""")
p.write_text(s,encoding='utf8')
p=Path('public/history-gacha.html')
s=p.read_text(encoding='utf8').replace('portraits-1','foil-2').replace('<div id="sparks" aria-hidden="true"></div><div class="turntable">','<div class="turntable"><div id="sparks" aria-hidden="true"></div>')
p.write_text(s,encoding='utf8')
p=Path('public/history-gacha.css')
s=p.read_text(encoding='utf8')
def remove(start,end):
 global s
 a=s.index(start);s=s[:a]+s[s.index(end,a):]
remove('.seal canvas{','.card h3{')
remove('.card::after,.seal::after','.cardfoot{position:relative')
remove('.rays {','@keyframes tearOff')
remove('@keyframes shine','@media(max-width:580px)')
remove('#sparks {','.covercard figcaption span')
remove('.chamber .card {','#opening[data-phase=sealed]')
s=s.replace('  min-height:330px;','  min-height:0;').replace('  min-height:295px;','  min-height:0;').replace('  width:min(76%,265px);','  width:min(92%,300px);')
p.write_text(s,encoding='utf8')
