# ALHADI PHARMA

Nuxt 4 / Vue 3 landing page. English is served at `/`; German at `/de/`.
The language switch preserves the current section and unfinished contact draft.
Both language routes are prerendered with localized metadata and hreflang links.

## Development

```sh
npm ci
npm run dev
```

For local mail configuration, copy `.env.example` to `.env`. Never commit real
credentials. See [Brevo setup](BREVO-SETUP.md) for activation steps.

## Production

```sh
npm run build
node --test tests/contact.test.mjs tests/worker.test.mjs
node tests/check-generated.mjs
```

The build prepares `dist/client` (Nuxt pages/assets) and `dist/server/index.js`
(the Cloudflare Worker contact endpoint). Deploy the complete `dist` artifact
through Sites. `.openai/hosting.json` preserves the hosted Site identity.
`npm run generate` produces frontend files only and does not package the API.

To preview the complete built Worker locally without sending email:

```sh
node scripts/preview-worker.mjs
```

## Content

- `app/data/copy.json`: bilingual landing-page copy.
- `app/data/services.ts`: bilingual services and regions.
- `app/components/ContactForm.vue`: bilingual enquiry form and submission states.
- `server/utils/contact.mjs`: shared validation, abuse checks and Brevo delivery.
- `server/api/contact.post.ts`: Nuxt development/alternative-host server adapter.
- `scripts/prepare-worker.mjs`: packages Nuxt output and the shared edge handler.
- `BREVO-SETUP.md`: required server secrets and sender verification.
- `ASSET-NOTES.md`: generated illustration assets and prompts.

Enquiries go to `info@alhadipharma.com`; visitors are not added to marketing lists.
The API key is server-only, and messages are not retained in an app database.
The checked framework versions are Nuxt 4.2.2, Vue 3.5.24 and Vue Router 4.6.3.
Use the committed lockfile with `npm ci` to reproduce this build.
