import { createServer } from 'node:http';
import { readFile, mkdir, rename, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash, randomUUID, timingSafeEqual } from 'node:crypto';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const digest=value=>createHash('sha256').update(value).digest('hex');
const safeEqual=(a,b)=>timingSafeEqual(Buffer.from(digest(a)),Buffer.from(digest(b)));
export function createApp(options={}){
 const host=options.host??process.env.HOST??'127.0.0.1';
 const user=options.user??process.env.APP_USER??'admin';
 const password=options.password??process.env.APP_PASSWORD??'';
 if(!['127.0.0.1','localhost','::1'].includes(host)&&!password)throw Error('Set APP_PASSWORD before listening outside localhost.');
 const file=resolve(options.dataDir??process.env.DATA_DIR??resolve(root,'data'),'schedule.json');
 const allowedOrigin=options.origin??process.env.APP_ORIGIN;
 let queue=Promise.resolve();
 const load=async()=>{try{return JSON.parse(await readFile(file,'utf8'));}catch(e){if(e.code==='ENOENT')return {snapshot:null,revision:null};throw e;}};
 const respond=(res,status,value)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(value));};
 return createServer(async(req,res)=>{
  try{
   if(password){const auth=req.headers.authorization||'';let decoded='';try{if(auth.startsWith('Basic '))decoded=Buffer.from(auth.slice(6),'base64').toString('utf8');}catch{}if(!safeEqual(decoded,user+':'+password)){res.writeHead(401,{'WWW-Authenticate':'Basic realm="Lich truc", charset="UTF-8"','Cache-Control':'no-store'});res.end('Authentication required');return;}}
   const url=new URL(req.url,'http://'+req.headers.host);
   if(url.pathname==='/api/schedule'){
    if(req.method==='GET'){respond(res,200,await load());return;}
    if(req.method!=='PUT'){respond(res,405,{error:'Method not allowed'});return;}
    if(req.headers.origin!==(allowedOrigin||url.origin)){respond(res,403,{error:'Invalid origin'});return;}
    let chunks=[],size=0;for await(const chunk of req){size+=chunk.length;if(size>10*1024*1024){respond(res,413,{error:'Schedule too large'});return;}chunks.push(chunk);}
    let body;try{body=JSON.parse(Buffer.concat(chunks).toString('utf8'));}catch{respond(res,400,{error:'Invalid JSON'});return;}
    const d=body.snapshot?.data;
    if(body.snapshot?.format!=='lichxn2'||body.snapshot?.version!==1||!d||!Array.isArray(d.staff)||!d.assign||!d.duty||!d.final||!Array.isArray(d.leave)||!d.cfg||!Number.isInteger(d.nt)||d.nt<1||d.nt>100||d.ai?.key||(body.revision!==null&&typeof body.revision!=='string')){respond(res,400,{error:'Invalid schedule'});return;}
    // Serialize compare-and-write so simultaneous tabs cannot silently overwrite each other.
    const task=queue.then(async()=>{const current=await load();if(body.revision!==current.revision){respond(res,409,{error:'Conflict'});return;}
     const updatedAt=new Date().toISOString(),revision=randomUUID(),next={snapshot:body.snapshot,updatedAt,revision};
     await mkdir(dirname(file),{recursive:true,mode:0o700});const temp=file+'.'+randomUUID()+'.tmp';await writeFile(temp,JSON.stringify(next),{mode:0o600});await rename(temp,file);respond(res,200,{revision,updatedAt});});
    queue=task.catch(()=>{});await task;return;
   }
   if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405);res.end();return;}
   const pages={'/':['index.html','text/html; charset=utf-8'],'/index.html':['index.html','text/html; charset=utf-8'],'/app.js':['app.js','text/javascript; charset=utf-8'],'/app.css':['app.css','text/css; charset=utf-8']},entry=pages[url.pathname];
   if(!entry){res.writeHead(404);res.end('Not found');return;}
   const bytes=await readFile(resolve(root,'public',entry[0]));res.writeHead(200,{'Content-Type':entry[1],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:bytes);
  }catch(e){console.error('Request failed:',e.code||e.name);if(!res.headersSent)respond(res,500,{error:'Unable to read or save schedule'});else res.end();}
 });
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const host=process.env.HOST||'127.0.0.1',port=Number(process.env.PORT||3000),app=createApp({host});app.listen(port,host,()=>console.log('Local app ready: http://'+host+':'+port));
}
