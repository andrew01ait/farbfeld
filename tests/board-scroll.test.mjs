import test from 'node:test';
import assert from 'node:assert/strict';
import {BoardView} from '../public/game/board-view.js';

function setup(t){
 const events={},css=new Map(),viewport={height:900,offsetTop:0,addEventListener(key,fn){events['visual-'+key]=fn;}};
 const win={innerWidth:1440,visualViewport:viewport,touch:false,addEventListener(key,fn){events[key]=fn;},
  matchMedia(query){return {matches:query.includes('orientation')?this.innerWidth>viewport.height:this.touch&&viewport.height<=650};}};
 const props={window:win,document:{documentElement:{},getElementById(){},querySelector(){}},
  getComputedStyle:()=>({columnGap:'4px',rowGap:'4px',getPropertyValue:key=>key==='--board-row-label-width'?'20px':'0px'}),
  cancelAnimationFrame(){},requestAnimationFrame:fn=>{fn();return 1;}};
 for(const [key,value] of Object.entries(props)){
  const old=Object.getOwnPropertyDescriptor(globalThis,key);
  Object.defineProperty(globalThis,key,{value,configurable:true});
  t.after(()=>{if(old)Object.defineProperty(globalThis,key,old);else delete globalThis[key];});
 }
 const view=new BoardView();
 view.scroll={isConnected:true,clientWidth:748,scrollLeft:0,top:580,closest(){return null;},getBoundingClientRect(){return {top:this.top};}};
 view.board={offsetWidth:748,classList:{contains:()=>true,toggle(){}},style:{setProperty:(key,value)=>css.set(key,parseFloat(value))}};
 return {view,events,win,viewport,row:()=>css.get('--board-row-height'),column:()=>css.get('--board-column')};
}
test('Desktop cells stay square during scroll, re-render, zoom and fit, even in a short window',t=>{
 const {view,events,viewport,row,column}=setup(t);
 view.measure();const initial=row();assert.equal(initial,column());
 view.scroll.getBoundingClientRect=()=>assert.fail('desktop sizing must not read the vertical scroll position');
 for(const height of [900,600,768]){
  viewport.height=height;events.resize();
  for(const zoom of [1,1.2,2.6,.3]){
   view.scale=zoom;view.applyWidth();const before=row();
   events.scroll();events['visual-scroll']();view.measure();
   assert.equal(row(),before);assert.equal(row(),column());
  }
  view.fit();assert.equal(row(),initial);
 }
 view.scroll.clientWidth=645;events.resize();assert.ok(row()<initial);assert.equal(row(),column());
});
test('A short landscape touchscreen still fits visible rows and preserves manual zoom',t=>{
 const {view,events,viewport,win,row,column}=setup(t);
 win.touch=true;win.innerWidth=851;viewport.height=393;view.scroll.clientWidth=530;
 view.scroll.top=240;view.measure();const initial=row();
 assert.ok(initial<column());view.scroll.top=15;events.scroll();assert.ok(row()>initial);
 view.scale=1.2;view.applyWidth();const manual=row();view.scroll.top=240;events.scroll();assert.equal(row(),manual);
 win.innerWidth=393;viewport.height=851;events.resize();assert.equal(view.scale,1);assert.equal(row(),column());
});
