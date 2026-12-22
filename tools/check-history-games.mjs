// Run with Node 22.13+ from the repository root.
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {profiles,dice,shuffled} from '../public/history-engine.js';
import {createSets,activeSets} from '../public/history-sets.js';
import {play,modes} from '../public/history-play.js';

const people=profiles(JSON.parse(readFileSync('public/history-people.json','utf8')).map((p,i)=>({...p,id:i+1})));
const sets=createSets(people);
assert.equal(new Set(people.map(p=>p.motif)).size,1000);
assert.equal(activeSets(sets,people).length,sets.length);
assert.equal(activeSets(sets,[people[139],people[139]]).length,0);
assert.equal(activeSets(sets,[people[139],people[142]])[0].title,'本能寺、再び');
for(const mode of modes){
  const endings=new Set();
  for(let i=0;i<1000;i++){
    const seed=(i*16377933)>>>0;
    const ids=shuffled(people,dice(seed)).slice(0,mode.size).map(p=>p.id);
    const game={mode:mode.id,seed,option:i%mode.options.length,ids,choice:i%3};
    const r=play(game,people,sets);
    assert.deepEqual(play(game,people,sets),r);
    assert.equal(r.roles.length,mode.size);
    assert.ok(r.score>=0&&r.score<=100);
    assert.doesNotMatch(JSON.stringify(r),/undefined|NaN/);
    endings.add(r.ending);
  }
  console.log(mode.name,endings.size,'distinct closing texts / 1000');
  assert.ok(endings.size>600);
}

// Check actual characterization independently of names, titles and numerical endings.
assert.equal(new Set(people.map(p=>p.voice)).size,1000);
for (const p of people) assert.ok(p.voice&&p.trait&&p.business&&p.island&&p.fantasy,p.name);
const trial=(mode,ids,seed=23)=>play({mode,seed,ids,option:0,choice:0},people,sets);
const beaches=trial(1,[840,844,828,278,835]).lines.map(([,s])=>s.split('　').at(-1).split('。 ')[0]);
assert.equal(new Set(beaches).size,5);
assert.match(beaches.join(''),/時計/);
assert.match(beaches.join(''),/岩礁/);
assert.notEqual(trial(3,[140,143],1).ending,trial(3,[140,143],2).ending);
assert.notEqual(trial(8,[140]).lines[0][1].split('。')[0],trial(8,[141]).lines[0][1].split('。')[0]);
assert.match(trial(1,[257,140,141,142,143]).lines.flat().join(''),/歩測/);
