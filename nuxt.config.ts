export default defineNuxtConfig({
  compatibilityDate: '2026-12-17',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css', '~/assets/css/persian.css'],
  nitro: { prerender: { routes: ['/', '/de/', '/fa/'] } },
  app: {
    head: {
      meta: [
        { name: 'theme-color', content: '#073456' },
        { name: 'robots', content: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
        { name: 'author', content: 'ALHADI PHARMA' },
        { name: 'format-detection', content: 'telephone=no' },
        { name: 'geo.region', content: 'DE-HH' },
        { name: 'geo.placename', content: 'Hamburg' }
      ],
      link: [
        { rel: 'icon', href: '/assets/brand-mark.svg?v=20261229', type: 'image/svg+xml' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@500;600;700&family=Vazirmatn:wght@400;500;600;700&display=swap'
        }
      ]
    }
  }
})
