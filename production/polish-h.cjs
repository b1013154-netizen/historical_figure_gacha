const fs=require('fs');
function tune(file,changes){
 const path='public/history-'+file+'.js';
 let s=fs.readFileSync(path,'utf8');
 for(const [from,to] of changes){
 if(!s.includes(from))throw Error(from);
 s=s.replace(from,to);
 }
 fs.writeFileSync(path,s);
}
tune('studio',[
 ["let unlocked=", "let unlocked="],
 ["'<h2>偉人たちで遊ぶ</h2><p>'",`'<h2>偉人たちで遊ぶ</h2>'+(ids?'':'<div class="row"><button id="sample">お試し　信長と光秀を相部屋にする →</button><button id="daily">今日の10人で経営する</button></div>')+'<p>'`],
 ["$('modes').onclick=",`if(!ids){
      $('sample').onclick=()=>{setup(3,[140,143]);$('auto').click();$('run').click()};
      $('daily').onclick=()=>{setup(0);$('source').value='0';$('source').onchange();$('auto').click();$('run').click()};
    }
    $('modes').onclick=`],
 ["['完成セット']","['指定メンバー']"],
 ["const preview=play({mode:id,seed,option:+theme.value,ids:[...picks,...pool,...all].slice(0,mode.size)},people,sets);",`const preview=play({mode:id,seed,option:+theme.value,ids:[...new Set([...picks,...pool,...all])].slice(0,mode.size)},people,sets);`],
 ["'<button data-p=", "'<button data-p="],
 ["$('run').disabled=picks.length!==mode.size;",`$('run').disabled=picks.length!==mode.size;
      if(picks.length===mode.size)$('hint').textContent+='　配役決定！';
      $('players').hidden=picks.length===mode.size;`],
 ["if(!game.question)link.hash=",`const sharedPool=source==='3'?shuffled([...new Set([...picks,...shuffled(pool,dice(seed))])].slice(0,10),dice(seed)):pool;
    if(!game.question)link.hash=`],
 ["game.option,pool,picks","game.option,sharedPool,picks"],
 ["list.length>1000","list.length>10"],
 ["'リンクから同じ候補・お題で遊び、結末を比べられます。'", "source==='3'?'共有する候補は配役した人物を含む最大10人です。':'リンクから同じ候補・お題で遊び、結末を比べられます。'"],
 ["'#challenge='", "'#challenge='"],
 ["const badgesNow=", "const badgesNow="],
 ["story.innerHTML='<div class=\"paper\">", "story.innerHTML='<div class=\"paper\">"],
 ["r.bonds.map(s=>'<div class=\"scene\">'+info(s)+'</div>')", "r.bonds.map(s=>'<div class=\"scene\"><b>✦ セット発動</b><br>'+info(s)+'</div>')"],
 ["'対戦", "'対戦"].slice(0,0).length?[]:["対戦リンクをコピー","挑戦リンクをコピー"],
 ["movie(canvas,r,mode,file)","movie(r,mode,file)"]
]);
tune('media',[
 ['movie(canvas,r,m,box)','movie(r,m,box)'],
 ['wrap(ctx,quote,1014,25,38,940);','const length=Array.from(quote).length;\n  wrap(ctx,quote,1014,Math.max(25,Math.ceil(length/5)),38,940);'],
 ['wrap(ctx,r.title,164,24,48,960);','wrap(ctx,r.title,164,Math.max(24,Math.ceil(Array.from(r.title).length/2)),48,960);'],
 ['wrap(ctx,r.ending,760,17,36,610);',"const finale=m.id===8?r.lines[1][1]+r.ending:r.ending;\n          wrap(ctx,finale,760,Math.max(17,Math.ceil(Array.from(finale).length/8)),36,610);"],
 ['label(ctx,r.team[i].motif,835,44,600);','label(ctx,r.team[i].motif,835,44,600);']
]);
tune('play',[
 ['result.ending=special?.scene||','result.ending=(special?pick([special.scene,deal.name+\'が「\'+topic+\'」を議題に臨時総会を宣言。\'+special.scene,\'退室直前に「\'+special.title+\'」が発動。\'+deal.name+\'は\'+deal.place+\'へ会場変更を提案した。\']):null)||'],
 ['const [court,problem,country]', 'const [court,problem,country]']
]);
