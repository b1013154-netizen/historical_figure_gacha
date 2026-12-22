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
tune('engine',[
 ['織機|開発|','織機|技術開発|'],
 ['t!==match && t[0].test','t!==match && t[1]!==\'統治\' && t[0].test'],
 ['return {...p,motif,skill,gift,cost,advice,action,island,place,second:second[1],signature:hash(p.name+motif)};',`const signature=hash(p.name+motif);
    const alternate=second!==match && !custom;
    const side=alternate && signature%3===0 ? second[3] : cost;
    return {...p,motif,skill,gift,cost:side,advice:alternate && signature%4===1 ? second[4] : advice,
      action,island:alternate && signature%5===2 ? second[6] : island,place,second:second[1],signature};`]
]);
tune('play',[
 ['商才 建築 発明','商才 美術 発明'],
 ['const conflict=bonds',`const conflict=bonds`],
 ['const crisis=pick',`const specialist=team.map((p,i)=>({p,i,value:fit(p,needs[i])})).sort((x,y)=>y.value-x.value)[0];
      const crisis=pick`],
 ["event('決算',conflict?conflict.scene:line);",`event('人事',specialist.value?result.roles[specialist.i]+'の'+specialist.p.name+'が適任。'+specialist.p.action+'。':'適任者不足。'+team[6].name+'が「'+team[6].motif+'」研修を全員に課した。');
      event('決算',conflict?'「'+conflict.title+'」で取締役会が分裂。臨時の代表を選出。':line);`],
 ["for(const p of order){",`for(const p of order){
        const role=team.indexOf(p);
        const match=fit(p,['采配 統治','観察 医療','発明 体力','対話 外交','探検 美術'][role]);
        if(role===1)food+=match;
        if(role===2)camp+=match;
        if(role===3||role===0)trust+=match;
        if(role===4)signal+=match;
        if(option===2){food+=roll(13)-5;signal+=roll(6)}`],
 ["event(days+'日目',hazard", "event(days+'日目・'+result.roles[role],hazard"],
 ["const topic=pick(['最後のプリン'", "const topic=pick(['最後のプリン'"],
 ["result.ending=special?.scene||",`const deal=pick([a,b]);
      result.ending=special?.scene||`],
 ["'二人とも話し合いに夢中で、'+topic+'のことを忘れた。','第三者が入室。議論は最初からやり直しになった。','両者の妥協案は「'+topic+'を明日の自分に託す」。'",`deal.name+'が「'+deal.motif+'」を語り始め、二人とも'+topic+'を忘れた。',deal.name+'の弱点が発覚。'+deal.cost+'。交渉は翌朝へ。','妥協案は「'+topic+'を'+deal.place+'に寄贈する」。',deal.name+'の提案で「'+topic+'」が新しい祝日の名前になった。'`],
 ["const v=hash(p.motif+topic+seed)%3;",`const preference=['外交','対話','宮廷','教育','采配'].includes(p.skill)?2:['改革','数理','思索','医療','観察'].includes(p.skill)?1:0;
        const linked=bonds.find(s=>s.ids.includes(p.id));
        const v=linked?(hash(linked.key+topic)+(linked.bonus<0?linked.ids.indexOf(p.id):0))%3:hash(p.motif+topic+seed)%5<3?preference:hash(p.motif+topic+seed)%3;`],
 ['const scores=teams.map', 'const aces=[];const scores=teams.map'],
 ["event(result.roles[i]+'の切り札'", "aces.push(ace);event(result.roles[i]+'の切り札'"],
 ["result.bonds=teams.flatMap",`const star=aces[Number(scores[1]>scores[0])];
      result.ending+=pick([star.name+'の「'+star.motif+'」が大会の新記録に。','表彰式で'+star.name+'が一言。「'+star.advice+'」',star.name+'の活躍により、次回の会場は'+star.place+'に決定。','大会後、両組が'+star.name+'の引き抜きを宣言。']);
      result.bonds=teams.flatMap`],
 ["'宿敵と入れ替わって最初の朝に逆戻り。','実家からの仕送り一つで世界が救われた。','最後の扉の向こうは、担任が開いた追試会場だった。'",`'宿敵の'+team[8].name+'と入れ替わって最初の朝に逆戻り。','実家から届いた「'+a.motif+'」で世界が救われた。','最後の扉の向こうは、'+e.name+'が開いた「'+e.motif+'」の追試会場だった。',final.name+'の弱点は「'+final.cost+'」こと。そこに気づいた親友だけが先に帰還した。'`],
 ["result.ending=choice===1?'契約成立。'+a.place+'の鍵が届いた。':choice===2?'継承を辞退。副作用だけが夢に出てきた。':'この副作用ごと、あなたなら引き受ける？';",`const occasion=[
        ['文化祭の朝','抜き打ちテスト中','卒業式で'],['月曜の朝礼で','納期の直前に','新人研修で'],['待ち合わせ中','告白の直前に','初めての旅行で'],
        ['初出展の日に','練習の帰りに','発表会の舞台で'],['昼寝の途中で','大掃除の最中に','行きつけの店で'],['乗換駅で','迷子になった夜に','帰国前の空港で']
      ][option];
      const aftermath=pick(occasion)+pick(['「'+a.motif+'」が暴走。'+a.cost+'。',a.name+'から弟子入りを申し込まれた。',a.place+'への扉が開いた。','能力を使いすぎ、翌朝まで'+a.name+'と立場が逆転。','周囲も能力に目覚めた。翌日から全員が「'+a.motif+'」の使い手に。']);
      result.ending=choice===1?'契約成立。'+aftermath:choice===2?pick(['継承を辞退。'+a.name+'が次の候補を探しに'+a.place+'へ向かった。','辞退したのに「'+a.motif+'」の体験版が毎週届く。','継承を断った翌日、隣の席の人が'+a.name+'の能力を使っていた。']):a.name+'からの最終確認。「'+a.advice+'」この副作用ごと引き受ける？';`],
 ["+pick(team).name+'談「'+pick(team).advice", "+e.name+'談「'+e.advice"]
]);
