import {test} from 'node:test'
import assert from 'node:assert/strict'
import {handleContact} from '../server/utils/contact.mjs'
const valid={name:'Alex Partner',email:'alex@example.org',company:'Partner Co',service:'market',message:'We would like to discuss pharmaceutical sourcing.',locale:'en',requestId:'f853a6c1-11f4-4af4-878a-448c5aeb23ac'}
const configured={BREVO_API_KEY:'unit-test-secret',BREVO_SENDER_EMAIL:'info@alhadipharma.com',CONTACT_TO_EMAIL:'info@alhadipharma.com'}
function request(body=valid,headers={},method='POST') {return new Request('https://alhadi.test/api/contact',{method,headers:{'content-type':'application/json',origin:'https://alhadi.test',...headers},...(method==='POST'?{body:JSON.stringify(body)}:{})})}
const accepted=async()=>Response.json({messageId:'provider-accepted'},{status:201})
test('enquiries use fixed inbox and verified sender, visitor reply-to, escaped HTML and idempotency',async()=>{
 let sent,secret,url
 const result=await handleContact(request({...valid,name:'<Alex & Partner>',to:'attacker@example.org',sender:'visitor@example.org',message:'Please review <script>alert(1)</script> with us.'}),configured,{fetch:async(u,options)=>{url=u;secret=options.headers['api-key'];sent=JSON.parse(options.body);return accepted()}})
 assert.equal(result.status,200);assert.deepEqual(await result.json(),{ok:true,code:'sent'})
 assert.equal(url,'https://api.brevo.com/v3/smtp/email');assert.equal(secret,configured.BREVO_API_KEY)
 assert.equal(sent.to[0].email,'info@alhadipharma.com');assert.equal(sent.sender.email,'info@alhadipharma.com');assert.equal(sent.replyTo.email,valid.email)
 assert.equal(sent.headers.IdempotencyKey,valid.requestId);assert.ok(sent.htmlContent.includes('&lt;script&gt;'));assert.ok(!sent.htmlContent.includes('<script>'));assert.equal(sent.tags[0],'website-enquiry')
})
test('missing configuration cannot report success or attempt a send',async()=>{
 const result=await handleContact(request(),{}, {fetch:()=>assert.fail('must not send')});assert.equal(result.status,503);assert.equal((await result.json()).ok,false)
})
for(const [label,body] of Object.entries({email:{...valid,email:'invalid'},headerInjection:{...valid,name:'Alex\r\nBcc: other@example.org'},message:{...valid,message:'short'},huge:{...valid,message:'a'.repeat(5001)},topic:{...valid,service:'__proto__'},objectTopic:{...valid,service:{toString:{}}},bot:{...valid,website:'spam.test'},array:[]})) {
 test('rejects invalid '+label,async()=>assert.equal((await handleContact(request(body),configured,{fetch:()=>assert.fail('must not send')})).status,400))
}
test('rejects cross-origin and non-JSON requests',async()=>{assert.equal((await handleContact(request(valid,{origin:'https://other.test'}),configured)).status,403);assert.equal((await handleContact(request(valid,{'content-type':'text/plain'}),configured)).status,415);assert.equal((await handleContact(request(valid,{},'GET'),configured)).status,405)})
test('body size is bounded even without Content-Length',async()=>assert.equal((await handleContact(request({...valid,message:'a'.repeat(17000)}),configured)).status,413))
for(const [name,provider] of Object.entries({rejected:async()=>Response.json({message:'private provider details'},{status:401}),network:async()=>{throw new Error('unit-test-secret')},malformed:async()=>Response.json({},{status:201})})){
 test('provider '+name+' never reports sent or leaks details',async()=>{const result=await handleContact(request(),configured,{fetch:provider});assert.equal(result.status,502);assert.deepEqual(await result.json(),{ok:false,code:'delivery_failed'})})
}
test('same edge client is rate limited after five attempts; window expires',async()=>{
 const headers={'cf-connecting-ip':'192.0.2.245'};let time=100000
 for(let i=0;i<5;i++)assert.equal((await handleContact(request(valid,headers),configured,{fetch:accepted,now:()=>time})).status,200)
 const blocked=await handleContact(request(valid,headers),configured,{fetch:()=>assert.fail('limited'),now:()=>time});assert.equal(blocked.status,429);assert.equal(blocked.headers.get('retry-after'),'900')
 time+=900001;assert.equal((await handleContact(request(valid,headers),configured,{fetch:accepted,now:()=>time})).status,200)
})
