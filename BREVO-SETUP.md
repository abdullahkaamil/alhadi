# Brevo contact form setup

The contact form sends a single transactional enquiry email to
**info@alhadipharma.com**. It does not subscribe visitors to marketing lists.
The visitor's email is Reply-To; your verified company address is the sender.

## Activate sending

1. Create your Brevo account and enable transactional email.
2. Add and verify `info@alhadipharma.com` as a sender in Brevo. Complete any
   domain authentication or account activation Brevo requests.
3. Create a Brevo **API key**, not an SMTP password.
4. Add `BREVO_API_KEY` as a **secret environment variable** on the hosted Site.
   Do not use a `NUXT_PUBLIC_` prefix. Do not put a real key in this repository.
5. The Site already has `BREVO_SENDER_EMAIL` and `CONTACT_TO_EMAIL` set to
   `info@alhadipharma.com`. If you verify a different sender, update
   `BREVO_SENDER_EMAIL` accordingly. Redeploy after changing hosted variables.
6. Submit a real test enquiry after activation and check your inbox and Brevo's
   transactional email logs. This has not been tested with a live account yet.

While the API key is absent, the endpoint returns 503. The form preserves the
visitor's text and offers the company email address; it never claims to have
sent an enquiry that Brevo has not accepted. A success means provider acceptance,
not a guarantee of inbox delivery.

## Local development

Copy `.env.example` to `.env` and set your credentials locally. Local environment
files are ignored by Git. Run `npm run dev`. Without credentials, development is suitable for testing validation and the
unavailable state. `npm run build` produces the Cloudflare Worker for deployment.

## Hosting and checks

Nuxt prerenders English and German into `dist/client`. A Cloudflare Worker at
`dist/server/index.js` serves the assets and handles `/api/contact` using the
same shared controller as Nuxt's development server endpoint. The API key is read at request time on the server.

Run `node --test tests/contact.test.mjs`, `npm run build`, then
`node tests/check-generated.mjs`. API tests use a mocked Brevo transport: no real
messages are sent. Tests cover validation, escaped email HTML, the fixed
recipient/sender, Reply-To, missing configuration, provider failures and throttling.

The endpoint limits body size, uses a honeypot, checks request origin, and applies
an in-memory per-edge-instance limit of five requests per 15 minutes using a
short-lived hash of the Cloudflare client address. This is basic abuse protection,
not a globally shared rate limit. Requests have a Brevo idempotency key to reduce
duplicate sends on retries. Enquiry bodies and API keys are not logged or stored
in an application database.

References: https://developers.brevo.com/reference/send-transac-email
