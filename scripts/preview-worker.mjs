import {createServer} from 'node:http'
import {readFile,stat} from 'node:fs/promises'
import {resolve,extname,sep} from 'node:path'
import app from '../dist/server/index.js'
const base=resolve('dist/client')
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document'}
const ASSETS={async fetch(request){
 let path
 try{path=resolve(base,'.'+decodeURIComponent(new URL(request.url).pathname))}catch{return new Response('Bad request',{status:400})}
 if(path!==base&&!path.startsWith(base+sep))return new Response('Not found',{status:404})
 try{if((await stat(path)).isDirectory())path=resolve(path,'index.html');const bytes=await readFile(path);return new Response(request.method==='HEAD'?null:bytes,{headers:{'content-type':types[extname(path)]||'application/octet-stream'}})}catch{return new Response('Not found',{status:404})}
}}
createServer(async(req,res)=>{
 try{
  const chunks=[];for await(const chunk of req)chunks.push(chunk)
  const headers=new Headers();for(const [key,value]of Object.entries(req.headers))if(value)headers.set(key,Array.isArray(value)?value.join(','):value)
  const request=new Request('http://127.0.0.1:4173'+req.url,{method:req.method,headers,...(['GET','HEAD'].includes(req.method)?{}:{body:Buffer.concat(chunks)})})
  // Preview never loads real mail credentials or sends email.
  const response=await app.fetch(request,{ASSETS})
  res.writeHead(response.status,Object.fromEntries(response.headers));res.end(Buffer.from(await response.arrayBuffer()))
 }catch(error){console.error('Preview request failed:',error.message);res.writeHead(500);res.end('Preview error')}
}).listen(4173,'127.0.0.1',()=>console.log('Local: http://127.0.0.1:4173'))
