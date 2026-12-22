const {chromium}=require('C:/Users/b1013/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const b=await chromium.launch({channel:'msedge',headless:true});try{
const p=await b.newPage({viewport:{width:390,height:844}}),errs=[];p.on('pageerror',e=>errs.push(String(e)));
await p.route('https://test.local/**',r=>{let f=new URL(r.request().url()).pathname.slice(1)||'index.html';if(!path.extname(f))f+='.html';const full=path.join('C:/AIMovie/HomePage/public',f); return r.fulfill(fs.existsSync(full)?{path:full}:{status:404,body:''})});
await p.goto('https://test.local');await p.locator('.portal-card[href="/history-gacha"]').click();await p.waitForSelector('#ten:enabled');
for(const [i,n] of [.1,.5,.8,.90,.96,.98,.994,.999].entries()){await p.evaluate(v=>Math.random=()=>v,n);await p.click('#single');assert.equal(await p.locator('#drawn article').getAttribute('data-grade'),['N','R','SR','SSR','UR','HR','PR','LR'][i])}
await p.selectOption('#pool','世界史');await p.click('#ten');assert.equal(await p.locator('#drawn article').count(),10);assert.match(await p.locator('#drawn p').first().innerText(),/世界史/);assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));await p.reload();await p.waitForSelector('#owned article');await p.selectOption('#rarity','LR');assert.equal(await p.locator('#owned article:not([data-grade="LR"])').count(),0);
await p.fill('#search','不存在abc');assert.match(await p.locator('#owned').innerText(),/ありません/);assert.deepEqual(errs,[]); console.log('PASS navigation, 8 grade boundaries, 10 draw, region pool, persisted album, filters, 390px layout');
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});


