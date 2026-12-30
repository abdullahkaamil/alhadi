<template>
  <section id="process" class="journey section" aria-labelledby="journey-heading">
    <div class="wrap">
      <div class="section-heading reveal">
        <div>
          <div class="eyebrow">{{ ui('VON DER QUELLE BIS ZUM MARKT', 'FROM SOURCE TO MARKET') }}</div>
          <h2 id="journey-heading">
            {{ ui('Komplexe Wege.', 'Complex journeys.') }}<br>
            <span>{{ ui('Ein klarer Prozess.', 'One clear process.') }}</span>
          </h2>
        </div>
        <p>
          {{
            ui('Wir verbinden Menschen, Produkte und Anforderungen – Schritt für Schritt.', 'Connecting people, products and requirements. Every step of the way.')
          }}
        </p>
      </div>
      <div class="journey-stage" :class="['stage-' + active, { 'is-paused': paused }]">
        <div class="journey-stage-header">
          <span>{{ ui('IHR WEG ZUM MARKT', 'YOUR ROUTE TO MARKET') }}</span>
          <button
            type="button"
            class="motion-control"
            @click="paused = !paused"
            :aria-pressed="paused"
          >
            {{
              paused
                ? ui('Animation starten', 'Play animation')
                : ui('Animation pausieren', 'Pause animation')
            }}
          </button>
        </div>
        <div
          class="journey-scenes"
          role="tablist"
          :aria-label="ui('Phasen des Markteintritts', 'Market entry stages')"
        >
          <button
            v-for="(step, index) in steps"
            :key="index"
            type="button"
            class="journey-step"
            role="tab"
            :id="'step-' + index"
            :aria-selected="active === index"
            :tabindex="active === index ? 0 : -1"
            :aria-controls="'journey-panel-' + index"
            :class="{ selected: active === index, completed: active > index }"
            @click="choose(index)"
            @keydown="onKey($event, index)"
          >
            <span class="journey-step-num" aria-hidden="true">0{{ index + 1 }}</span>
            <span class="journey-illustration" :class="'scene-' + index" aria-hidden="true">
              <span
                class="journey-scene-image"
                :style="{ backgroundPosition: (index * 100) / 3 + '% center' }"
              ></span>
              <span class="scene-motion-accent" :class="'accent-' + index">
                {{ index === 0 || index === 3 ? '+' : '✓' }}
              </span>
            </span>
            <span class="journey-step-label">{{ step.title }}</span>
            <span class="journey-step-caption">{{ step.caption }}</span>
            <span class="step-track"><i></i></span>
          </button>
        </div>
        <div class="journey-panels">
          <div
            v-for="(step, index) in steps"
            :key="index"
            v-show="active === index"
            class="journey-description"
            :id="'journey-panel-' + index"
            role="tabpanel"
            :aria-labelledby="'step-' + index"
            :hidden="active !== index"
          >
            <span class="journey-check" aria-hidden="true">✓</span>
            <p>
              <strong class="journey-desc-title">{{ step.title }}:</strong> {{ step.description }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { locale, isFa, ui, localizeData } = useSiteLanguage()
const route = useRoute()
const de = computed(() => route.path.startsWith('/de'))
const active = ref(0)
const paused = ref(false)
const steps = computed(() => localizeData(
  de.value
    ? [
        {
          title: 'Geprüfte Beschaffung',
          caption: 'MIT QUALITÄT BEGINNEN',
          description:
            'Wir identifizieren geeignete WHO-GMP- und EU-GMP-Lieferanten und koordinieren Spezifikationen, Zertifizierungen und Produktdokumentation.'
        },
        {
          title: 'Regulatorische Vorbereitung',
          caption: 'MIT KLARHEIT PLANEN',
          description:
            'CTD-/ACTD-Dossiers, Produktregistrierungen und lokale Anforderungen werden mit Ihren Partnern und den zuständigen Gesundheitsministerien abgestimmt.'
        },
        {
          title: 'Koordinierte Lieferung',
          caption: 'ÜBER GRENZEN HINWEG',
          description:
            'Wir verbinden Beschaffung, chargenspezifische Analysezertifikate und Logistik zu einer abgestimmten Lieferkette für Ihre Zielregion.'
        },
        {
          title: 'Langfristige Partnerschaft',
          caption: 'GEMEINSAM WACHSEN',
          description:
            'Lokales Marktverständnis und verlässliche Beziehungen bilden die Grundlage für Ihre nachhaltige Marktpräsenz.'
        }
      ]
    : [
        {
          title: 'Verified sourcing',
          caption: 'START WITH QUALITY',
          description:
            'We identify qualified WHO-GMP and EU-GMP suppliers and coordinate specifications, certifications and product documentation.'
        },
        {
          title: 'Regulatory preparation',
          caption: 'PLAN WITH CLARITY',
          description:
            'CTD and ACTD dossiers, product registrations and local requirements are coordinated with your partners and relevant Ministries of Health.'
        },
        {
          title: 'Coordinated delivery',
          caption: 'MOVE ACROSS BORDERS',
          description:
            'We connect sourcing, batch-specific Certificates of Analysis and logistics into a coordinated supply chain for your target region.'
        },
        {
          title: 'Lasting partnership',
          caption: 'GROW TOGETHER',
          description:
            'Local market understanding and reliable relationships lay the foundation for a sustainable market presence.'
        }
      ]
))
function choose(index: number) {
  active.value = index
  paused.value = true
}
function onKey(event: KeyboardEvent, index: number) {
  const next =
    event.key === (isFa.value ? 'ArrowLeft' : 'ArrowRight')
      ? (index + 1) % 4
      : event.key === (isFa.value ? 'ArrowRight' : 'ArrowLeft')
        ? (index + 3) % 4
        : event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? 3
            : -1
  if (next < 0) return
  event.preventDefault()
  choose(next)
  document.getElementById('step-' + next)?.focus()
}
let timer: ReturnType<typeof setInterval> | undefined
let motion: MediaQueryList | undefined
const setMotion = () => {
  if (motion?.matches) paused.value = true
}
onMounted(() => {
  motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  setMotion()
  motion.addEventListener('change', setMotion)
  timer = setInterval(() => {
    if (!paused.value && !document.hidden) active.value = (active.value + 1) % 4
  }, 4500)
})
onBeforeUnmount(() => {
  clearInterval(timer)
  motion?.removeEventListener('change', setMotion)
})
</script>
