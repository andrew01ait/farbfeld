export const DEVICE_LINK_KEY='farbfeld.devices.v1';
const alphabet='0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const codePattern=/^[A-Z2-9]{8}$/;
const tokenPattern=/^[A-Za-z0-9_-]{43}$/;
const idPattern=/^[A-Za-z0-9_-]{22}$/;
const bytes=new TextEncoder();
const encode=value=>btoa(String.fromCharCode(...value)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
const digest=async value=>new Uint8Array(await crypto.subtle.digest('SHA-256',bytes.encode(value)));
const randomToken=()=>encode(crypto.getRandomValues(new Uint8Array(32)));
export const makeDeviceCode=()=>Array.from(crypto.getRandomValues(new Uint8Array(20)),byte=>alphabet[byte&31]).join('');
export const formatDeviceCode=value=>value.match(/.{1,5}/g)?.join('–')||'';
export function normalizeDeviceCode(value){
 const normalized=String(value||'').trim().toUpperCase().replace(/[-–—\s]/g,'').replaceAll('O','0').replace(/[IL]/g,'1');
 return normalized.length===20&&[...normalized].every(char=>alphabet.includes(char))?normalized:'';
}
export async function deriveDeviceInvitation(value){
 const code=normalizeDeviceCode(value);
 if(!code)throw Error('Bitte gib den 20-stelligen Gerätecode ein.');
 return {id:encode((await digest('Farbfeld Geräteverbindung v1:id:'+code)).slice(0,16)),invite:encode(await digest('Farbfeld Geräteverbindung v1:invite:'+code))};
}
const cleanName=value=>String(value||'').trim().replace(/\s+/g,' ').slice(0,24);
const err=(message,status)=>Object.assign(Error(message),{status});

export class DeviceLink{
 constructor({storage,fetcher,changed=()=>{}}={}){
  try{this.storage=storage===undefined?globalThis.localStorage:storage;}catch{this.storage=null;}
  this.fetcher=fetcher||((...args)=>fetch(...args));this.changed=changed;this.local=this.read();this.state=null;this.syncing=null;this.invite='';this.sessions=new Map();
 }
 read(){
  try{
   const data=JSON.parse(this.storage?.getItem(DEVICE_LINK_KEY)||'null');
   if(!data||typeof data.id!=='string'||!idPattern.test(data.id)||typeof data.token!=='string'||!tokenPattern.test(data.token))return null;
   const hidden=(Array.isArray(data.hidden)?data.hidden:[]).filter(code=>typeof code==='string'&&codePattern.test(code)).slice(-100);
   const sent={};for(const [code,hash] of Object.entries(data.sent||{}).slice(0,100))if(codePattern.test(code)&&typeof hash==='string'&&tokenPattern.test(hash))sent[code]=hash;
   return {id:data.id,token:data.token,ownName:cleanName(data.ownName),hidden,sent};
  }catch{return null;}
 }
 store(value){
  if(!this.storage)throw Error('Der Gerätezugang kann in diesem Browser nicht gespeichert werden.');
  try{if(value)this.storage.setItem(DEVICE_LINK_KEY,JSON.stringify(value));else this.storage.removeItem(DEVICE_LINK_KEY);}
  catch{throw Error('Der Gerätezugang konnte nicht gespeichert werden.');}
  this.local=value;
 }
 updateLocal(value){try{this.store(value);}catch{this.local=value;} }
 clear(){
  this.updateLocal(null);this.state=null;this.invite='';this.sessions.clear();this.changed();
 }
 reload(){
  const local=this.read();
  if(local?.id!==this.local?.id||local?.token!==this.local?.token){this.state=null;this.invite='';this.sessions.clear();}
  this.local=local;this.changed();
 }
 isCurrent(local){return !!local&&this.local?.id===local.id&&this.local.token===local.token;}
 async request(action,fields){
  let response;
  try{response=await this.fetcher('/api/device-link',{method:'POST',headers:{'Content-Type':'application/json'},cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(12000),body:JSON.stringify({action,...fields})});}
  catch{throw Error('Die Geräteverbindung ist gerade nicht erreichbar. Bitte prüfe dein Internet.');}
  if(!response.ok){
   const text=response.status===429?'Zu viele Versuche. Bitte warte kurz.':response.status>=500?'Die Geräteverbindung ist gerade nicht erreichbar.':'Der Code oder Gerätezugang ist ungültig oder abgelaufen.';
   throw err(text,response.status);
  }
  let data;try{data=await response.json();}catch{throw Error('Die Geräteverbindung hat nicht korrekt geantwortet.');}
  return data;
 }
 receive(data,local){
  if(!this.isCurrent(local))return null;
  if(!data||typeof data.joined!=='boolean'||!Array.isArray(data.rooms))throw Error('Die Geräteverbindung hat nicht korrekt geantwortet.');
  const rooms=new Map();
  if(data.joined)for(const item of data.rooms.slice(0,100))if(item&&typeof item.code==='string'&&codePattern.test(item.code)&&typeof item.playerId==='string'&&item.playerId&&item.playerId.length<=128){
   rooms.set(item.code,{code:item.code,playerId:item.playerId,name:cleanName(item.name)});
  }
  for(const [code,session] of this.sessions)if(rooms.get(code)?.playerId!==session.playerId)this.sessions.delete(code);
  if(data.joined)this.invite='';
  const next={joined:data.joined,ownName:cleanName(data.ownName)||local.ownName,peerName:cleanName(data.peerName),inviteExpires:Number.isFinite(data.inviteExpires)?data.inviteExpires:null,rooms:[...rooms.values()]};
  if(JSON.stringify(next)!==JSON.stringify(this.state)){this.state=next;this.changed();}
  return next;
 }
 async enroll(action,deviceName,input){
  if(this.local||this.enrolling)throw Error('Es gibt bereits eine Geräteverbindung. Trenne sie zuerst.');
  const name=cleanName(deviceName);
  if(!name)throw Error('Bitte gib diesem Gerät einen Namen.');
  const code=action==='create'?makeDeviceCode():normalizeDeviceCode(input),{id,invite}=await deriveDeviceInvitation(code);
  const token=randomToken(),deviceHash=encode(await digest(token));
  const fields={id,deviceHash,name,...(action==='create'?{inviteHash:encode(await digest(invite))}:{invite})};
  if(this.local)throw Error('Es gibt bereits eine Geräteverbindung.');
  const local={id,token,ownName:name,hidden:[],sent:{}};
  this.enrolling=true;
  // Retain a possible server-side claim if a response was lost. Status can recover it.
  try{
   this.store(local);
   const data=await this.request(action,fields);
   if(action==='create'&&this.isCurrent(local))this.invite=code;
   const enrolled=this.receive(data,local);
   if(!enrolled)throw Error('Die Geräteverbindung wurde zwischenzeitlich geändert.');
   return enrolled;
  }catch(error){
   if(this.isCurrent(local)&&(error.status>=400&&error.status<500))this.clear();
   throw error;
  }finally{this.enrolling=false;}
 }
 create(deviceName){return this.enroll('create',deviceName);}
 join(deviceName,code){return this.enroll('join',deviceName,code);}
 async refresh(){
  if(!this.local||this.enrolling)return null;
  if(this.syncing)return this.syncing;
  const local=this.local;
  const pending=(async()=>{
   try{return this.receive(await this.request('status',{id:local.id,token:local.token}),local);}
   catch(error){
    if(this.isCurrent(local)&&[401,403,404,410].includes(error.status)){this.clear();return null;}
    throw error;
   }
  })();
  this.syncing=pending;
  try{return await pending;}finally{if(this.syncing===pending)this.syncing=null;}
 }
 async rename(deviceName){
  const local=this.local,name=cleanName(deviceName);
  if(!local||!name)throw Error('Bitte gib diesem Gerät einen Namen.');
  await this.request('name',{id:local.id,token:local.token,name});
  if(!this.isCurrent(local))return;
  this.updateLocal({...this.local,ownName:name});
  if(this.state)this.state={...this.state,ownName:name};
  this.changed();
 }
 async revoke(){
  const local=this.local;if(!local)return;
  try{await this.request('revoke',{id:local.id,token:local.token});}
  catch(error){if(![401,404,410].includes(error.status))throw error;}
  if(this.isCurrent(local))this.clear();
 }
 async publishRooms(originals){
  const local=this.local;if(!local||!this.state?.joined)return;
  for(const room of originals){
   if(!this.isCurrent(local))return;
   if(!codePattern.test(room.code||'')||typeof room.token!=='string'||!room.token||room.token.length>128||room.token===local.token||
    ['denied','missing'].includes(room.summary?.access))continue;
   const hash=encode(await digest(room.token));
   if(!this.isCurrent(local))return;
   if(this.local.sent[room.code]===hash)continue;
   try{await this.request('share',{id:local.id,token:local.token,code:room.code,playerToken:room.token});}
   catch(error){if([409,429,503].includes(error.status)||!error.status)break;continue;}
   if(!this.isCurrent(local))return;
   this.updateLocal({...this.local,sent:{...Object.fromEntries(Object.entries(this.local.sent).slice(-99)),[room.code]:hash}});
  }
 }
 entries(originals=[],forgotten=[]){
  const local=this.local;if(!local||!this.state?.joined)return [];
  const exclude=new Set([...local.hidden,...forgotten,...originals.map(entry=>entry.code)]);
  return this.state.rooms.filter(item=>!exclude.has(item.code)).map(item=>({
   code:item.code,playerId:item.playerId,token:local.token,roomName:'',lastOpenedAt:0,summary:null,...this.sessions.get(item.code),linkedDevice:true
  }));
 }
 update(code,token,data){
  if(token!==this.local?.token||!this.state?.rooms.some(item=>item.code===code))return false;
  const entry=this.sessions.get(code)||{},previous=entry.summary||{};
  this.sessions.set(code,{...entry,...(typeof data.roomName==='string'?{roomName:data.roomName.slice(0,48)}:{}),summary:{...previous,...data,checkedAt:Date.now()}});
  return true;
 }
 opened(code){this.sessions.set(code,{...this.sessions.get(code),lastOpenedAt:Date.now()});}
 hide(code){
  if(!this.local||!codePattern.test(code))return;
  this.store({...this.local,hidden:[...this.local.hidden.filter(value=>value!==code),code].slice(-100)});
  this.sessions.delete(code);
 }
}
