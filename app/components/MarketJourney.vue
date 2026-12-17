<template>
<section class="journey section" aria-labelledby="journey-heading">
 <div class="wrap">
  <div class="section-heading reveal"><div><div class="eyebrow">{{ de ? 'VON DER QUELLE BIS ZUM MARKT' : 'FROM SOURCE TO MARKET' }}</div><h2 id="journey-heading">{{ de ? 'Komplexe Wege.' : 'Complex journeys.' }}<br><span>{{ de ? 'Ein klarer Prozess.' : 'One clear process.' }}</span></h2></div><p>{{ de ? 'Wir verbinden Menschen, Produkte und Anforderungen – Schritt für Schritt.' : 'Connecting people, products and requirements. Every step of the way.' }}</p></div>
  <div class="journey-stage" :class="['stage-'+active, {'is-paused': paused}]">
   <div class="journey-stage-header"><span>{{ de ? 'IHR WEG ZUM MARKT' : 'YOUR ROUTE TO MARKET' }}</span><button class="motion-control" @click="paused = !paused" :aria-pressed="paused">{{ paused ? (de ? 'Animation starten' : 'Play animation') : (de ? 'Animation pausieren' : 'Pause animation') }}</button></div>
   <div class="journey-scenes" role="tablist" :aria-label="de ? 'Phasen des Markteintritts' : 'Market entry stages'">
    <button v-for="(step,index) in steps" :key="index" class="journey-step" role="tab" :id="'step-'+index" :aria-selected="active === index" :tabindex="active === index ? 0 : -1" aria-controls="journey-description" :class="{selected:active === index,completed:active > index}" @click="choose(index)" @keydown="onKey($event,index)">
     <span class="journey-illustration" :class="'scene-'+index" aria-hidden="true">
      <span class="journey-scene-image" :style="{backgroundPosition: (index * 100 / 3) + '% center'}"></span><span class="scene-motion-accent" :class="'accent-'+index">{{ index === 0 || index === 3 ? '+' : '✓' }}</span>
     </span>
     <span class="journey-step-label">{{ step.title }}</span><span class="journey-step-caption">{{ step.caption }}</span><span class="step-track"><i></i></span>
    </button>
   </div>
   <div class="journey-description" id="journey-description" role="tabpanel" :aria-labelledby="'step-'+active"><span class="journey-check" aria-hidden="true">✓</span><Transition name="description" mode="out-in"><p :key="active+'-'+de">{{ steps[active]?.description }}</p></Transition></div>
  </div>
 </div>
</section>
</template>
<script setup lang="ts">
const route = useRoute()
const de = computed(() => route.path.startsWith('/de'))
const active = ref(0)
const paused = ref(false)
const steps = computed(() => de.value ? [
 {title:'Geprüfte Beschaffung',caption:'MIT QUALITÄT BEGINNEN',description:'Wir identifizieren geeignete Lieferanten und koordinieren Spezifikationen, Zertifizierungen und die Produktdokumentation.'},
 {title:'Regulatorische Vorbereitung',caption:'MIT KLARHEIT PLANEN',description:'Dossiers, Registrierungen und lokale Anforderungen werden mit Ihren Partnern und den zuständigen Stellen abgestimmt.'},
 {title:'Koordinierte Lieferung',caption:'ÜBER GRENZEN HINWEG',description:'Wir verbinden Beschaffung und Logistik zu einer abgestimmten Lieferkette für Ihre Zielregion.'},
 {title:'Langfristige Partnerschaft',caption:'GEMEINSAM WACHSEN',description:'Lokales Marktverständnis und verlässliche Beziehungen bilden die Grundlage für Ihre nachhaltige Marktpräsenz.'}
] : [
 {title:'Verified sourcing',caption:'START WITH QUALITY',description:'We identify suitable suppliers and coordinate specifications, certifications and product documentation.'},
 {title:'Regulatory preparation',caption:'PLAN WITH CLARITY',description:'Dossiers, registrations and local requirements are coordinated with your partners and the relevant authorities.'},
 {title:'Coordinated delivery',caption:'MOVE ACROSS BORDERS',description:'We connect sourcing and logistics into a coordinated supply chain for your target region.'},
 {title:'Lasting partnership',caption:'GROW TOGETHER',description:'Local market understanding and reliable relationships lay the foundation for a sustainable market presence.'}
])
function choose(index:number) { active.value=index; paused.value=true }
function onKey(event:KeyboardEvent,index:number) {
 const next=event.key==='ArrowRight' ? (index+1)%4 : event.key==='ArrowLeft' ? (index+3)%4 : event.key==='Home' ? 0 : event.key==='End' ? 3 : -1
 if(next < 0)return
 event.preventDefault(); choose(next); document.getElementById('step-'+next)?.focus()
}
let timer: ReturnType<typeof setInterval> | undefined
let motion: MediaQueryList | undefined
const setMotion = () => { if(motion?.matches) paused.value=true }
onMounted(() => {
 motion=window.matchMedia('(prefers-reduced-motion: reduce)');setMotion();motion.addEventListener('change',setMotion)
 timer=setInterval(() => {if(!paused.value && !document.hidden) active.value=(active.value+1)%4},4500)
})
onBeforeUnmount(() => {clearInterval(timer);motion?.removeEventListener('change',setMotion)})
</script>
