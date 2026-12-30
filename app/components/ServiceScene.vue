<template>
 <div class="service-art service-scene" :class="['service-scene-'+kind, { 'scene-paused': paused }]" aria-hidden="true">
  <div class="service-character" :style="{backgroundPosition: position+'% center'}"></div>
  <template v-if="kind === 'market'">
   <svg class="service-links" viewBox="0 0 360 280" fill="none"><path d="M46 69Q180 9 311 81M46 69Q30 174 96 217M311 81Q348 168 276 225"/><circle cx="46" cy="69" r="5"/><circle cx="311" cy="81" r="5"/></svg>
   <span class="scene-tag scene-tag-top"><i>+</i>{{ ui('Lokale Partner', 'Local partners') }}</span>
   <span class="scene-tag scene-tag-bottom"><i>✓</i>{{ ui('Gemeinsam vorankommen', 'Moving forward together') }}</span>
  </template>
  <template v-else-if="kind === 'label'">
   <div class="brand-swatch"><span>{{ ui('IHRE MARKE', 'YOUR BRAND') }}</span><div><i></i><i></i><i></i></div></div>
   <span class="scene-capsule capsule-one"></span><span class="scene-capsule capsule-two"></span>
   <span class="scene-tag scene-tag-bottom"><i>+</i>{{ ui('In Europa entwickelt', 'Developed in Europe') }}</span>
  </template>
  <template v-else>
   <span class="scene-tag scene-tag-top dossier-tag">CTD / ACTD</span>
   <div class="dossier-checklist"><span><i>✓</i>{{ ui('Dossier', 'Dossier') }}</span><span><i>✓</i>{{ ui('Prüfung', 'Review') }}</span><span><i>✓</i>{{ ui('Registrierung', 'Registration') }}</span></div>
  </template>
 </div>
</template>
<script setup lang="ts">
const { locale, isFa, ui, localizeData } = useSiteLanguage()
const props = defineProps<{kind:'market'|'label'|'regulatory';locale:'en'|'de'|'fa';paused:boolean}>()
const de = computed(() => props.locale === 'de')
const position = computed(() => props.kind === 'market' ? 100 : props.kind === 'label' ? 0 : 100/3)
</script>
<style scoped>
.service-scene{height:285px;background:#edf6f1;border:1px solid #dfece5;isolation:isolate;overflow:hidden}.service-character{position:absolute;inset:2px 12px 0;width:80%;max-width:245px;margin-inline:auto;background-image:url('/assets/pharma-journey.png');background-size:400% auto;background-repeat:no-repeat;mix-blend-mode:darken;transform-origin:50% 80%;animation:character-breathe 7s ease-in-out infinite;z-index:1}.service-scene-market .service-character{inset:12px 15px 6px;animation-delay:-2s}.service-scene-regulatory .service-character{animation-delay:-4s}.scene-tag{position:absolute;display:flex;align-items:center;gap:8px;line-height:1.3;font-size:11px;font-weight:500;letter-spacing:0;background:#ffffffed;border:1px solid #dcece2;border-radius:7px;box-shadow:0 6px 16px #163c3010;padding:9px 12px;z-index:3;white-space:nowrap}.scene-tag i{font-style:normal;color:#239b8c;font-size:17px;line-height:1}.scene-tag-top{left:15px;top:17px;animation:tag-float 6s ease-in-out infinite}.scene-tag-bottom{right:13px;bottom:15px;animation:tag-float 6s ease-in-out infinite reverse}.service-links{position:absolute;inset:0;width:100%;height:100%;z-index:0}.service-links path{stroke:#59b8a4;stroke-width:1;stroke-dasharray:3 7;animation:connection-flow 12s linear infinite}.service-links circle{fill:#4db5a0;animation:node-breathe 3s ease-in-out infinite}.brand-swatch{position:absolute;right:13px;top:22px;z-index:3;background:white;border:1px solid #d4e5da;border-radius:6px;box-shadow:0 7px 17px #24573e14;padding:10px 12px;transform:rotate(5deg);animation:swatch-turn 7s ease-in-out infinite}.brand-swatch>span{display:block;font-size:8px;letter-spacing:1.1px;font-weight:600;margin-bottom:8px}.brand-swatch>div{display:flex;gap:4px}.brand-swatch i{height:17px;width:17px;border-radius:4px;background:#073456}.brand-swatch i:nth-child(2){background:#2cbab1}.brand-swatch i:nth-child(3){background:#dceee4}.scene-capsule{width:17px;height:40px;border-radius:12px;background:linear-gradient(#2cbab1 48%,#fff 48% 53%,#e0eae3 53%);border:1px solid #bbd5c7;position:absolute;z-index:2;right:30px;bottom:69px;transform:rotate(30deg);box-shadow:2px 4px 5px #1c4b3210;animation:capsule-lift 6s ease-in-out infinite}.capsule-two{right:56px;bottom:57px;animation-delay:-3s;transform:rotate(60deg)}.dossier-tag{left:auto;right:14px;top:18px;font-size:10px;letter-spacing:.8px}.dossier-checklist{position:absolute;bottom:14px;left:13px;z-index:3;padding:10px 13px;background:#ffffffef;border:1px solid #d8e9de;border-radius:8px;box-shadow:0 7px 16px #12412c14}.dossier-checklist>span{display:flex;align-items:center;gap:8px;font-size:10px;line-height:1.9}.dossier-checklist i{font-style:normal;color:#229e87;animation:check-reveal 7s ease-in-out infinite}.dossier-checklist>span:nth-child(2) i{animation-delay:.7s}.dossier-checklist>span:nth-child(3) i{animation-delay:1.4s}.scene-paused *{animation-play-state:paused!important}@keyframes character-breathe{0%,100%{transform:translateY(3px) rotate(-.5deg)}50%{transform:translateY(-5px) rotate(.5deg)}}@keyframes tag-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}@keyframes connection-flow{to{stroke-dashoffset:-100}}@keyframes node-breathe{0%,100%{opacity:.5}50%{opacity:1}}@keyframes swatch-turn{0%,100%{transform:translateY(0) rotate(5deg)}50%{transform:translateY(-5px) rotate(-2deg)}}@keyframes capsule-lift{0%,100%{translate:0 0}50%{translate:0 -9px}}@keyframes check-reveal{0%,14%,100%{opacity:.3;scale:.8}28%,82%{opacity:1;scale:1}}
@media(max-width:1100px) and (min-width:761px){.service-scene{height:250px}.scene-tag{font-size:9px;padding:8px 9px;gap:5px}.brand-swatch{right:9px;padding:9px}.service-character{inset:0 2px}.dossier-checklist{padding:8px 10px}}
@media(max-width:760px){.service-scene{height:auto;aspect-ratio:1.25}.service-character{inset:0 20px}.service-scene-market .service-character{inset:6px 27px 0}.scene-tag{font-size:12px}.brand-swatch>span{font-size:10px}.brand-swatch i{height:21px;width:21px}.dossier-checklist>span{font-size:11px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}.dossier-checklist i{opacity:1}}
</style>
