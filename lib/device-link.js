const codePattern=/^[A-HJ-NP-Z2-9]{8}$/;
const idPattern=/^[\w-]{22}$/;
const secretPattern=/^[\w-]{43}$/;
const TEN_MIN=600_000,DAY=86_400_000,MAX_IDLE=180*DAY;
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
const invalid=(error='Ungültige Geräteverbindung.')=>json({error},400);
const unavailable=()=>json({error:'Die Geräteverbindung oder der Code ist nicht mehr verfügbar.'},404);
const permitted=(value,re)=>typeof value==='string'&&re.test(value);
const label=value=>typeof value==='string'?value.replace(/[\p{Cc}\p{Cf}]/gu,'').trim().slice(0,40):'';
export async function deviceHash(token){
 const bytes=new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token)));
 return btoa(String.fromCharCode(...bytes)).replaceAll('+','-').replaceAll('/','_').replaceAll('=','');
}
export async function roomAuthorization(db,room,code,token,now=Date.now()){
 if(!token)return {};
 const original=room.members.find(m=>m.token===token);
 if(original)return {member:original};
 if(!permitted(token,secretPattern))return {};
 const tokenHash=await deviceHash(token);
 const row=await db.prepare(`SELECT grant_row.player_id, grant_row.link_id, grant_row.recipient
   FROM device_room_grants grant_row JOIN device_links link ON link.id=grant_row.link_id
   WHERE grant_row.room_code=? AND link.expires_at>? AND link.guest_hash IS NOT NULL
     AND ((grant_row.recipient='guest' AND link.guest_hash=?) OR (grant_row.recipient='owner' AND link.owner_hash=?))
   LIMIT 1`).bind(code,now,tokenHash,tokenHash).first();
 if(!row)return {};
 const member=room.members.find(m=>m.id===row.player_id);
 return member?{member,grant:{linkId:row.link_id,recipient:row.recipient,tokenHash}}:{};
}
// Add to the state-changing SQL statement, so a revocation that wins the
// database race cannot be followed by a queued action from the old device.
export function roomGrantCondition(grant,code,playerId,now){
 return grant?{sql:` AND EXISTS (SELECT 1 FROM device_room_grants dg JOIN device_links dl ON dl.id=dg.link_id
   WHERE dg.link_id=? AND dg.room_code=? AND dg.player_id=? AND dg.recipient=? AND dl.expires_at>? AND dl.guest_hash IS NOT NULL
   AND CASE dg.recipient WHEN 'guest' THEN dl.guest_hash ELSE dl.owner_hash END=?)`,
   args:[grant.linkId,code,playerId,grant.recipient,now,grant.tokenHash]}:{sql:'',args:[]};
}
const auth=(db,id,hash,now)=>db.prepare('SELECT * FROM device_links WHERE id=? AND expires_at>? AND (owner_hash=? OR guest_hash=?)').bind(id,now,hash,hash).first();
function identity(row,hash){return row.owner_hash===hash?'owner':'guest';}
async function status(db,row,hash){
 const role=identity(row,hash),joined=Boolean(row.guest_hash);
 const rs=joined?await db.prepare(`SELECT g.room_code AS code,g.player_id AS playerId, json_extract(m.value,'$.name') AS name
  FROM device_room_grants g JOIN rooms r ON r.code=g.room_code JOIN json_each(r.state,'$.members') m
  WHERE g.link_id=? AND g.recipient=? AND json_extract(m.value,'$.id')=g.player_id
  ORDER BY r.last_used_at DESC LIMIT 50`).bind(row.id,role).all():{results:[]};
 return {joined,ownName:row[role+'_name']||'',peerName:row[role==='owner'?'guest_name':'owner_name']||'',inviteExpires:row.invite_expires,rooms:rs.results};
}
export async function handleDeviceLink(db,req,now=Date.now()){
 try{
  if(req.method!=='POST')return json({error:'Methode nicht erlaubt.'},405);
  const origin=req.headers.get('Origin');
  if(origin&&origin!==new URL(req.url).origin)return json({error:'Ungültige Anfrage.'},403);
  if(!/^application\/json(?:;|$)/i.test(req.headers.get('Content-Type')||''))return invalid();
  const raw=await req.text();if(raw.length>2048)return json({error:'Anfrage zu groß.'},413);
  let body;try{body=JSON.parse(raw);}catch{return invalid();}
  if(!body||typeof body!=='object'||!permitted(body.id,idPattern))return invalid();
  const {action,id}=body;
  if(action==='create'){
   const name=label(body.name),{deviceHash:hash,inviteHash}=body;
   if(!name||!permitted(hash,secretPattern)||!permitted(inviteHash,secretPattern))return invalid();
   // Expired links and their cascading grants do not outlive use.
   await db.prepare('DELETE FROM device_links WHERE id IN (SELECT id FROM device_links WHERE expires_at<=? LIMIT 30)').bind(now).run();
   const r=await db.prepare('INSERT OR IGNORE INTO device_links (id,owner_hash,invite_hash,owner_name,invite_expires,expires_at) VALUES (?,?,?,?,?,?)')
    .bind(id,hash,inviteHash,name,now+TEN_MIN,now+TEN_MIN).run();
   if(!r.meta.changes)return json({error:'Erstelle einen neuen Gerätecode.'},409);
   return json({joined:false,ownName:name,peerName:'',inviteExpires:now+TEN_MIN,rooms:[]});
  }
  if(action==='join'){
   const name=label(body.name),{deviceHash:hash,invite}=body;
   if(!name||!permitted(hash,secretPattern)||!permitted(invite,secretPattern))return invalid();
   const challenge=await deviceHash(invite);
   const r=await db.prepare(`UPDATE OR IGNORE device_links SET guest_hash=?,guest_name=?,invite_hash=NULL,expires_at=?
    WHERE id=? AND invite_hash=? AND invite_expires>? AND expires_at>? AND guest_hash IS NULL AND owner_hash<>?
    AND NOT EXISTS (SELECT 1 FROM device_links WHERE owner_hash=? OR guest_hash=?)`)
    .bind(hash,name,now+MAX_IDLE,id,challenge,now,now,hash,hash,hash).run();
   if(!r.meta.changes)return unavailable();
   const row=await auth(db,id,hash,now);
   return row?json(await status(db,row,hash)):unavailable();
  }
  if(!permitted(body.token,secretPattern))return invalid();
  const hash=await deviceHash(body.token),row=await auth(db,id,hash,now);
  if(!row)return unavailable();
  const role=identity(row,hash),column=role==='owner'?'owner_hash':'guest_hash',nameColumn=role==='owner'?'owner_name':'guest_name';
  if(action==='revoke'){
   await db.prepare('DELETE FROM device_links WHERE id=? AND '+column+'=?').bind(id,hash).run();
   return json({removed:true});
  }
  if(!['status','name','share'].includes(action))return invalid();
  if(action==='name'){
   const name=label(body.name);if(!name)return invalid('Bitte gib einen Gerätenamen ein.');
   await db.prepare('UPDATE device_links SET '+nameColumn+'=? WHERE id=? AND '+column+'=? AND expires_at>?').bind(name,id,hash,now).run();
  }
  if(action==='share'){
   if(!row.guest_hash)return json({error:'Das zweite Gerät ist noch nicht verbunden.'},409);
   const {code,playerToken}=body;
   if(!permitted(code,codePattern)||typeof playerToken!=='string'||playerToken.length>128||!playerToken)return invalid();
   const room=await db.prepare('SELECT state FROM rooms WHERE code=?').bind(code).first();
   if(!room)return json({error:'Dieser Raum existiert nicht mehr.'},404);
   const member=JSON.parse(room.state).members.find(m=>m.token===playerToken);
   if(!member)return json({error:'Für diesen Raum fehlt der ursprüngliche Spielerzugang.'},403);
   const target=role==='owner'?'guest':'owner';
   const r=await db.prepare(`INSERT INTO device_room_grants (link_id,room_code,player_id,recipient)
    SELECT l.id,r.code,?,? FROM device_links l JOIN rooms r ON r.code=?
    WHERE l.id=? AND l.${column}=? AND l.expires_at>? AND l.guest_hash IS NOT NULL
      AND EXISTS (SELECT 1 FROM json_each(r.state,'$.members') m WHERE json_extract(m.value,'$.id')=? AND json_extract(m.value,'$.token')=?)
      AND (EXISTS (SELECT 1 FROM device_room_grants WHERE link_id=l.id AND room_code=r.code AND recipient=?)
        OR (SELECT COUNT(*) FROM device_room_grants WHERE link_id=l.id AND recipient=?)<50)
    ON CONFLICT(link_id,room_code,recipient) DO UPDATE SET player_id=excluded.player_id`)
    .bind(member.id,target,code,id,hash,now,member.id,playerToken,target,target).run();
   if(!r.meta.changes)return json({error:'Der Raum konnte nicht übertragen werden.'},409);
   // Sharing is an explicit action; do not make a per-room poll on the sender.
   return json({shared:true});
  }
  if(row.guest_hash&&row.expires_at<now+MAX_IDLE-DAY){
   await db.prepare('UPDATE device_links SET expires_at=? WHERE id=? AND '+column+'=? AND expires_at>?').bind(now+MAX_IDLE,id,hash,now).run();
  }
  const fresh=await auth(db,id,hash,now);
  return fresh?json(await status(db,fresh,hash)):unavailable();
 }catch{return json({error:'Geräteverbindung gerade nicht erreichbar.'},503);}
}
export async function deviceRoomIndex(db,sessions,now=Date.now()){
 const candidates=await Promise.all(sessions.filter(s=>permitted(s.token,secretPattern)).map(async s=>({code:s.code,hash:await deviceHash(s.token)})));
 if(!candidates.length)return new Map();
 const rows=await db.prepare(`SELECT dg.room_code AS code,dg.player_id AS playerId
 FROM json_each(?) j JOIN device_room_grants dg ON dg.room_code=json_extract(j.value,'$.code')
 JOIN device_links dl ON dl.id=dg.link_id
 WHERE dl.guest_hash IS NOT NULL AND dl.expires_at>?
   AND CASE dg.recipient WHEN 'guest' THEN dl.guest_hash ELSE dl.owner_hash END=json_extract(j.value,'$.hash')`)
  .bind(JSON.stringify(candidates),now).all();
 return new Map(rows.results.map(row=>[row.code,row.playerId]));
}
