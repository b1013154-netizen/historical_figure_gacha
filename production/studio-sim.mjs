import {profiles,dice,shuffled} from './HomePage/public/history-engine.js';
import {play,modes} from './HomePage/public/history-play.js';
import {createSets} from './HomePage/public/history-sets.js';
import fs from 'fs';
let p=profiles(JSON.parse(fs.readFileSync('public/history-people.json')).map((p,i)=>({...p,id:i+1}))),sets=createSets(p);
console.log(Object.fromEntries([...new Set(p.map(a=>a.skill))].map(s=>[s,p.filter(a=>a.skill===s).length])));
for(const m of modes){
let ends=new Set(),stories=new Set(),scores=[];
for(let i=0;i<1000;i++){
let seed=(i*16377933)>>>0,ids=shuffled(p,dice(seed)).slice(0,m.size).map(a=>a.id);
const g={mode:m.id,seed,option:i%m.options.length,ids,choice:i%3};let r=play(g,p,sets);
if(/undefined|NaN/.test(JSON.stringify(r))||r.roles.length!==m.size||JSON.stringify(play(g,p,sets))!==JSON.stringify(r))throw Error(m.name);
ends.add(r.ending);stories.add(JSON.stringify(r.lines));scores.push(r.score)}
console.log(m.name,ends.size,stories.size,scores.filter(s=>s===100).length)
}
