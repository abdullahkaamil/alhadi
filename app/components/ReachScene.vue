<template>
 <div class="reach-scene" :class="['region-'+region, {'scene-paused':paused}]" role="img" :aria-label="de ? '3D-Illustration eines Pharma-Handelskoordinators mit Lieferverbindungen zwischen Deutschland und der Region '+regionName : '3D pharmaceutical trade coordinator with supply connections from Germany to '+regionName">
  <div class="reach-scene-frame"><img src="/assets/market-coordinator.png" alt="" width="1024" height="1024" loading="lazy"></div>
  <svg class="reach-connections" viewBox="0 0 600 600" fill="none" aria-hidden="true">
   <path class="route-base" d="M94 118Q349 -4 510 153M94 118Q573 93 498 485M94 118Q8 324 129 480"/>
   <path :key="region" class="route-active" :d="routePath"/>
   <g class="origin-node"><circle cx="94" cy="118" r="10" fill="#073456"/><circle cx="94" cy="118" r="4" fill="#7dd5c4"/></g>
   <g class="destination-node" :style="{transform: 'translate('+destination.x+'px,'+destination.y+'px)'}"><circle class="destination-halo" r="17"/><circle r="8" fill="#e6fff6"/><circle r="4" fill="#2cbab1"/></g>
  </svg>
  <span class="reach-scene-label origin-label"><span class="label-medical">+</span>{{ de ? 'Deutschland' : 'Germany' }}</span>
  <span class="reach-scene-label region-label central-label" :class="{selected:region==='central'}">{{ de ? 'Zentralasien' : 'Central Asia' }}</span>
  <span class="reach-scene-label region-label south-label" :class="{selected:region==='south'}">{{ de ? 'Südasien' : 'South Asia' }}</span>
  <span class="reach-scene-label region-label middle-label" :class="{selected:region==='middle'}">{{ de ? 'Naher Osten' : 'Middle East' }}</span>
  <span class="reach-scene-caption">{{ de ? 'MENSCHEN VERBINDEN. MÄRKTE ERSCHLIESSEN.' : 'CONNECTING PEOPLE. OPENING MARKETS.' }}</span>
 </div>
</template>
<script setup lang="ts">
const props=defineProps<{locale:'en'|'de';region:'central'|'south'|'middle';paused:boolean}>()
const de=computed(() => props.locale==='de')
const routePath=computed(() => ({central:'M94 118Q349 -4 510 153',south:'M94 118Q573 93 498 485',middle:'M94 118Q8 324 129 480'})[props.region])
const destination=computed(() => ({central:{x:510,y:153},south:{x:498,y:485},middle:{x:129,y:480}})[props.region])
const regionName=computed(() => ({central:de.value?'Zentralasien':'Central Asia',south:de.value?'Südasien':'South Asia',middle:de.value?'Naher Osten':'Middle East'})[props.region])
</script>
<style scoped>
.reach-scene{width:100%;aspect-ratio:1;position:relative;min-width:0;isolation:isolate}.reach-scene-frame{position:absolute;inset:14% 7% 13%;border-radius:24px;background:#edf6f1;overflow:hidden;box-shadow:0 25px 55px #011b2d40;border:1px solid #adc7bb70;z-index:0}.reach-scene-frame img{display:block;width:100%;height:100%;object-fit:contain;animation:coordinator-breathe 8s ease-in-out infinite}.reach-connections{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:1;pointer-events:none}.route-base{stroke:#6bbfa544;stroke-width:1;stroke-dasharray:3 8}.route-active{stroke:#7dd5c4;stroke-width:2.3;stroke-linecap:round;stroke-dasharray:3 8;animation:market-route-flow 12s linear infinite;filter:drop-shadow(0 0 3px #8ee4c650)}.destination-node{transition:transform .7s ease}.destination-halo{fill:#7dd5c420;stroke:#7dd5c4;stroke-width:.7;transform-box:fill-box;transform-origin:center;animation:destination-pulse 4s ease-in-out infinite}.reach-scene-label{position:absolute;z-index:2;line-height:1.4;white-space:nowrap;border:1px solid #507e8c;border-radius:22px;padding:8px 14px;background:#0a3551ed;color:#c5dfdf;font-size:11px;box-shadow:0 5px 16px #06273b22;transition:background .5s,color .5s,border .5s,translate .5s}.origin-label{left:1%;top:13%;display:flex;align-items:center;gap:7px;color:#073456;background:#e4f8ef;border-color:#c5eddb}.label-medical{font-size:20px;line-height:.7;color:#269f8d}.central-label{top:22%;right:-2%}.south-label{bottom:15%;right:-1%}.middle-label{bottom:16%;left:-1%}.region-label.selected{background:#7dd5c4;color:#073456;border-color:#a1e8d8;translate:0 -3px}.reach-scene-caption{position:absolute;bottom:2%;left:0;right:0;text-align:center;letter-spacing:1.4px;font-size:9px;color:#9fc4c6}.scene-paused *{animation-play-state:paused!important}@keyframes coordinator-breathe{0%,100%{transform:scale(1.015) translateY(0)}50%{transform:scale(1.04) translateY(-4px)}}@keyframes market-route-flow{to{stroke-dashoffset:-110}}@keyframes destination-pulse{0%,100%{opacity:.4;scale:.8}50%{opacity:1;scale:1.2}}
@media(max-width:1100px){.reach-scene-label{font-size:10px;padding:7px 11px}.reach-scene-caption{font-size:8px;letter-spacing:1px}}
@media(max-width:760px){.reach-scene{max-width:440px;margin:10px auto 0}.reach-scene-label{font-size:11px;padding:7px 11px}.reach-scene-caption{font-size:8px;letter-spacing:.7px}.central-label{right:0}.south-label{right:0}.middle-label{left:0}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
</style>
