<template>
  <div class="reach-scene" :class="['region-' + region, { 'scene-paused': paused }]" role="region" :aria-label="ui('Handelsrouten von Afghanistan nach ', 'Trade routes from Afghanistan to ') + regionName">
    <div class="reach-scene-frame">
      <img src="/assets/market-coordinator.png" :alt="ui('3D-Koordinator des Pharmahandels mit Lieferverbindungen von Afghanistan nach Europa, in die USA, nach Zentralasien, Südasien und in den Nahen Osten', '3D pharmaceutical trade coordinator beside a globe illustrating supply connections from Afghanistan to Europe, the USA, Central Asia, South Asia and the Middle East')" width="1024" height="1024" loading="lazy">
    </div>
    <svg class="reach-connections" viewBox="0 0 600 600" fill="none" aria-hidden="true">
      <path v-for="(node, key) in destinations" :key="key" class="route-base" :d="node.path" />
      <path :key="region" class="route-active" :d="destinations[region].path" />
      <g class="origin-node"><circle cx="94" cy="118" r="10" fill="#073456"/><circle cx="94" cy="118" r="4" fill="#7dd5c4"/></g>
      <g class="destination-node" :style="{ transform: 'translate(' + destinations[region].x + 'px,' + destinations[region].y + 'px)' }">
        <circle class="destination-halo" r="17"/><circle r="8" fill="#e6fff6"/><circle r="4" fill="#2cbab1"/>
      </g>
    </svg>
    <span class="reach-scene-label origin-label"><span class="label-medical" aria-hidden="true">+</span>{{ ui('Afghanistan', 'Afghanistan') }}</span>
    <button v-for="(node, key) in destinations" :key="key" type="button" class="reach-scene-label region-label" :class="[key + '-label', { selected: region === key }]" :aria-pressed="region === key" @click="$emit('select', key)">{{ ui(node.de, node.en) }}</button>
    <span class="reach-scene-caption">{{ ui('MENSCHEN VERBINDEN. MÄRKTE ERSCHLIESSEN.', 'CONNECTING PEOPLE. OPENING MARKETS.') }}</span>
  </div>
</template>
<script setup lang="ts">
const { ui } = useSiteLanguage()
type Region = 'europe' | 'usa' | 'central' | 'south' | 'middle'
const props = defineProps<{ locale: 'en' | 'de' | 'fa'; region: Region; paused: boolean }>()
defineEmits<{ (e: 'select', region: Region): void }>()
const destinations = {
  europe: { en: 'Europe', de: 'Europa', x: 310, y: 65, path: 'M94 118Q173 4 310 65' },
  usa: { en: 'USA', de: 'USA', x: 510, y: 153, path: 'M94 118Q349 -4 510 153' },
  central: { en: 'Central Asia', de: 'Zentralasien', x: 498, y: 485, path: 'M94 118Q573 93 498 485' },
  south: { en: 'South Asia', de: 'Südasien', x: 300, y: 535, path: 'M94 118Q490 290 300 535' },
  middle: { en: 'Middle East', de: 'Naher Osten', x: 129, y: 480, path: 'M94 118Q8 324 129 480' }
} as const
const regionName = computed(() => ui(destinations[props.region].de, destinations[props.region].en))
</script>
<style scoped>
.reach-scene {
  width: 100%;
  aspect-ratio: 1;
  position: relative;
  min-width: 0;
  isolation: isolate;
}
.reach-scene-frame {
  position: absolute;
  inset: 14% 7% 13%;
  border-radius: 24px;
  background: #edf6f1;
  overflow: hidden;
  box-shadow: 0 25px 55px #011b2d40;
  border: 1px solid #adc7bb70;
  z-index: 0;
}
.reach-scene-frame img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
  animation: coordinator-breathe 8s ease-in-out infinite;
}
.reach-connections {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  z-index: 1;
  pointer-events: none;
}
.route-base {
  stroke: #6bbfa544;
  stroke-width: 1;
  stroke-dasharray: 3 8;
}
.route-active {
  stroke: #7dd5c4;
  stroke-width: 2.3;
  stroke-linecap: round;
  stroke-dasharray: 3 8;
  animation: market-route-flow 12s linear infinite;
  filter: drop-shadow(0 0 3px #8ee4c650);
}
.destination-node {
  transition: transform 0.7s ease;
}
.destination-halo {
  fill: #7dd5c420;
  stroke: #7dd5c4;
  stroke-width: 0.7;
  transform-box: fill-box;
  transform-origin: center;
  animation: destination-pulse 4s ease-in-out infinite;
}
.reach-scene-label {
  position: absolute;
  z-index: 2;
  line-height: 1.4;
  white-space: nowrap;
  border: 1px solid #507e8c;
  border-radius: 22px;
  padding: 8px 14px;
  background: #0a3551ed;
  color: #c5dfdf;
  font-size: 11px;
  font-weight: 550;
  box-shadow: 0 5px 16px #06273b22;
  transition: background 0.35s, color 0.35s, border-color 0.35s, transform 0.35s, box-shadow 0.35s;
}
.region-label {
  cursor: pointer;
}
.region-label:hover {
  background: #134a6b;
  color: #fff;
  border-color: #7dd5c4;
  transform: translateY(-2px);
}
.origin-label {
  left: 1%;
  top: 13%;
  display: flex;
  align-items: center;
  gap: 7px;
  color: #073456;
  background: #e4f8ef;
  border-color: #c5eddb;
}
.label-medical {
  font-size: 20px;
  line-height: 0.7;
  color: #269f8d;
}
.europe-label { top: 5%; left: 43%; }
.usa-label { top: 22%; right: 0; }
.central-label { bottom: 17%; right: 0; }
.south-label { bottom: 8%; left: 42%; }
.middle-label {
  bottom: 16%;
  left: 0;
}
.region-label.selected {
  background: #7dd5c4;
  color: #073456;
  border-color: #a1e8d8;
  transform: translateY(-3px);
  box-shadow: 0 10px 24px #041d2e55;
}
.reach-scene-caption {
  position: absolute;
  bottom: 2%;
  left: 0;
  right: 0;
  text-align: center;
  letter-spacing: 1.4px;
  font-size: 9px;
  color: #9fc4c6;
}
.scene-paused * {
  animation-play-state: paused !important;
}
@keyframes coordinator-breathe {
  0%,
  100% {
    transform: scale(1.015) translateY(0);
  }
  50% {
    transform: scale(1.04) translateY(-4px);
  }
}
@keyframes market-route-flow {
  to {
    stroke-dashoffset: -110;
  }
}
@keyframes destination-pulse {
  0%,
  100% {
    opacity: 0.4;
    scale: 0.8;
  }
  50% {
    opacity: 1;
    scale: 1.2;
  }
}
@media (max-width: 1100px) {
  .reach-scene-label {
    font-size: 10px;
    padding: 7px 11px;
  }
  .reach-scene-caption {
    font-size: 8px;
    letter-spacing: 1px;
  }
}
@media (max-width: 760px) {
  .reach-scene {
    max-width: 440px;
    margin: 10px auto 0;
  }
  .reach-scene-label {
    font-size: 11px;
    padding: 7px 11px;
  }
  .reach-scene-caption {
    font-size: 8px;
    letter-spacing: 0.7px;
  }
  .central-label {
    right: 0;
  }
  .south-label {
    right: auto;
  }
  .middle-label {
    left: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    transition: none !important;
  }
}
</style>
