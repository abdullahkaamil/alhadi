import { readFile, access } from 'node:fs/promises'
import assert from 'node:assert/strict'
const base = new URL('../.output/public/', import.meta.url)
for (const [file,lang,heading] of [['index.html','en','Connecting markets.'],['de/index.html','de','Märkte verbinden.']]) {
 const html = await readFile(new URL(file,base),'utf8')
 assert.match(html,new RegExp(`<html[^>]+lang="${lang}"`))
 assert.ok(html.includes(heading),`${file}: localized heading is prerendered`)
 assert.ok(html.includes('hreflang="de"') && html.includes('hreflang="en"'),'both language alternates exist')
 assert.match(html,/href="tel:\+49611029234"/)
 assert.ok(html.includes('pharma-partnership.png'),'partnership image rendered')
 assert.match(html,/_nuxt\//,'Nuxt production assets present')
 for (const match of html.matchAll(/(?:src|href)="(\/(?:assets|_nuxt)\/[^"?#]+)"/g)) {
   await access(new URL('.'+match[1],base))
 }
 console.log(`${file}: localized SSR, language links, contact and assets passed`)
}
