const {chromium}=require('C:/Users/b1013/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const root='C:/AIMovie/HomePage/public',people=JSON.parse(fs.readFileSync(root+'/history-people.json','utf8'));assert.equal(people.length,1000);assert.equal(new Set(people.map(p=>p.picture)).size,1000);
for(const p of people){assert(p.bio && p.article && p.picture.startsWith('/assets/'));assert(fs.existsSync(path.join(root,p.picture)),p.name)}
const b=await chromium.launch({channel:'msedge',headless:true});try{
const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
await p.route('https://test.local/**',r=>{let f=new URL(r.request().url()).pathname.slice(1)||'index.html';if(!path.extname(f))f+='.html';let full=path.join(root,f);return r.fulfill(fs.existsSync(full)?{path:full}:{status:404,body:''})});
p.setDefaultTimeout(4000);await p.goto('https://test.local/history-gacha');await p.waitForSelector('#ten:enabled');
await p.evaluate(people=>localStorage.setItem('asobiba.historia.collection.v1',JSON.stringify(Object.fromEntries(people.map(p=>[p.name,{N:1}])))),people);await p.reload();await p.waitForSelector('#ten:enabled');
await p.click('#sets');console.log(await p.innerText('#studio h2'));
await p.click('#games');await p.click('[data-mode="4"]');await p.selectOption('#source','3');await p.selectOption('#theme','5');await p.fill('#question','<b>秘密の相談</b>');await p.click('#auto');await p.click('#run');await p.waitForSelector('#poster canvas');assert.equal(await p.locator('#copy').count(),0);assert(!decodeURIComponent(await p.getAttribute('#story a','href')).includes('秘密'));assert((await p.innerText('.paper h2')).includes('<b>'));
await p.click('#games');await p.click('[data-mode="6"]');await p.selectOption('#theme','1');
for(let i=0;i<10;i++)await p.locator('#players button').first().click();
await p.click('#run');await p.waitForSelector('#poster canvas');console.log(await p.innerText('.paper h3'));
await p.goto('https://test.local/history-gacha#challenge=bad');await p.waitForSelector('#studio p');console.log(await p.innerText('#studio p'));assert(!errors.length,errors.join('\n'));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
