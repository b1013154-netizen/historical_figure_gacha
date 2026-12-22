const {chromium}=require('C:/Users/b1013/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const fs=require('fs'),path=require('path'),assert=require('assert/strict');
(async()=>{const root='C:/AIMovie/HomePage/public',people=JSON.parse(fs.readFileSync(root+'/history-people.json','utf8'));assert.equal(people.length,1000);assert.equal(new Set(people.map(p=>p.picture)).size,1000);
for(const p of people){assert(p.bio && p.article && p.picture.startsWith('/assets/'));assert(fs.existsSync(path.join(root,p.picture)),p.name)}
const b=await chromium.launch({channel:'msedge',headless:true});try{
const p=await b.newPage({viewport:{width:390,height:844}}),errors=[];p.on('pageerror',e=>errors.push(String(e)));
await p.route('https://test.local/**',r=>{let f=new URL(r.request().url()).pathname.slice(1)||'index.html';if(!path.extname(f))f+='.html';let full=path.join(root,f);return r.fulfill(fs.existsSync(full)?{path:full}:{status:404,body:''})});
p.setDefaultTimeout(4500);
await p.goto('https://test.local/history-gacha');await p.waitForSelector('#ten:enabled');
await p.evaluate(()=>localStorage.setItem('asobiba.historia.collection.v1',JSON.stringify({'織田信長':{N:1}})));await p.reload();
await p.evaluate(()=>Math.random=()=>.1425);await p.click('#single');await p.click('#skip');await p.waitForSelector('#bond[open]');
console.log(await p.innerText('#bond'));await p.click('#use');
for(let i of [3,1,2,4,5,6,7,8,9,0]){
if(i!==3)await p.click('#games');
await p.click('[data-mode="'+i+'"]');await p.click('#auto');await p.click('#run');
await p.waitForSelector('#poster canvas');if(i===8){await p.click('#yes');await p.waitForSelector('#poster canvas')}
console.log(i,await p.innerText('.paper h2'),await p.evaluate(()=>document.documentElement.scrollWidth));
assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
if(i===3)assert.match(await p.innerText('.paper'),/本能寺/);
if(i===9){const dl=p.waitForEvent('download');await p.click('#png');console.log((await dl).suggestedFilename())}
}
let link=new URL(await p.getAttribute('#story a','href')).searchParams.get('url');
await p.goto(link);await p.waitForSelector('#source:disabled');await p.click('#auto');await p.click('#run');await p.waitForSelector('#poster canvas');assert.match(await p.innerText('.paper'),/友達の結末/);
await p.click('#video');await p.waitForSelector('#file a',{timeout:22000});console.log(await p.innerText('#file'));assert(!errors.length,errors.join('\n'));
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1});
