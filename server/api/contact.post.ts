import { toWebRequest } from 'h3'
import { handleContact } from '../utils/contact.mjs'
export default defineEventHandler(event => {
 const bindings = event.context.cloudflare?.env ?? event.context._platform?.cloudflare?.env ?? {}
 return handleContact(toWebRequest(event), {
  BREVO_API_KEY: bindings.BREVO_API_KEY || process.env.BREVO_API_KEY,
  BREVO_SENDER_EMAIL: bindings.BREVO_SENDER_EMAIL || process.env.BREVO_SENDER_EMAIL,
  CONTACT_TO_EMAIL: bindings.CONTACT_TO_EMAIL || process.env.CONTACT_TO_EMAIL,
 })
})
