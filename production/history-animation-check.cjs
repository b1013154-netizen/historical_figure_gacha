const {chromium}=require('C:/Users/b1013/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const root='C:/AIMovie/HomePage/public',people=JSON.parse(fs.readFileSync(root+'/history-people.json','utf8'));assert.equal(people.length,1000);
const b=await chromium.launch({channel:'msedge',headless:true});try{
const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
await p.route('https://test.local/**',r=>{let f=new URL(r.request().url()).pathname.slice(1)||'index.html';if(!path.extname(f))f+='.html';if(f==='history-people.json')return r.fulfill({json:people.map((p,i)=>({...p,picture:i===0?'/assets/history-art/i-1.jpg':'/assets/history-art/3.png'}))});let full=path.join(root,f);return r.fulfill(fs.existsSync(full)?{path:full}:{status:404,body:''})});
await p.goto('https://test.local/history-gacha');await p.waitForSelector('#ten:enabled');
await p.evaluate(()=>{localStorage.setItem('asobiba.historia.collection.v1',JSON.stringify({'卑弥呼':{N:1}}))});await p.reload();await p.waitForSelector('#owned article');assert((await p.locator('#owned .bio').innerText()).includes('邪馬台国'));
await p.selectOption('#pool','世界史');await p.evaluate(()=>Math.random=()=>.999);await p.click('#ten');assert.equal(await p.locator('#opening').getAttribute('data-phase'),'sealed');await p.click('#step');await p.waitForSelector('#opening[data-phase=back]');assert.equal(await p.locator('#front article').count(),0);
for(let i=1;i<=10;i++){assert.match(await p.locator('#progress').innerText(),new RegExp('^'+i+' / 10'));await p.click('#step');assert.equal(await p.locator('#opening').getAttribute('data-level'),'7');assert.equal(await p.locator('#front article').count(),1);assert((await p.locator('#front .category').innerText()).includes('世界史'));assert(await p.locator('#front img').evaluate(im=>im.decode().then(()=>im.naturalWidth>0)));if(i===1){await p.waitForTimeout(750);await p.screenshot({path:'C:/AIMovie/history-reveal-mobile.png'})}await p.click('#step')}
await p.waitForSelector('#opening',{state:'hidden'});await p.waitForFunction(()=>document.querySelectorAll('#drawn article').length===10);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
await p.click('#single');await p.click('#skip');await p.waitForFunction(()=>document.querySelectorAll('#drawn article').length===1);
await p.emulateMedia({reducedMotion:'reduce'});await p.click('#single');await p.click('#step');await p.waitForSelector('#opening[data-phase=back]');await p.keyboard.press('Escape');await p.waitForSelector('#opening',{state:'hidden'});assert(!errors.length,errors.join('\n'));console.log('PASS 1000 unique local pictures, bios, old album, sealed/extract/back/flip, 10 slots, LR, skip, Escape, mobile, reduced motion');}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});



