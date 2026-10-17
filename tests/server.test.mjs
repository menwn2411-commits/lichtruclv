import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { once } from 'node:events';
import { createApp } from '../server/index.mjs';

async function listen(options){const app=createApp({host:'127.0.0.1',password:'',...options});app.listen(0,'127.0.0.1');await once(app,'listening');return {app,origin:'http://127.0.0.1:'+app.address().port};}
const close=app=>new Promise((resolve,reject)=>app.close(e=>e?reject(e):resolve()));
const snapshot={format:'lichxn2',version:1,data:{staff:[],assign:{},duty:{},final:{},leave:[],cfg:{an:'2026-11-01',at:1,gay:-2},nt:8,ai:{key:''}}};
test('persistent storage, restart, conflicting tabs and private file boundaries',async()=>{
 const dir=await mkdtemp(join(tmpdir(),'lichtruclv-test-'));let running=await listen({dataDir:dir});
 try{
  let r=await fetch(running.origin+'/api/schedule');assert.equal((await r.json()).snapshot,null);
  assert.equal((await fetch(running.origin+'/.env')).status,404);assert.equal((await fetch(running.origin+'/data/schedule.json')).status,404);
  const put=(revision)=>fetch(running.origin+'/api/schedule',{method:'PUT',headers:{Origin:running.origin,'Content-Type':'application/json'},body:JSON.stringify({snapshot,revision})});
  r=await put(null);assert.equal(r.status,200);const first=await r.json();
  const writes=await Promise.all([put(first.revision),put(first.revision)]);assert.deepEqual(writes.map(r=>r.status).sort(),[200,409]);
  assert.equal((await put(null)).status,409);
  assert.equal((await fetch(running.origin+'/api/schedule',{method:'PUT',headers:{Origin:'https://other.example'},body:JSON.stringify({snapshot,revision:null})})).status,403);
  await close(running.app);running=await listen({dataDir:dir});r=await fetch(running.origin+'/api/schedule');assert.deepEqual((await r.json()).snapshot,snapshot);
  r=await fetch(running.origin+'/');assert.equal(r.status,200);assert((await r.text()).includes('/app.js'));
 }finally{await close(running.app);await rm(dir,{recursive:true,force:true});}
});
test('requires a password for network binding; authenticates all routes',async()=>{
 assert.throws(()=>createApp({host:'0.0.0.0',password:''}),/APP_PASSWORD/);
 const dir=await mkdtemp(join(tmpdir(),'lichtruclv-auth-')),running=await listen({dataDir:dir,password:'local-test-password'});
 try{assert.equal((await fetch(running.origin+'/')).status,401);assert.equal((await fetch(running.origin+'/api/schedule')).status,401);assert.equal((await fetch(running.origin+'/',{headers:{Authorization:'Basic '+Buffer.from('admin:local-test-password').toString('base64')}})).status,200);}finally{await close(running.app);await rm(dir,{recursive:true,force:true});}
});
