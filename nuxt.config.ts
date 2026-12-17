export default defineNuxtConfig({
  compatibilityDate: '2026-12-17',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  nitro: { prerender: { routes: ['/', '/de/'] } },
  app: { head: { meta: [{ name: 'theme-color', content: '#073456' }], link: [{ rel: 'icon', href: '/assets/brand.svg', type: 'image/svg+xml' }] } },
})
