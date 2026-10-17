import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';
import { webcrypto } from 'node:crypto';
const source=await readFile(new URL('../public/app.js',import.meta.url),'utf8');
function context(){const nodes=new Map(),node=id=>{if(!nodes.has(id))nodes.set(id,{innerHTML:'',textContent:'',dataset:{},style:{},classList:{toggle(){}}});return nodes.get(id);};const context=vm.createContext({console,Intl,Date,crypto:webcrypto,URL,Blob,setTimeout(){},setInterval(){},clearTimeout(){},window:{addEventListener(){}},document:{body:{classList:{toggle(){}}},getElementById:node,addEventListener(){},querySelector(){return null;}},localStorage:{getItem(){return null;},setItem(){}},confirm(){return true;},fetch:async(url,options)=>({ok:true,status:200,json:async()=>options.method==='GET'?{snapshot:null,revision:null}:{revision:'test',updatedAt:new Date().toISOString()}}),assert});vm.runInContext(source,context);return context;}
test('open-source build starts without real staff or seeded assignments',()=>{const c=context();vm.runInContext('assert.equal(S.staff.length,0);assert.equal(Object.keys(S.assign).length,0);',c);assert(!/NHIHN\d{6}|GROUPS_OCT|appgprj_/.test(source));});
test('half-day leave, ANA, order, notes, concurrent roles and dated split shifts',()=>{const c=context();vm.runInContext(`
 const a=staffRecord({code:'STAFF-A',full:'Nhân viên A',name:'A',role:'NV',team:1,position:'hh'});a.pos=['hh','tm','ana'];
 const b=staffRecord({code:'STAFF-B',full:'Nhân viên B',name:'B',role:'NV',team:2,position:'hh'});
 S.ws='2026-11-09';S.mo='2026-11';const k='2026-11-09|hh|S';S.assign[k]=[a.id,b.id];assert(reorderInSlot(k,a.id,b.id));assert.deepEqual(Array.from(S.assign[k]),[b.id,a.id]);
 setAssignmentNote(k,a.id,'Hỗ trợ');assert(assignmentLabel(a.id,k).includes('Hỗ trợ'));assert(eligibleForSlot('2026-11-09|tm|S').some(s=>s.id===a.id));place('2026-11-09|tm|S',a.id,'');assert(assignmentMeta(a.id,k).isDuplicated);
 S.assign['2026-11-09|hh|C']=[a.id];submitLeave(a.id,'2026-11-09','Nghỉ phép','S');approveLeave(S.leave[0]);assert.equal(leaveCredit(S.leave[0]),0.5);assert(!S.assign[k].includes(a.id));assert(S.assign['2026-11-09|hh|C'].includes(a.id));assert(!onLeave(a.id,'2026-11-09','C'));assert.equal(POS.find(p=>p.id==='ana').s,1);
 S.duty['2026-11-06']={d:1,members:[a.id]};S.final['2026-11-06']=true;assert(gayIDs(new Date('2026-11-08T12:00:00')).includes(a.id));assert(gayRosterHTML(new Date('2026-11-08T12:00:00')).includes('Tăng cường'));
 S.duty['2026-11-07']={d:2,members:[b.id]};assert(assignmentLabel(b.id,k).includes('(9h-17h30)'));
 const rows=compactPCCVRows(pngRows(),0);assert(rows.every(r=>r.entries.every(e=>e.text.trim())));assert(!JSON.stringify(pngRows()).match(/Đã chốt|Dự thảo|Chưa phân công|Chưa chốt/));
 assert(checkRestore({format:'lichxn2',version:1,data:JSON.parse(JSON.stringify(S))}));
 `,c);});
