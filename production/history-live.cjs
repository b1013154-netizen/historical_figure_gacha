const {chromium}=require('C:/Users/b1013/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
(async()=>{
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
await Promise.all(['homepage.b1013154.workers.dev','asobiba-lab-bsa.pages.dev'].map(async domain=>{
const p=await browser.newPage({viewport:{width:390,height:844}});
p.on('pageerror',e=>console.log('error',domain,e.message));
p.setDefaultTimeout(8000);
try{
await p.goto('https://'+domain+'/history-gacha?verify='+Date.now(),{waitUntil:'domcontentloaded'});
console.log(domain,await p.title(),await p.locator('#games').count());
if(!await p.locator('#games').count())return;
await p.waitForSelector('#ten:enabled');await p.click('#games');
await p.click('#sample');await p.waitForSelector('#poster canvas');
console.log(domain,await p.innerText('.paper h2'));
await p.click('#sets');console.log(domain,await p.innerText('#studio h2'));
await p.click('#games');await p.click('#daily');await p.waitForSelector('#poster canvas');
console.log(domain,await p.innerText('.paper h2'));
}catch(e){console.log(domain,e.message)}
}));
}finally{await browser.close()}})()

