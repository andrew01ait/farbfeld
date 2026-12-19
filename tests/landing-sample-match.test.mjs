import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {sampleMatch} from '../scripts/sample-match.mjs';
import {replayController} from '../lib/sample-replay.js';

test('render data is six deterministic moves accepted by the Classic rules engine',()=>{
  const data=JSON.parse(readFileSync(new URL('../lib/sample-match.json',import.meta.url)));
  assert.deepEqual(data,sampleMatch());
  assert.deepEqual(data.moves.map(({pid,round})=>[pid,round]),[[0,1],[1,1],[1,2],[0,2],[0,3],[1,3]]);
  assert.notDeepEqual(data.moves[0].cells,data.moves[1].cells);
});
function mock(reduced=false) {
  let callback=null;
  const states=[];
  const replay=replayController({length:6,render:s=>states.push(s),schedule:fn=>{callback=fn;return 0;},clear:()=>{callback=null;},reduced});
  return {replay,states,pending:()=>Boolean(callback),tick:()=>{const fn=callback;callback=null;fn?.();}};
}
test('autoplay runs once in view, pauses away or hidden, and supports replay',()=>{
  const m=mock();
  assert.equal(m.pending(),false);m.replay.visibility(true);
  assert.equal(m.states.at(-1).index,0);m.tick();
  assert.equal(m.states.at(-1).index,1);m.replay.visibility(false);
  assert.equal(m.pending(),false);m.replay.visibility(true);m.replay.pageVisible(false);
  assert.equal(m.pending(),false);m.replay.pageVisible(true);
  m.replay.toggle();assert.equal(m.pending(),false);m.replay.toggle();
  for(let i=1;i<6;i++)m.tick();
  assert.deepEqual(m.states.at(-1),{index:6,active:false,animate:false});
  assert.equal(m.pending(),false);m.replay.visibility(false);m.replay.visibility(true);
  assert.equal(m.pending(),false);m.replay.toggle();assert.equal(m.states.at(-1).index,0);
});
test('reduced motion is static on entry; manual playback uses no animated effect',()=>{
  const m=mock(true);m.replay.visibility(true);assert.deepEqual(m.states,[]);
  m.replay.toggle();m.tick();assert.deepEqual(m.states.at(-1),{index:1,active:true,animate:false});
  m.replay.reduce(false);m.tick();m.replay.reduce(true);
  assert.deepEqual(m.states.at(-1),{index:6,active:false,animate:false});
});
