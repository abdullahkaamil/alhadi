<template>
 <section id="products" class="products-section section" aria-labelledby="products-heading">
  <div class="wrap">
   <div class="products-heading reveal"><div><div class="eyebrow">{{ ui('UNSERE PRODUKTE', 'OUR PRODUCTS') }}</div><h2 id="products-heading">{{ ui('Produkte für Ihren', 'Products for your') }}<br><span>{{ ui('nächsten Markt.', 'next market.') }}</span></h2></div><div class="products-intro"><p>{{ ui('Drei Produktkategorien, verbunden mit unserer Expertise in Beschaffung, Eigenmarken und Markteintritt.', 'Three product categories, backed by our expertise in sourcing, private labelling and market entry.') }}</p><button class="product-motion-toggle" :aria-pressed="motionPaused" @click="motionPaused = !motionPaused">{{ motionPaused ? (ui('Produktanimationen starten', 'Play product animations')) : (ui('Produktanimationen pausieren', 'Pause product animations')) }}</button></div></div>
   <div class="product-categories">
    <article v-for="product in products" :key="product.id" :id="'products-'+product.id" class="product-category reveal" :aria-labelledby="'product-heading-'+product.id">
     <ProductArtwork :category="product.id" :paused="motionPaused" />
     <div class="product-copy">
     <h3 :id="'product-heading-'+product.id">{{ product.title }}</h3><p>{{ product.description }}</p><div class="product-focus">{{ product.focus }}</div></div>
    </article>
   </div>
   <div class="products-footer"><p>{{ ui('Sie suchen ein bestimmtes Produkt oder eine individuelle Lösung?', 'Looking for a specific product or a tailored solution?') }}</p><a class="text-link" href="#contact">{{ ui('Produktanfrage stellen', 'Discuss your product needs') }}</a></div>
  </div>
 </section>
</template>
<script setup lang="ts">
const { locale, isFa, ui, localizeData } = useSiteLanguage()
const route=useRoute()
const motionPaused=ref(false)
const de=computed(()=>route.path.startsWith('/de'))
type Product = {id:'supplements'|'pharmaceuticals'|'chemicals';title:string;description:string;focus:string}
const products=computed<Product[]>(()=>localizeData(de.value ? [
 {id:'supplements',title:'Nahrungsergänzungsmittel',description:'Nahrungsergänzungsmittel und Nutraceuticals von zertifizierten europäischen Herstellern. Wir koordinieren Beschaffung, Eigenmarken, Rezepturentwicklung, Verpackung und Lieferung mit Qualitätsprüfungen in jedem Schritt, damit Ihr Produkt die Standards Ihres Zielmarktes erfüllt.',focus:'Tabletten, Kapseln · Pulver · Brausetabletten und Flüssigkeiten zum Einnehmen'},
 {id:'pharmaceuticals',title:'Pharmazeutika',description:'Pharmazeutische Produkte mit Unterstützung durch geprüfte Beschaffung und Markteintrittsexpertise. Wir koordinieren Lieferantendokumentation, regulatorische Vorbereitung und Anforderungen der Lieferkette.',focus:'Beschaffung · Dokumentation · Marktzugang'},
 {id:'chemicals',title:'API & Industriechemikalien',description:'Beschaffung nach Ihren Spezifikationen und Ihrem vorgesehenen Einsatz. Wir unterstützen bei Lieferantendokumentation, kaufmännischer Abstimmung und Lieferung in Ihren Zielmarkt.',focus:'Dokumentiert · Regelkonform · Rückverfolgbar'}
] : [
 {id:'supplements',title:'Supplements',description:'Dietary supplements and nutraceuticals, sourced from certified European manufacturers. We coordinate sourcing, private labelling, formulation, packaging and delivery, with quality checks at each step, so your product meets the standards of your market.',focus:'Tablets, Capsules · Powders · Effervescent tablets and Oral Liquid'},
 {id:'pharmaceuticals',title:'Pharmaceuticals',description:'Pharmaceutical products supported by verified sourcing and market-entry expertise. We coordinate supplier documentation, regulatory preparation and supply-chain requirements.',focus:'Sourcing · Documentation · Market access'},
 {id:'chemicals',title:'API & Industrial Chemicals',description:'Sourced around your specifications and intended application. We help coordinate supplier documentation, commercial terms and delivery to your target market.',focus:'Documented · Compliant · Traceable'}
]))
</script>
<style scoped>
.products-section{padding-top:0;background:#fff}.products-heading{display:flex;align-items:flex-end;justify-content:space-between;gap:50px;margin-bottom:38px;border-top:1px solid #dce7e1;padding-top:74px}.products-heading h2{margin-top:17px}.products-heading h2 span{color:#249c93}.products-intro>p{max-width:330px;font-size:16px;line-height:1.9;color:#60747d}.product-categories{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}.product-category{display:flex;flex-direction:column;align-items:flex-start;padding:0;background:#f1f7f4;overflow:hidden;border:1px solid #dce9e2;border-radius:12px;min-width:0;scroll-margin-top:110px}.product-copy{padding:27px 28px 29px;display:flex;flex-direction:column;flex:1;width:100%;min-width:0}.product-category h3{font-size:25px;line-height:1.3;letter-spacing:-.7px;margin-bottom:17px;overflow-wrap:anywhere;hyphens:auto}.product-copy>p{font-size:16px;color:#60747d;line-height:1.9;margin-bottom:25px}.product-focus{margin-top:auto;padding-top:18px;border-top:1px solid #cfe0d6;width:100%;font-size:12px;line-height:1.8;color:#387e6c}.products-footer{display:flex;gap:25px;align-items:center;justify-content:space-between;margin-top:27px}.products-footer>p{font-size:14px;color:#6b8078}.products-footer .text-link{white-space:nowrap}html[lang=de] .product-category h3{font-size:23px}
@media(max-width:1100px){.product-categories{gap:17px}.product-copy{padding:25px 22px}.product-category h3{font-size:23px}.products-heading{gap:30px}.products-intro>p{max-width:290px}.product-focus{font-size:11px}html[lang=de] .product-category h3{font-size:21px}}
@media(max-width:760px){.products-heading{display:block;margin-bottom:29px;padding-top:52px}.products-intro>p{max-width:450px}.product-categories{grid-template-columns:1fr;gap:18px}.product-copy{padding:26px 25px}.product-category h3{font-size:26px}.product-copy>p{margin-bottom:21px}.product-focus{font-size:12px}.products-footer{align-items:flex-start;flex-direction:column;gap:12px;margin-top:25px}.products-footer>p{font-size:15px}html[lang=de] .product-category h3{font-size:23px}}
.products-intro{max-width:330px;display:flex;flex-direction:column;align-items:flex-start;gap:15px}.product-motion-toggle{background:transparent;border:1px solid #c6d9d0;border-radius:5px;padding:5px 10px;min-height:31px;font-size:12px;line-height:1.5;color:#486b60}.product-motion-toggle:hover,.product-motion-toggle[aria-pressed=true]{background:#e5f0e9}@media(max-width:760px){.products-intro{margin-top:23px;max-width:450px}}@media(prefers-reduced-motion:reduce){.product-motion-toggle{display:none}}
</style>
