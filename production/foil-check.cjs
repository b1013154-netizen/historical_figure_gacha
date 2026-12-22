const fs=require('fs'),path=require('path'),assert=require('assert/strict');
const {chromium}=require('C:/Users/b1013/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{
 const root='C:/AIMovie/HomePage/public',b=await chromium.launch({channel:'msedge',headless:true});
 try{
 const p=await b.newPage({reducedMotion:'reduce'});p.on('pageerror',console.error);
 await p.route('https://test.local/**',r=>{let f=new URL(r.request().url()).pathname.slice(1);if(!path.extname(f))f+='.html';return r.fulfill({path:path.join(root,f)})});
 await p.goto('https://test.local/history-gacha');await p.waitForSelector('#ten:enabled');
 const before=process.argv.includes('before');
 for(const [width,height] of before?[[390,844]]:[[390,844],[320,568],[360,740],[1366,768],[844,390]]){
 await p.setViewportSize({width,height});
 await p.evaluate(()=>{const sequence=[.999,.999,0,0,.742,.994,.82,.982,.3,.96,.44,.91,.666,.81,.62,.5,.84,.999,.558,.996];let n=0;Math.random=()=>sequence[n++%20]});
 await p.click('#ten');
 const measure=()=>p.evaluate(()=>['#step','.turntable','#opening'].map(sel=>{const r=document.querySelector(sel).getBoundingClientRect();return [r.x,r.y,r.width,r.height].map(Math.round)}));
 const initial=await measure();
 await p.click('#step');await p.waitForSelector('[data-phase=back]');const back=await measure();
 for(let i=0;i<10;i++){
 await p.click('#step');const face=await measure();
 if(!i)console.log(width,JSON.stringify({initial,back,face}));
 if(before)break;
 assert.deepEqual(initial,face);assert.deepEqual(back,face);
 assert(await p.evaluate(()=>{const a=document.querySelector('#front .card').getBoundingClientRect(),b=document.querySelector('.back').getBoundingClientRect();return Math.abs(a.height-b.height)<1&&Math.abs(a.width-b.width)<1&&document.querySelector('#step').getBoundingClientRect().bottom<=innerHeight}));
 if(!i)await p.screenshot({path:'C:/AIMovie/foil-'+width+'.jpg'});
 await p.click('#step');
 }
 if(before)break;
 await p.waitForSelector('#opening',{state:'hidden'});
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
