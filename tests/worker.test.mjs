import {test} from 'node:test'
import assert from 'node:assert/strict'
import app from '../dist/server/index.js'
test('built Worker routes enquiries to the real handler and never pretends to send without a key',async()=>{
 const result=await app.fetch(new Request('https://alhadi.test/api/contact',{method:'POST',headers:{'content-type':'application/json',origin:'https://alhadi.test'},body:JSON.stringify({name:'QA contact',email:'qa@example.test',service:'general',message:'A local integration test of the built endpoint.'})}),{})
 assert.equal(result.status,503);assert.deepEqual(await result.json(),{ok:false,code:'unavailable'})
})
test('built Worker serves pages/assets through asset binding and rejects unrelated API routes',async()=>{
 const result=await app.fetch(new Request('https://alhadi.test/de/'),{ASSETS:{fetch:async()=>new Response('German page')}})
 assert.equal(await result.text(),'German page');assert.equal((await app.fetch(new Request('https://alhadi.test/api/other'),{})).status,404)
})
