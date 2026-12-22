// Illustrated dioramas. All movement belongs to the scenery and props.
const colors=[
 ['#142445','#ca6b52','#fdd189'],['#234768','#50bebb','#fff0a6'],
 ['#202048','#784d73','#ffd792'],['#171832','#773440','#fbd18f'],
 ['#112a42','#487e74','#ffe193'],['#271c4a','#d47f63','#ffedb7'],
 ['#071431','#385b81','#ffdb86'],['#161634','#845695','#fed791'],
 ['#081927','#136369','#a5fce7'],['#482440','#c17863','#fce0ab']
];
const titles=['決算速報','漂流日誌','人生の羅針盤','密室のふたり','開票中継','時空観測所','決勝戦','異世界の扉','継承の儀','撮影スタジオ'];
const tau=2*Math.PI;
export function drawScene(g,r,m,t){
  const [night,dusk,gold]=colors[m],ink='#0e1b2d',ivory='#fff4d9',teal='#75e6cd',red='#ff8665';
  let seed=r.focus.signature;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const ease=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3);
  const k=ease(t/3.5);
  const rect=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const line=(x,y,u,v,c,w=2)=>{g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.lineWidth=w;g.strokeStyle=c;g.stroke()};
  const shape=(c,...a)=>{g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.closePath();g.fillStyle=c;g.fill()};
  const oval=(x,y,w,h,c)=>{g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fillStyle=c;g.fill()};
  const disk=(x,y,w,c)=>oval(x,y,w,w,c);
  const ring=(x,y,w,c,l=2)=>{g.beginPath();g.arc(x,y,w,0,tau);g.strokeStyle=c;g.lineWidth=l;g.stroke()};
  const txt=(s,x,y,h,c=ivory,w=600)=>{g.font='bold '+h+'px "Yu Mincho",serif';g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y,w)};
  function glow(x,y,w,c){
    const gr=g.createRadialGradient(x,y,0,x,y,w);gr.addColorStop(0,c+'aa');gr.addColorStop(1,c+'00');disk(x,y,w,gr);
  }
  function wash(y,h,c,d){const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,c);gr.addColorStop(1,d);rect(0,y,960,h,gr)}
  function city(y,x0,x1,c,lights=true){
    for(let x=x0;x<x1;){
      const w=24+rand()*46,h=42+rand()*131;
      rect(x,y-h,w,h,c);rect(x+w*.2,y-h-9,w*.5,9,c);line(x+w*.3,y-h,x+w*.3,y-h-23,c);
      if(lights)for(let u=x+6;u<x+w-5;u+=11)for(let v=y-h+8;v<y;v+=16)if(rand()<.54)rect(u,v,5,7,rand()<.4?gold:ivory+'66');
      x+=w+4;
    }
  }
  function clock(x,y,w,angle){
    ring(x,y,w,gold,3);ring(x,y,w-8,gold+'aa');
    for(let i=0;i<60;i++){
      const a=i*tau/60,dx=Math.cos(a),dy=Math.sin(a),l=i%5?5:16;
      line(x+(w-10)*dx,y+(w-10)*dy,x+(w-l-10)*dx,y+(w-l-10)*dy,gold,i%5?1:4);
    }
    for(const [a,f] of [[angle,.76],[angle/12,.46]])line(x,y,x+w*f*Math.sin(a),y-w*f*Math.cos(a),ivory,5);
    disk(x,y,9,gold);
  }
  g.save();g.beginPath();g.rect(0,0,960,420);g.clip();wash(0,420,night,dusk);
  for(let i=0;i<124;i++){
    const x=rand()*960,y=rand()*300;
    disk(x,y,rand()*1.6+.3,ivory+'99');
    if(i%12===0){const w=4+3*Math.sin(t*2+i);line(x-w,y,x+w,y,gold,1);line(x,y-w,x,y+w,gold,1)}
  }
  if(m===0){
    glow(744,174,226,gold);disk(744,174,79,gold);
    city(350,0,960,night+'88',false);city(398,0,960,ink);
    for(let j=0;j<5;j++)line(60,88+j*60,900,88+j*60,ivory+'33');
    const points=Array.from({length:9},(_,i)=>[77+i*100,295-((r.score-40)*3.2+56)*i/8+rand()*69-45]);
    g.save();g.beginPath();g.rect(0,0,90+810*k,420);g.clip();
    for(let i=1;i<9;i++){line(...points[i-1],...points[i],ink,12);line(...points[i-1],...points[i],teal,6)}
    for(const [x,y] of points){disk(x,y,10,ink);disk(x,y,6,gold)}g.restore();
    rect(47,56,360,95,ink+'ed');txt(r.setting+' ／ 年商',227,92,25,gold);txt(r.stats[0][1],227,134,41);
  }else if(m===1){
    disk(746,139,55,gold);glow(746,139,145,gold);
    for(let i=0;i<6;i++){const x=546+rand()*414,y=36+rand()*120;shape(ink,x-12,y-4,x,y,x+11,y-5,x,y+4)}
    wash(210,210,'#45b7bb','#123558');
    for(let i=0;i<134;i++){const x=rand()*960,y=215+rand()*193;rect(x+14*Math.sin(t*3+i),y,rand()*57+4,2,Math.abs(x-730)<64?gold+'aa':teal+'66')}
    oval(326,307,268,43,'#173942');oval(316,293,250,46,'#d39151');oval(318,284,225,34,'#f4d58d');
    for(const [x,y,s] of [[213,280,1],[144,285,.64],[458,276,.6]]){
      g.save();g.translate(x,y);g.scale(s,s);shape('#653e33',-10,0,7,0,-17,-79,-7,-155,-19,-156,-32,-81);
      g.translate(-11,-149);g.rotate(Math.sin(t*2)*.035);
      for(let i=0;i<8;i++){g.save();g.rotate(i*.68-3.1);shape(i%2?'#105453':'#177560',0,0,39,-20,72,-15,103,22,61,3,58,12,25,-4);g.restore()}g.restore()
    }
    const h=r.camp>55?64:32;rect(274,280-h,92,h,'#ab5936');rect(306,284-h*.7,24,h*.65,ink);
    shape('#643e35',256,282-h,319,234-h,385,282-h);shape(gold,256,277-h,319,234-h,369,277-h);
    const x=860-240*k,y=244+5*Math.sin(t*3);shape(ink,x-62,y,x+65,y,x+42,y+23,x-34,y+23);rect(x-22,y-28,50,28,ivory);rect(x-6,y-49,13,22,red);
    for(let j=0;j<Math.min(5,Math.ceil(r.signal/25));j++){const u=(t*.45+j*.18)%1;disk(405+u*35,268-168*u,5+u*15,ivory+'99')}
    txt(r.stats[2][1]+' ／ 救難 '+r.stats[3][1],714,357,32,ivory,400);
  }else if(m===2||m===5||m===8){
    if(m===5){city(420,0,960,ink);glow(480,210,220,gold)}
    const x=480,y=211;disk(x,y,171,night+'ed');ring(x,y,175,gold);ring(x,y,184,gold+'66',1);
    if(m===5){
      clock(x,y,152,19*k);txt(Math.round(k*500)+'年後',480,316,32);
      txt(r.setting,174,159,32,gold,260);txt(r.stats[0].join(' '),786,161,31,ivory,278);
    }else if(m===2){
      clock(x,y,128,8*k);
      r.roles.forEach((role,i)=>{
        const ang=tau*i/6,dx=Math.cos(ang),dy=Math.sin(ang),u=x+316*dx,v=y+151*dy;
        line(x+dx*130,y+dy*130,u,v,gold+'aa');rect(u-90,v-31,180,62,r.focus===r.team[i]?gold:ink);
        txt(role,u,v+10,30,r.focus===r.team[i]?ink:ivory,175);
      });
    }else{
      glow(x,y,200,teal);g.save();g.translate(x,y);g.rotate(k*2.5);
      for(let i=0;i<12;i++){g.rotate(tau/12);line(0,-166,144,83,gold+'aa');disk(0,-165,5,gold)}
      g.restore();ring(x,y,113,teal);
      const b=7*Math.sin(t*2);
      shape('#29b6ac',480,109+b,550,183+b,480,308+b,410,183+b);
      shape('#c8fff1',480,109+b,506,185+b,410,183+b);shape('#168582',480,308+b,506,185+b,550,183+b);shape('#f7edaa',480,109+b,550,183+b,506,185+b);
      txt(r.choice===1?'契約成立':r.choice===2?'継承辞退':'封印解除',165,209,40,gold);txt(r.stats[0].join(' '),794,209,32,ivory,280)
    }
  }else if(m===3){
    for(let i=0;i<10;i++)rect(i*100,0,4,320,ink+'40');
    rect(0,294,960,126,ink);
    for(let i=-10;i<=10;i++)line(480+i*85,294,480+i*165,420,gold+'33');
    for(const x of [202,758]){
      rect(x-98,48,196,225,gold);rect(x-94,52,188,216,night);disk(x,148,68,'#b27557');
      // Decorative medallions behind still portraits
      ring(x,148,76,gold);txt(x===202?'先客':'同室者',x,254,25);
    }
    const x=480+13*Math.sin(t*3)*(1-k);
    line(480,0,x,89,gold,4);shape(gold,x-26,82,x+26,82,x+65,125,x-65,125);
    shape('#ffd37839',x-60,125,x+60,125,756,340,202,340);glow(x,127,143,gold);
    rect(426,335,108,85,'#97553e');oval(480,323,238,39,'#763432');oval(480,315,238,37,'#ecb670');
    for(const u of [362,598]){oval(u,318,38,9,ivory);ring(u+23,301,10,ivory,4);rect(u-21,290,42,26,ivory);oval(u,291,21,5,'#6a3729')}
    txt('相性 '+Math.round(k*r.score)+'%',480,235,38);
  }else if(m===4){
    for(let i=0;i<8;i++){
      const x=20+i*127;rect(x,48,37,302,ink+'aa');rect(x,48,5,302,gold+'99');rect(x-8,49,53,14,gold);rect(x-8,340,53,14,gold);
    }
    shape(ink,0,68,480,-25,960,68);rect(0,65,960,7,gold);rect(0,352,960,68,ink);
    r.stats.forEach(([label,v],i)=>{
      const x=233+i*247,n=parseInt(v),c=[red,gold,teal][i];
      rect(x-87,312,174,44,c);rect(x-68,301,136,9,ink);
      for(let j=0;j<n;j++){
        const p=ease((t-i*.22-j*.36)/1.3),y=9+(283-j*36)*p;
        rect(x-63,y-23,126,29,c);line(x-44,y-9,x+42,y-9,ink);
      }
      txt(label+'　'+v,x,396,30)
    });
  }else if(m===6){
    for(const x of [106,854]){
      line(x,47,x,264,ink,10);rect(x-64,43,128,60,ink);
      for(let j=0;j<10;j++)disk(x-48+(j%5)*24,61+25*Math.floor(j/5),8,ivory);
      glow(x,78,140,ivory);shape(ivory+'20',x-60,92,x+60,92,740,390,210,390)
    }
    for(let i=0;i<640;i++)disk(rand()*960,224+rand()*103,2+rand()*3,[red,gold,teal,ivory][i%4]);
    rect(0,324,960,96,'#13524a');oval(480,385,150,32,ivory);oval(480,385,145,29,'#13524a');line(480,325,480,420,ivory);
    rect(228,57,504,224,gold);rect(233,62,494,214,ink);
    r.stats.forEach(([role,score],i)=>{const x=355+i*250;txt(role,x,126,36,i?teal:red);txt(Math.round(parseInt(score)*k),x,231,99)});
    txt('VS',480,199,32,gold);
  }else if(m===7){
    glow(648,144,172,gold);disk(648,144,87,gold);
    for(let j=0;j<3;j++)for(let i=0;i<12;i++){const x=i*100+rand()*50;shape([night+'66',night+'aa',ink][j],x-210,420,x,106+rand()*64+82*j,x+210,420)}
    for(const [x,y,w] of [[480,99,99],[369,160,60],[600,178,65],[424,203,78],[545,209,71]]){
      rect(x-w/2,y,w,352-y,night);rect(x-w/2,y,w*.26,352-y,ink);shape('#a84d62',x-w*.74,y,x,y-w*.86,x+w*.74,y);line(x-w*.74,y,x,y-w*.86,gold,3);
      for(let j=y+14;j<320;j+=33)for(const u of [-12,12])rect(x+u-3,j,7,16,gold);
      line(x,y-w*.86,x,y-w*.86-24,gold);shape(gold,x,y-w*.86-23,x+34,y-w*.86-15+4*Math.sin(t*4),x,y-w*.86-10)
    }
    shape(ink,0,410,351,308,611,304,960,420,0,420);
    const gate=r.score>69?gold:teal;disk(480,275,39,gate);rect(441,275,78,60,gate);shape(gate,441,330,519,330,667,420,270,420);glow(480,292,140*k+1,gate);
    for(let i=0;i<70;i++){const u=(rand()+t*.25)%1;disk(480+(rand()-.5)*(u*564+48),345-u*288,rand()*3,gold)}
  }else{
    for(let i=0;i<16;i++)line(480,196,480+700*Math.cos(i*tau/16),196+700*Math.sin(i*tau/16),gold+'24',25);
    rect(306,96,348,241,ink);rect(306,107,348,44,gold);rect(340,69,59,27,red);rect(478,44,134,60,ink);rect(490,53,109,42,ivory);
    for(let j=0;j<5;j++)disk(480,215,106-j*17,[ivory,ink,'#3f5263',night,'#090e24'][j]);
    ring(480,215,62,teal);disk(461,193,15,ivory+'99');
    for(const x of [41,700]){
      rect(x,56,219,299,ink);for(let j=0;j<11;j++)for(const a of [6,201])rect(x+a,67+j*26,12,12,gold);
      for(const y of [71,211])rect(x+25,y,169,128,'#8a5149')
    }
    txt(r.setting,480,389,32);glow(540,76,46+116*(1-k),ivory);
    rect(0,0,960,420,'rgba(255,255,255,'+Math.max(0,1-6*Math.abs(t-1.4))+')')
  }
  g.restore()
}
export function stage(host,r,mode){
  const m=mode.id,c=document.createElement('canvas'),g=c.getContext('2d');
  c.width=1440;c.height=630;g.scale(1.5,1.5);
  const bar=document.createElement('div'),btn=document.createElement('button');
  bar.className='row';bar.append(titles[m]+'　／　'+r.setting,btn);
  c.setAttribute('aria-label',titles[m]+'　'+r.stats.map(s=>s.join(' ')).join('、'));
  const frame=document.createElement('div');frame.className='diorama';frame.append(c);
  if(m===3||m===9){
    const slots=m===3?[[202,148],[758,148]]:[[150,135],[810,135],[150,275],[810,275]];
    slots.forEach(([x,y],i)=>{
      const img=new Image();img.src=r.team[i].picture;img.alt=r.team[i].name;
      img.className=m===3?'medallion':'still';img.style.left=x/9.6+'%';img.style.top=y/4.2+'%';frame.append(img)
    });
  }
  host.replaceChildren(bar,frame);
  let id;
  function stop(){cancelAnimationFrame(id);drawScene(g,r,m,5);btn.textContent='もう一度再生';btn.onclick=start}
  function start(){
    const begin=performance.now();btn.textContent='演出をスキップ';btn.onclick=stop;
    function tick(now){
      if(!host.isConnected||!host.getClientRects().length)return;
      const t=(now-begin)/1000;
      if(t>=5)return stop();
      drawScene(g,r,m,t);id=requestAnimationFrame(tick)
    }
    tick(begin)
  }
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)stop();else start()
}
