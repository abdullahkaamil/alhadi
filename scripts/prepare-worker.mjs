import {cp,mkdir,readFile,rm,writeFile} from 'node:fs/promises'
// Nuxt supplies the prerendered UI; the shared Web API handler runs on the edge.
await rm('dist',{recursive:true,force:true})
await mkdir('dist/server',{recursive:true})
await mkdir('dist/.openai',{recursive:true})
await cp('.output/public','dist/client',{recursive:true})
await cp('.openai/hosting.json','dist/.openai/hosting.json')
await cp('server/utils/contact.mjs','dist/server/contact.mjs')
await writeFile('dist/server/index.js',`import { handleContact } from './contact.mjs'
export default {
 async fetch(request, env) {
  const path = new URL(request.url).pathname
  if (path === '/api/contact') return handleContact(request, env)
  if (path.startsWith('/api/')) return Response.json({ok:false,code:'not_found'},{status:404})
  if (!['GET','HEAD'].includes(request.method)) return new Response('Method not allowed',{status:405})
  return env.ASSETS.fetch(request)
 }
}
`)
await writeFile('dist/package.json',JSON.stringify({private:true,type:'module'})+'\n')
await writeFile('dist/server/wrangler.json',JSON.stringify({name:'alhadi-pharma',main:'index.js',compatibility_date:'2026-12-17',assets:{directory:'../client',binding:'ASSETS',run_worker_first:true}},null,2)+'\n')
const manifest=JSON.parse(await readFile('.openai/hosting.json','utf8'))
if(manifest.static)throw new Error('Contact endpoint requires Worker hosting')
console.log('Prepared Nuxt pages, static assets and Brevo Worker for Sites')
