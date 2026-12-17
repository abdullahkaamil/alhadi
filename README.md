# ALHADI PHARMA

Nuxt 4 / Vue 3 landing page. English is served at `/`; German at `/de/`.
The header language switch preserves the current section. Both routes are
prerendered for static hosting with localized metadata and hreflang links.

## Development

```sh
npm ci
npm run dev
```

## Production

```sh
npm run generate
```

The deployable output is `.output/public`. Hosting identity and static output
configuration live in `.openai/hosting.json`.

## Content and motion

- `app/data/copy.json`: bilingual page copy.
- `app/data/services.ts`: bilingual service details and region descriptions.
- `app/components/MarketJourney.vue`: interactive, keyboard-accessible process
  animation with pause/play and reduced-motion support.
- `app/components/PartnershipScene.vue`: branded healthcare partnership scene.
- `app/assets/css/main.css`: responsive layout and motion styles.
- `public/assets/alhadi-company-profile.docx`: original English company profile.

Images are illustrative. No form sends visitor information. The contact action
uses the business phone number supplied by the owner.

The checked build uses Nuxt 4.2.2, Vue 3.5.24 and Vue Router 4.6.3.
Use the committed lockfile with `npm ci` to reproduce this build.
Run `node tests/check-generated.mjs` after generation to verify both routes.
