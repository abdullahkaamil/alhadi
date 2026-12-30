<template>
  <div id="top">
    <a class="skip" href="#main">{{ t(1) }}</a>

    <div class="header-shell" :class="{ scrolled: isScrolled }">
      <header class="header">
        <a href="#top" class="brand" :aria-label="ui('ALHADI PHARMA Startseite', 'ALHADI PHARMA home')">
          <img
            src="/assets/brand.svg?v=20261229"
            alt="ALHADI"
            width="1614"
            height="324"
          >
        </a>
        <nav
          :aria-label="ui('Hauptnavigation', 'Main navigation')"
          id="navigation"
          :class="{ open: menuOpen }"
          @click="menuOpen = false"
        >
          <a href="#about" :class="{ active: activeSection === 'about' }">{{ t(2) }}</a>
          <a href="#products" :class="{ active: activeSection === 'products' }">{{ ui('Was wir tun', 'What we do') }}</a>
          <a href="#services" :class="{ active: activeSection === 'services' }">{{ t(3) }}</a>
          <a href="#reach" :class="{ active: activeSection === 'reach' }">{{ t(4) }}</a>
        </nav>
        <div class="language-switch" :aria-label="ui('Sprache', 'Language')">
          <NuxtLink
            :to="languageUrl('en')"
            :aria-current="locale === 'en' ? 'page' : undefined"
            lang="en"
            aria-label="English"
          >EN</NuxtLink>
          <NuxtLink
            :to="languageUrl('de')"
            :aria-current="isDe ? 'page' : undefined"
            lang="de"
            aria-label="Deutsch"
          >DE</NuxtLink>
          <NuxtLink :to="languageUrl('fa')" :aria-current="isFa ? 'page' : undefined" lang="fa" aria-label="فارسی">فارسی</NuxtLink>
        </div>
        <a class="button small" href="#contact">{{ t(5) }}</a>
        <button
          type="button"
          class="menu-toggle"
          :aria-label="menuOpen ? (ui('Menü schließen', 'Close menu')) : (ui('Menü öffnen', 'Open menu'))"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
          aria-controls="navigation"
        >
          <span></span><span></span>
        </button>
      </header>
    </div>

    <main id="main">
      <section class="hero wrap" aria-labelledby="hero-title">
        <div class="hero-copy">
          <div class="eyebrow"><span class="tiny-globe" aria-hidden="true">◎</span> {{ t(7) }}</div>
          <h1 id="hero-title">{{ t(8) }}<br><span>{{ t(9) }}</span></h1>
          <p>{{ t(10) }}</p>
          <div class="hero-actions">
            <a class="button" href="#services">{{ t(11) }}</a>
            <a class="text-link" href="#contact">{{ t(12) }}</a>
          </div>
          <div class="hero-footnote"><span class="mini-cross" aria-hidden="true">+</span> {{ t(14) }}</div>
        </div>

        <div
          class="hero-art"
          role="img"
          :aria-label="
            ui('Afghanistan als zentraler Knotenpunkt mit Handelsrouten nach Europa, in die USA, nach Zentralasien, Südasien und in den Nahen Osten', 'Afghanistan at the centre of trade routes connecting Europe, the USA, Central Asia, South Asia and the Middle East')
          "
        >
          <div class="art-top">{{ t(15) }}</div>
          <svg class="globe" viewBox="0 0 620 590" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <radialGradient id="sphere" cx=".35" cy=".28" r=".8">
                <stop stop-color="#fff" />
                <stop offset=".8" stop-color="#e4f3f0" />
                <stop offset="1" stop-color="#d4e9e5" />
              </radialGradient>
              <clipPath id="clip"><circle cx="320" cy="295" r="209" /></clipPath>
              <pattern id="dots" width="9" height="9" patternUnits="userSpaceOnUse">
                <circle cx="2" cy="2" r="1.3" fill="#72aaa2" />
              </pattern>
              <filter id="shadow">
                <feDropShadow dx="0" dy="18" stdDeviation="17" flood-color="#185b51" flood-opacity=".12" />
              </filter>
            </defs>
            <ellipse cx="322" cy="530" rx="164" ry="15" fill="#97c7be" opacity=".15" />
            <g filter="url(#shadow)"><circle cx="320" cy="295" r="209" fill="url(#sphere)" /></g>
            <g clip-path="url(#clip)" stroke="#9cbfb6" stroke-width=".7" opacity=".45">
              <ellipse cx="320" cy="295" rx="74" ry="209" />
              <ellipse cx="320" cy="295" rx="150" ry="209" />
              <ellipse cx="320" cy="295" rx="209" ry="80" />
              <ellipse cx="320" cy="295" rx="209" ry="150" />
              <path d="M111 295H529M320 86V504" />
            </g>
            <g clip-path="url(#clip)" fill="url(#dots)">
              <path d="m155 173 30-31 22 5 15 34 31 5 24-19 39 5 24-31 65 5 30 24 57 4 38 41-15 28-45-1-12 30-32 6-16 38-25-10-13-32-37-15-13-24-25 16-21-5-12-27-23 8-11-19-21 7-6-25-16 1-12-13Z" />
              <path d="m267 259 36-8 39 26 20 48-21 39-4 38-29 34-18-32 2-36-26-26-18-44Z" />
              <path d="m411 306 23-6 15 28-3 40-17-12-5-30ZM474 387l33-6 33 25-8 28-39 4-24-24Z" />
              <path d="m130 209 25 4 8 25-13 22-18-11-20 13-27-30Z" />
            </g>
            <g class="trade-routes" stroke="#23a99f" stroke-width="1.8" stroke-linecap="round">
              <path class="route" pathLength="240" d="M320 295Q303 207 263 196" />
              <path class="route delay" pathLength="240" d="M320 295Q242 188 174 260" />
              <path class="route delay2" pathLength="240" d="M320 295Q338 184 408 216" />
              <path class="route" style="animation-delay:1.2s" pathLength="240" d="M320 295Q409 270 431 346" />
              <path class="route" style="animation-delay:1.6s" pathLength="240" d="M320 295Q247 270 246 350" />
            </g>
            <g fill="#2cbab1" stroke="#fff" stroke-width="4">
              <circle cx="263" cy="196" r="7" />
              <circle cx="174" cy="260" r="7" />
              <circle cx="408" cy="216" r="7" />
              <circle cx="431" cy="346" r="7" />
              <circle cx="246" cy="350" r="7" />
            </g>
            <circle cx="320" cy="295" r="20" stroke="#2cbab1" opacity=".4" class="pulse" />
            <circle cx="320" cy="295" r="11" fill="#073456" stroke="#fff" stroke-width="4" />
            <g font-family="Arial,sans-serif" font-size="13" text-anchor="middle" fill="#073456">
              <rect x="174" y="149" width="112" height="36" rx="18" fill="white" />
              <text x="230" y="172">{{ ui('Europa', 'Europe') }}</text>
              <rect x="68" y="238" width="88" height="36" rx="18" fill="white" />
              <text x="112" y="261">{{ ui('USA', 'USA') }}</text>
              <rect x="421" y="199" width="132" height="36" rx="18" fill="white" />
              <text x="487" y="222">{{ t(17) }}</text>
              <rect x="421" y="365" width="122" height="36" rx="18" fill="white" />
              <text x="482" y="388">{{ t(18) }}</text>
              <rect x="168" y="374" width="138" height="36" rx="18" fill="white" />
              <text x="237" y="397">{{ t(19) }}</text>
              <rect x="255" y="314" width="130" height="36" rx="18" fill="#073456" />
              <text x="320" y="337" fill="white" font-weight="700">{{ ui('Afghanistan', 'Afghanistan') }}</text>
            </g>
            <g transform="translate(465 87) rotate(15)">
              <rect width="47" height="88" rx="23.5" fill="#073456" />
              <path d="M0 44h47v20.5a23.5 23.5 0 0 1-47 0Z" fill="#2cbab1" />
              <path d="M0 44h47" stroke="#eff8f5" stroke-width="3" />
            </g>
            <g transform="translate(108 371) rotate(-17)">
              <rect width="56" height="56" rx="17" fill="white" />
              <path d="M24 13h9v12h12v9H33v12h-9V34H12v-9h12Z" fill="#2cbab1" />
            </g>
          </svg>
          <div class="art-bottom"><span>{{ t(20) }}</span><span>{{ t(21) }}</span></div>
        </div>
      </section>

      <div class="sectors">
        <div class="wrap sector-inner">
          <span>{{ t(22) }}</span>
          <div>{{ t(23) }}</div>
          <span class="sector-plus" aria-hidden="true">+</span>
          <div>{{ t(24) }}</div>
          <span class="sector-plus" aria-hidden="true">+</span>
          <div>{{ t(25) }}</div>
        </div>
      </div>

      <section class="highlights" :aria-label="ui('Kennzahlen und Qualitätsstandards', 'Key credentials and standards')">
        <div class="wrap highlights-grid">
          <div v-for="item in highlights" :key="item.label" class="highlight-card">
            <span class="highlight-value">{{ item.value }}</span>
            <span class="highlight-label">{{ item.label }}</span>
          </div>
        </div>
      </section>

      <section id="about" class="about wrap section reveal">
        <div>
          <div class="eyebrow">{{ t(26) }}</div>
          <h2>{{ t(27) }}<br>{{ t(28) }}</h2>
        </div>
        <div class="about-copy">
          <p class="lead">{{ t(29) }}</p>
          <p>{{ t(30) }}</p>
          <p>{{ t(31) }}</p>
          <a class="text-link profile" href="/assets/alhadi-company-profile.docx" download>
            {{ t(32) }} <span>DOCX</span>
          </a>
        </div>
      </section>

      <ProductCategories />

      <section id="services" class="expertise section">
        <div class="wrap">
          <div class="section-heading reveal">
            <div>
              <div class="eyebrow">{{ t(34) }}</div>
              <h2>{{ t(35) }}<br>{{ t(36) }}</h2>
            </div>
            <div class="service-section-tools">
              <p>{{ t(37) }}</p>
              <button
                type="button"
                class="section-motion-toggle"
                :aria-pressed="servicesPaused"
                @click="servicesPaused = !servicesPaused"
              >
                {{
                  servicesPaused
                    ? ui('Animationen starten', 'Play animations')
                    : ui('Animationen pausieren', 'Pause animations')
                }}
              </button>
            </div>
          </div>

          <div class="service-grid">
            <article class="service reveal">
              <ServiceScene kind="market" :locale="locale" :paused="servicesPaused" />
              <h3>{{ t(41) }}<br>{{ t(42) }}</h3>
              <p>{{ t(43) }}</p>
              <ul class="service-tags" :aria-label="ui('Kernkompetenzen', 'Key capabilities')">
                <li v-for="tag in services[locale].market.tags" :key="tag">{{ tag }}</li>
              </ul>
              <button
                type="button"
                class="detail-button"
                @click="openService('market')"
                aria-haspopup="dialog"
              >
                {{ t(44) }} <span aria-hidden="true">+</span>
              </button>
            </article>

            <article class="service reveal">
              <ServiceScene kind="label" :locale="locale" :paused="servicesPaused" />
              <h3>{{ t(49) }}<br>{{ t(50) }}</h3>
              <p>{{ t(51) }}</p>
              <ul class="service-tags" :aria-label="ui('Kernkompetenzen', 'Key capabilities')">
                <li v-for="tag in services[locale].label.tags" :key="tag">{{ tag }}</li>
              </ul>
              <button
                type="button"
                class="detail-button"
                @click="openService('label')"
                aria-haspopup="dialog"
              >
                {{ t(52) }} <span aria-hidden="true">+</span>
              </button>
            </article>

            <article class="service reveal">
              <ServiceScene kind="regulatory" :locale="locale" :paused="servicesPaused" />
              <h3>{{ t(54) }}<br>{{ t(55) }}</h3>
              <p>{{ t(56) }}</p>
              <ul class="service-tags" :aria-label="ui('Kernkompetenzen', 'Key capabilities')">
                <li v-for="tag in services[locale].regulatory.tags" :key="tag">{{ tag }}</li>
              </ul>
              <button
                type="button"
                class="detail-button"
                @click="openService('regulatory')"
                aria-haspopup="dialog"
              >
                {{ t(57) }} <span aria-hidden="true">+</span>
              </button>
            </article>
          </div>
        </div>
      </section>

      <MarketJourney />

      <section id="reach" class="reach">
        <div class="wrap reach-grid">
          <div>
            <div class="eyebrow">{{ t(58) }}</div>
            <h2>{{ t(59) }}<br>{{ t(60) }}</h2>
            <p>{{ t(61) }}</p>
            <div class="region-tabs" role="tablist" :aria-label="ui('Unsere Regionen', 'Our regions')">
              <button
                v-for="key in regionKeys"
                :key="key"
                type="button"
                role="tab"
                :aria-controls="'region-panel-' + key"
                :id="'tab-' + key"
                @click="region = key"
                @keydown="onTabKey($event, key)"
                :aria-selected="region === key"
                :tabindex="region === key ? 0 : -1"
              >
                {{ regions[locale][key].label }}
              </button>
            </div>
            <div class="region-panels">
              <div
                v-for="key in regionKeys"
                :key="key"
                v-show="region === key"
                :id="'region-panel-' + key"
                class="region-panel"
                role="tabpanel"
                :aria-labelledby="'tab-' + key"
                :hidden="region !== key"
                tabindex="0"
              >
                <ul class="region-markets" :aria-label="regions[locale][key].label">
                  <li v-for="market in regions[locale][key].markets" :key="market">{{ market }}</li>
                </ul>
                <h3>{{ regions[locale][key].title }}</h3>
                <p>{{ regions[locale][key].description }}</p>
              </div>
            </div>
          </div>

          <div class="reach-scene-column">
            <ReachScene
              :locale="locale"
              :region="region"
              :paused="reachPaused"
              @select="region = $event"
            />
            <button
              type="button"
              class="section-motion-toggle reach-motion-toggle"
              :aria-pressed="reachPaused"
              @click="reachPaused = !reachPaused"
            >
              {{
                reachPaused
                  ? ui('Animation starten', 'Play animation')
                  : ui('Animation pausieren', 'Pause animation')
              }}
            </button>
          </div>
        </div>
      </section>

      <section class="story wrap section reveal">
        <div class="story-visual">
          <span class="story-year">2008</span>
          <div class="story-path"><span></span><span></span><span></span></div>
          <div class="story-caption">{{ t(70) }}<br>{{ t(71) }}</div>
          <span class="story-cross" aria-hidden="true">+</span>
        </div>
        <div>
          <div class="eyebrow">{{ t(72) }}</div>
          <h2>{{ t(73) }}<br>{{ t(74) }}</h2>
          <p>{{ t(75) }}</p>
          <p>{{ t(76) }}</p>
          <div class="values">
            <span>{{ t(77) }}</span>
            <span>{{ t(78) }}</span>
            <span>{{ t(79) }}</span>
          </div>
        </div>
      </section>

      <PartnershipScene />
      <ContactForm />
    </main>

    <footer class="site-footer">
      <div class="wrap footer-main">
        <div class="footer-brand">
          <a href="#top" :aria-label="ui('ALHADI PHARMA Startseite', 'ALHADI PHARMA home')">
            <img src="/assets/brand.svg?v=20261229" alt="ALHADI PHARMA" width="1614" height="324" loading="lazy">
          </a>
          <p class="footer-tagline">{{ t(87) }}</p>
          <p class="footer-summary">
            {{
              ui('Beratung mit Sitz in Afghanistan und Tochtergesellschaften in den USA und Deutschland für pharmazeutische Beschaffung, europäische Eigenmarken und Markteintritt in Zentralasien, Südasien und dem Nahen Osten.', 'Afghanistan-based consultancy with subsidiaries in the USA and Germany, supporting pharmaceutical sourcing, European private labelling and market entry across Central Asia, South Asia and the Middle East.')
            }}
          </p>
        </div>

        <div class="footer-col">
          <h4>{{ ui('Navigation', 'Navigation') }}</h4>
          <ul>
            <li><a href="#about">{{ t(2) }}</a></li>
            <li><a href="#products">{{ ui('Was wir tun', 'What we do') }}</a></li>
            <li><a href="#services">{{ t(3) }}</a></li>
            <li><a href="#process">{{ ui('Unser Prozess', 'Our process') }}</a></li>
            <li><a href="#reach">{{ t(4) }}</a></li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>{{ ui('Leistungen', 'Services') }}</h4>
          <ul>
            <li>
              <button type="button" class="footer-link-btn" @click="openService('market')">
                {{ services[locale].market.title }}
              </button>
            </li>
            <li>
              <button type="button" class="footer-link-btn" @click="openService('label')">
                {{ services[locale].label.title }}
              </button>
            </li>
            <li>
              <button type="button" class="footer-link-btn" @click="openService('regulatory')">
                {{ services[locale].regulatory.title }}
              </button>
            </li>
            <li>
              <a href="/assets/alhadi-company-profile.docx" download>
                {{ ui('Unternehmensprofil (DOCX)', 'Company profile (DOCX)') }}
              </a>
            </li>
          </ul>
        </div>

        <div class="footer-col">
          <h4>{{ t(91) }}</h4>
          <ul>
            <li><a href="mailto:info@alhadipharma.com">info@alhadipharma.com</a></li>
            <li><a href="tel:+491779250414">+49 177 9250414</a></li>
            <li><span>{{ isFa ? 'هامبورگ، ' : 'Hamburg, ' }}{{ ui('Deutschland', 'Germany') }}</span></li>
            <li class="footer-lang">
              <NuxtLink :to="languageUrl('en')" :aria-current="locale === 'en' ? 'page' : undefined" lang="en">English</NuxtLink>
              <span aria-hidden="true">·</span>
              <NuxtLink :to="languageUrl('de')" :aria-current="isDe ? 'page' : undefined" lang="de">Deutsch</NuxtLink>
              <span aria-hidden="true">·</span>
              <NuxtLink :to="languageUrl('fa')" :aria-current="isFa ? 'page' : undefined" lang="fa">فارسی</NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="wrap footer-bottom">
        <span>© {{ year }} ALHADI PHARMA · {{ ui('Alle Rechte vorbehalten', 'All rights reserved') }}</span>
        <div class="footer-bottom-links">
          <a href="#contact">{{ t(91) }}</a>
          <a href="#top" class="back-top">{{ ui('Nach oben ↑', 'Back to top ↑') }}</a>
        </div>
      </div>
    </footer>

    <dialog
      ref="serviceDialog"
      id="service-dialog"
      @click="onBackdrop"
      @close="activeService = null"
      aria-labelledby="dialog-title"
    >
      <button
        type="button"
        class="close-dialog"
        @click="serviceDialog?.close()"
        :aria-label="ui('Details schließen', 'Close details')"
      >×</button>
      <div class="eyebrow">{{ t(34) }}</div>
      <h2 id="dialog-title">{{ currentService?.title }}</h2>
      <p id="dialog-intro">{{ currentService?.intro }}</p>
      <ul v-if="currentService?.tags?.length" class="dialog-tags">
        <li v-for="tag in currentService.tags" :key="tag">{{ tag }}</li>
      </ul>
      <ul id="dialog-list" class="dialog-checklist">
        <li v-for="item in currentService?.items" :key="item">
          <span class="dialog-check" aria-hidden="true">✓</span>
          <span>{{ item }}</span>
        </li>
      </ul>
      <button type="button" class="button dialog-contact" @click="discussService">
        {{ t(93) }}
      </button>
    </dialog>
  </div>
</template>

<script setup lang="ts">
import copy from '~/data/copy.json'
import { services, regions } from '~/data/services'
import { SITE_URL, SITE_NAME, OG_IMAGE_URL, seoMeta, buildStructuredData } from '~/data/seo'

const route = useRoute()
const isDe = computed(() => route.path.replace(/\/$/, '') === '/de')
const { locale, isFa, ui, localizeData } = useSiteLanguage()
const t = (index: number) => copy[locale.value][index]
const languageUrl = (lang: string) => (lang === 'en' ? '/' : `/${lang}/`) + route.hash

const regionKeys = ['europe', 'usa', 'central', 'south', 'middle'] as const
const menuOpen = ref(false)
const isScrolled = ref(false)
const activeSection = ref<string>('')
const servicesPaused = ref(false)
const reachPaused = ref(false)
const region = ref<(typeof regionKeys)[number]>('central')
const serviceDialog = ref<HTMLDialogElement | null>(null)
const activeService = ref<'market' | 'label' | 'regulatory' | null>(null)
const currentService = computed(() => (activeService.value ? services[locale.value][activeService.value] : null))
const year = new Date().getFullYear()

const contactDraft = useState('contact-draft', () => ({
  name: '',
  email: '',
  company: '',
  service: 'general',
  message: '',
  website: ''
}))
const topicPulse = useState('contact-topic-pulse', () => false)

const highlights = computed(() => localizeData(
  isDe.value
    ? [
        { value: 'Seit 2008', label: 'Branchen- & Vertriebserfahrung' },
        { value: 'Hamburg, DE', label: 'Europäische Compliance & deutsche Tochtergesellschaft' },
        { value: 'WHO / EU-GMP', label: 'Geprüfte Hersteller & CoA-Dokumentation' },
        { value: '5 verbundene Märkte', label: 'Europa, USA, Zentralasien, Südasien & Naher Osten' }
      ]
    : [
        { value: 'Since 2008', label: 'Healthcare & distribution heritage' },
        { value: 'Hamburg, DE', label: 'European compliance & German subsidiary' },
        { value: 'WHO / EU-GMP', label: 'Verified facilities & batch CoAs' },
        { value: '5 Connected Markets', label: 'Europe, USA, Central Asia, South Asia & Middle East' }
      ]
))

function openService(key: 'market' | 'label' | 'regulatory') {
  activeService.value = key
  serviceDialog.value?.showModal()
}

function discussService() {
  if (activeService.value) {
    contactDraft.value.service = activeService.value
    topicPulse.value = true
    setTimeout(() => {
      topicPulse.value = false
    }, 1800)
  }
  serviceDialog.value?.close()
  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
  setTimeout(() => {
    document.getElementById('contact-name')?.focus({ preventScroll: true })
  }, 450)
}

function onBackdrop(event: MouseEvent) {
  if (event.target !== serviceDialog.value || !serviceDialog.value) return
  const rect = serviceDialog.value.getBoundingClientRect()
  if (
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom
  ) {
    serviceDialog.value.close()
  }
}

function onTabKey(event: KeyboardEvent, key: string) {
  const index = regionKeys.indexOf(key as (typeof regionKeys)[number])
  const next =
    event.key === (isFa.value ? 'ArrowLeft' : 'ArrowRight')
      ? (index + 1) % regionKeys.length
      : event.key === (isFa.value ? 'ArrowRight' : 'ArrowLeft')
        ? (index + regionKeys.length - 1) % regionKeys.length
        : event.key === 'Home'
          ? 0
          : event.key === 'End'
            ? regionKeys.length - 1
            : -1
  if (next < 0) return
  event.preventDefault()
  region.value = regionKeys[next]!
  document.getElementById('tab-' + region.value)?.focus()
}

useHead(() => {
  const meta = seoMeta[locale.value]
  const pageUrl = `${SITE_URL}${locale.value === 'en' ? '/' : `/${locale.value}/`}`
  const structuredData = buildStructuredData(locale.value)

  return {
    htmlAttrs: { lang: locale.value, dir: isFa.value ? 'rtl' : 'ltr' },
    title: meta.title,
    meta: [
      { name: 'description', content: meta.description },
      { name: 'keywords', content: meta.keywords.join(', ') },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: SITE_NAME },
      { property: 'og:title', content: meta.title },
      { property: 'og:description', content: meta.description },
      { property: 'og:url', content: pageUrl },
      { property: 'og:locale', content: meta.ogLocale },
      ...(['en', 'de', 'fa'] as const).filter(lang => lang !== locale.value).map(lang => ({ property: 'og:locale:alternate', content: seoMeta[lang].ogLocale })),
      { property: 'og:image', content: OG_IMAGE_URL },
      { property: 'og:image:width', content: '1536' },
      { property: 'og:image:height', content: '1024' },
      { property: 'og:image:alt', content: meta.ogImageAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: meta.title },
      { name: 'twitter:description', content: meta.description },
      { name: 'twitter:image', content: OG_IMAGE_URL },
      { name: 'twitter:image:alt', content: meta.ogImageAlt }
    ],
    link: [
      { rel: 'canonical', href: pageUrl },
      { rel: 'alternate', hreflang: 'en', href: `${SITE_URL}/` },
      { rel: 'alternate', hreflang: 'de', href: `${SITE_URL}/de/` },
      { rel: 'alternate', hreflang: 'fa', href: `${SITE_URL}/fa/` },
      { rel: 'alternate', hreflang: 'x-default', href: `${SITE_URL}/` }
    ],
    script: [
      {
        type: 'application/ld+json',
        key: 'ld-json-graph',
        innerHTML: JSON.stringify(structuredData)
      }
    ]
  }
})

let revealObserver: IntersectionObserver | undefined
let spyObserver: IntersectionObserver | undefined
const closeMenu = (event: KeyboardEvent) => {
  if (event.key === 'Escape') menuOpen.value = false
}
const onScroll = () => {
  isScrolled.value = window.scrollY > 18
}

onMounted(() => {
  document.addEventListener('keydown', closeMenu)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  spyObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) activeSection.value = entry.target.id
      }
    },
    { rootMargin: '-35% 0px -55% 0px' }
  )
  ;['about', 'products', 'services', 'reach'].forEach((id) => {
    const el = document.getElementById(id)
    if (el) spyObserver?.observe(el)
  })

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  revealObserver = new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
          revealObserver?.unobserve(entry.target)
        }
      }),
    { threshold: 0.12 }
  )
  document.querySelectorAll('.reveal').forEach((element) => {
    element.classList.add('observe')
    revealObserver?.observe(element)
  })
})

onBeforeUnmount(() => {
  revealObserver?.disconnect()
  spyObserver?.disconnect()
  document.removeEventListener('keydown', closeMenu)
  window.removeEventListener('scroll', onScroll)
})
</script>
