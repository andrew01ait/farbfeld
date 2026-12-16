import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {DatabaseSync} from 'node:sqlite';
import {DeviceLink,DEVICE_LINK_KEY,normalizeDeviceCode,makeDeviceCode,formatDeviceCode,deriveDeviceInvitation} from '../public/game/device-link.js';
import {handleDeviceLink,roomAuthorization} from '../lib/device-link.js';

const localStorage=()=>{const values=new Map();return {getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value),removeItem:key=>values.delete(key)};};
const roomA={code:'ABCDEFGH',playerId:'owner-member',token:'cefa6f3a-7512-4204-a8c0-6a1a0f4bf421',roomName:'A'};
const roomB={code:'BCDEFGHJ',playerId:'guest-member',token:'ba59c9d4-ab9d-4c7a-825b-b48386a05b3a',roomName:'B'};
function setup(){
 const sqlite=new DatabaseSync(':memory:');
 sqlite.exec('PRAGMA foreign_keys=ON; CREATE TABLE rooms (code TEXT PRIMARY KEY, state TEXT NOT NULL, last_used_at INTEGER NOT NULL);');
 sqlite.exec(readFileSync(new URL('../drizzle/0010_paired_devices.sql',import.meta.url),'utf8').replaceAll('--> statement-breakpoint',''));
 for(const item of [roomA,roomB])sqlite.prepare('INSERT INTO rooms VALUES (?,?,?)').run(item.code,JSON.stringify({members:[{id:item.playerId,token:item.token,name:'Testspieler'}]}),0);
 const db={prepare(sql){const stmt=sqlite.prepare(sql);return {bind(...params){return {async first(){return stmt.get(...params)},async run(){return {meta:stmt.run(...params)}},async all(){return {results:stmt.all(...params)}}}}};}};
 const sent=[],origin='https://atlas.test';
 const fetcher=async(path,options)=>{sent.push(JSON.parse(options.body));return handleDeviceLink(db,new Request(origin+path,options));};
 const device=storage=>new DeviceLink({storage,fetcher});
 return {sqlite,db,sent,device};
}
test('pairing code is readable and its lowercase/grouped form produces identical scoped secrets',async()=>{
 const code=makeDeviceCode();
 assert.equal(code.length,20);
 assert.equal(normalizeDeviceCode(formatDeviceCode(code).toLowerCase()),code);
 assert.deepEqual(await deriveDeviceInvitation(code),await deriveDeviceInvitation(formatDeviceCode(code)));
 const {id,invite}=await deriveDeviceInvitation(code);
 assert.match(id,/^[\w-]{22}$/);assert.match(invite,/^[\w-]{43}$/);
 await assert.rejects(deriveDeviceInvitation('ABCDEFGH'),/20-stelligen/);
});
test('new pair resumes both existing online rooms as the same members without known original token leakage',async()=>{
 const {db,sent,device}=setup(),storageA=localStorage(),storageB=localStorage(),a=device(storageA),b=device(storageB);
 await a.create('Tablet');const code=a.invite;
 assert.ok(code);assert.ok(!storageA.getItem(DEVICE_LINK_KEY).includes(code));
 assert.equal(sent[0].token,undefined);assert.equal(sent[0].invite,undefined);
 await b.join('Handy',formatDeviceCode(code));
 assert.equal(sent[1].token,undefined);assert.notEqual(sent[1].deviceHash,sent[0].deviceHash);assert.equal(sent[1].invite.length,43);
 await a.refresh();assert.equal(a.invite,'');
 await a.publishRooms([roomA]);await b.publishRooms([roomB]);
 await a.refresh();await b.refresh();
 const [forA]=a.entries([roomA]),[forB]=b.entries([roomB]);
 assert.equal(forA.playerId,roomB.playerId);assert.equal(forB.playerId,roomA.playerId);
 assert.equal(forA.token,a.local.token);assert.equal(forB.token,b.local.token);
 assert.notEqual(forA.token,roomB.token);assert.notEqual(forB.token,roomA.token);
 const members={members:[{id:roomA.playerId,token:roomA.token}]};
 assert.equal((await roomAuthorization(db,members,roomA.code,forB.token)).member.id,roomA.playerId);
 assert.deepEqual(a.entries([roomB]),[],'original room wins');
 assert.deepEqual(a.entries([], [roomB.code]),[],'forgotten original is not reintroduced');
 a.hide(roomB.code);assert.deepEqual(a.entries(),[],'hiding is local');
 const restarted=device(storageA);await restarted.refresh();assert.deepEqual(restarted.entries(),[]);
 await restarted.publishRooms([roomA,forA]);assert.equal(sent.filter(request=>request.action==='share').length,2,'no re-publishing linked grants, or unchanged originals on reload');
 await b.rename('Neues Handy');await a.refresh();assert.equal(a.state.peerName,'Neues Handy');
 await a.revoke();await b.refresh();
 assert.equal(b.local,null);assert.deepEqual(b.entries(),[]);
 assert.equal((await roomAuthorization(db,members,roomA.code,forB.token)).member,undefined);
 assert.ok((await roomAuthorization(db,members,roomA.code,roomA.token)).member);
});
test('only an affirmative server response hides a pair; a lost create response retains a recoverable token',async()=>{
 const {device}=setup(),storage=localStorage(),a=device(storage),fetcher=a.fetcher;
 a.fetcher=async(...values)=>{await fetcher(...values);throw Error('connection lost');};
 await assert.rejects(a.create('Tablet'),/nicht erreichbar/);
 assert.ok(a.local);
 a.fetcher=fetcher;assert.equal((await a.refresh()).joined,false);
 a.fetcher=async()=>new Response('{}',{status:503});
 await assert.rejects(a.revoke(),/nicht erreichbar/);assert.ok(a.local);
 a.fetcher=fetcher;await a.revoke();assert.equal(a.local,null);
});
test('entry points keep paired credentials out of original room persistence and push bindings',()=>{
 const app=readFileSync(new URL('../public/game/app.js',import.meta.url),'utf8');
 assert.match(app,/if\(session\.linkedDevice\)deviceLink\.opened\(code\);else if\(!roomBook\.save\(session/);
 assert.match(app,/notifications\.setRooms\(roomBook\.entries\(\)\)/);
 assert.match(app,/notifications\.setContext\(!directMode&&!room\?\.linkedDevice/);
 assert.match(app,/if\(action==='join-room'&&savedRoomAccess\(code\)\?\.linkedDevice\)\{await openSavedRoom\(code\);break;/);
 assert.match(app,/window\.history\.replaceState\(null,'',launchUrl\.pathname\+launchUrl\.search\)/);
});

test('foreground polling cannot discard a new pair before enrollment finishes',async()=>{
 const {device,sent}=setup();
 const a=device(localStorage()),fetcher=a.fetcher;
 let started,finish;const blocking=new Promise(resolve=>started=resolve),gate=new Promise(resolve=>finish=resolve);
 a.fetcher=async(path,options)=>{
  if(JSON.parse(options.body).action==='create'){started();await gate;}
  return fetcher(path,options);
 };
 const enrolled=a.create('Browser');
 await blocking;
 assert.ok(a.local);
 assert.equal(await a.refresh(),null);
 assert.ok(a.local);
 finish();
 await enrolled;
 assert.ok(a.invite);
 assert.equal(a.state.joined,false);
 assert.equal(sent.filter(item=>item.action==='status').length,0);
});
