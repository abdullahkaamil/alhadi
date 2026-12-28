<template>
  <section id="contact" class="contact enquiry-section" aria-labelledby="contact-heading">
    <div class="wrap enquiry-grid">
      <div class="enquiry-copy">
        <div class="eyebrow">{{ de ? 'GEMEINSAM VORANKOMMEN' : 'LET’S MOVE FORWARD, TOGETHER' }}</div>
        <h2 id="contact-heading">
          {{ de ? 'Ihr nächster Markt.' : 'Your next market.' }}<br>
          <span>{{ de ? 'Unser gemeinsames Ziel.' : 'Our shared ambition.' }}</span>
        </h2>
        <p>
          {{
            de
              ? 'Erzählen Sie uns von Ihrem Vorhaben. Wir unterstützen Sie bei Beschaffung, Eigenmarken und Markteintritt.'
              : 'Tell us what you’re working on. We can help with sourcing, private labelling and your next market.'
          }}
        </p>
        <address class="enquiry-contact">
          <a href="mailto:info@alhadipharma.com">info@alhadipharma.com</a>
          <a href="tel:+49611029234">+49 611 029234</a>
          <span>Ostendstr., Berlin, {{ de ? 'Deutschland' : 'Germany' }}</span>
        </address>
        <div class="enquiry-signoff">
          <span aria-hidden="true">+</span>
          {{ de ? 'Globale Perspektive. Persönlicher Kontakt.' : 'Global perspective. A personal connection.' }}
        </div>
      </div>

      <form class="enquiry-form" @submit.prevent="submit" :aria-busy="sending">
        <div class="form-heading">
          <h3>{{ de ? 'Lassen Sie uns ins Gespräch kommen.' : 'Let’s start a conversation.' }}</h3>
          <span>{{ de ? '* Pflichtfelder' : '* Required fields' }}</span>
        </div>
        <div class="form-row">
          <div class="form-field">
            <label for="contact-name">{{ de ? 'Ihr Name' : 'Your name' }} <span aria-hidden="true">*</span></label>
            <input
              id="contact-name"
              v-model="form.name"
              name="name"
              autocomplete="name"
              required
              maxlength="100"
              :disabled="sending"
            >
          </div>
          <div class="form-field">
            <label for="contact-email">{{ de ? 'E-Mail-Adresse' : 'Email address' }} <span aria-hidden="true">*</span></label>
            <input
              id="contact-email"
              v-model="form.email"
              name="email"
              type="email"
              autocomplete="email"
              required
              maxlength="254"
              :disabled="sending"
            >
          </div>
        </div>
        <div class="form-row">
          <div class="form-field">
            <label for="contact-company">
              {{ de ? 'Unternehmen' : 'Company' }} <small>{{ de ? '(optional)' : '(optional)' }}</small>
            </label>
            <input
              id="contact-company"
              v-model="form.company"
              name="company"
              autocomplete="organization"
              maxlength="120"
              :disabled="sending"
            >
          </div>
          <div class="form-field">
            <label for="contact-service">{{ de ? 'Wobei können wir helfen?' : 'How can we help?' }}</label>
            <div class="select-wrap" :class="{ highlighted: topicPulse }">
              <select id="contact-service" v-model="form.service" name="service" :disabled="sending">
                <option value="general">{{ de ? 'Allgemeine Anfrage' : 'General enquiry' }}</option>
                <option value="market">{{ de ? 'Markteintritt & Beschaffung' : 'Market entry & sourcing' }}</option>
                <option value="label">{{ de ? 'Europäische Eigenmarken' : 'European private labelling' }}</option>
                <option value="regulatory">{{ de ? 'Regulatory Affairs' : 'Regulatory affairs' }}</option>
              </select>
            </div>
          </div>
        </div>
        <div class="form-field">
          <div class="field-label-row">
            <label for="contact-message">{{ de ? 'Ihre Nachricht' : 'Your message' }} <span aria-hidden="true">*</span></label>
            <span v-if="form.message.length > 0 && form.message.trim().length < 10" class="field-hint">
              {{ de ? 'Mindestens 10 Zeichen' : 'At least 10 characters' }}
            </span>
          </div>
          <textarea
            id="contact-message"
            v-model="form.message"
            name="message"
            required
            minlength="10"
            maxlength="5000"
            rows="5"
            :disabled="sending"
            :placeholder="
              de
                ? 'Beschreiben Sie Ihr Produkt, Ihren Zielmarkt oder Ihr Vorhaben …'
                : 'Tell us about your product, target market or project …'
            "
          ></textarea>
        </div>
        <div class="form-trap" aria-hidden="true">
          <label for="contact-website">Website</label>
          <input
            id="contact-website"
            v-model="form.website"
            type="text"
            name="website"
            tabindex="-1"
            autocomplete="off"
          >
        </div>
        <p class="enquiry-privacy">
          {{
            de
              ? 'Wir verwenden Ihre Angaben ausschließlich zur Beantwortung Ihrer Anfrage.'
              : 'We’ll use your details solely to respond to this enquiry.'
          }}
        </p>
        <p v-if="status === 'success'" class="form-feedback success" role="status">
          {{
            de
              ? 'Vielen Dank! Ihre Nachricht wurde übermittelt. Unser Team meldet sich bei Ihnen.'
              : 'Thank you! Your enquiry has been submitted. Our team will be in touch.'
          }}
        </p>
        <p v-if="status === 'error'" class="form-feedback error" role="alert">
          {{ errorText }} <a href="mailto:info@alhadipharma.com">info@alhadipharma.com</a>
        </p>
        <button class="button enquiry-submit" type="submit" :disabled="sending">
          <span v-if="sending" class="form-spinner" aria-hidden="true"></span>
          {{
            sending
              ? de
                ? 'Wird gesendet …'
                : 'Sending …'
              : de
                ? 'Anfrage senden'
                : 'Send enquiry'
          }}
        </button>
      </form>
    </div>
  </section>
</template>

<script setup lang="ts">
const route = useRoute()
const de = computed(() => route.path.startsWith('/de'))
// Keep an unfinished enquiry when visitors change language; never persist it to disk.
const form = useState('contact-draft', () => ({
  name: '',
  email: '',
  company: '',
  service: 'general',
  message: '',
  website: ''
}))
const sending = useState('contact-sending', () => false)
const status = useState<'idle' | 'success' | 'error'>('contact-status', () => 'idle')
const errorCode = useState('contact-error', () => '')
const requestId = useState('contact-request-id', () => '')
const topicPulse = useState('contact-topic-pulse', () => false)

const errorText = computed(() =>
  errorCode.value === 'rate_limited'
    ? de.value
      ? 'Bitte versuchen Sie es in 15 Minuten erneut oder schreiben Sie uns direkt an'
      : 'Please try again in 15 minutes, or email us directly at'
    : errorCode.value === 'invalid_fields'
      ? de.value
        ? 'Bitte prüfen Sie Ihre Angaben und versuchen Sie es erneut. Sie erreichen uns auch unter'
        : 'Please check your details and try again. You can also reach us at'
      : de.value
        ? 'Ihre Nachricht konnte gerade nicht gesendet werden. Bitte versuchen Sie es später erneut oder schreiben Sie uns an'
        : 'We couldn’t send your message just now. Please try again later or email us at'
)

async function submit() {
  if (sending.value) return
  sending.value = true
  status.value = 'idle'
  requestId.value ||= crypto.randomUUID()
  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ ...form.value, locale: de.value ? 'de' : 'en', requestId: requestId.value }),
      signal: AbortSignal.timeout(18000)
    })
    const result = await response.json()
    if (!response.ok || result.ok !== true || result.code !== 'sent') {
      errorCode.value = result.code || 'delivery_failed'
      status.value = 'error'
      return
    }
    status.value = 'success'
    form.value = { name: '', email: '', company: '', service: 'general', message: '', website: '' }
    requestId.value = ''
  } catch {
    errorCode.value = 'delivery_failed'
    status.value = 'error'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.enquiry-section {
  padding: 96px 0;
  background: #edf6f1;
}
.enquiry-grid {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 85px;
  align-items: start;
}
.enquiry-copy {
  padding-top: 15px;
}
.enquiry-copy h2 {
  margin-top: 22px;
  font-size: 41px;
  line-height: 1.3;
}
.enquiry-copy h2 span {
  color: #249c93;
}
.enquiry-copy > p {
  font-size: 16px;
  line-height: 1.9;
  color: #60796f;
  max-width: 380px;
  margin-top: 24px;
}
.enquiry-contact {
  font-style: normal;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
  margin-top: 31px;
  font-size: 16px;
}
.enquiry-contact > a:first-child {
  font-size: 19px;
  font-weight: 550;
  color: #0f5260;
  letter-spacing: -0.3px;
}
.enquiry-contact a:hover {
  text-decoration: underline;
  text-underline-offset: 4px;
}
.enquiry-contact > span {
  font-size: 14px;
  color: #60796f;
}
.enquiry-signoff {
  border-top: 1px solid #cfdfd5;
  padding-top: 24px;
  margin-top: 35px;
  font-size: 12px;
  color: #59796d;
  display: flex;
  gap: 10px;
  align-items: center;
}
.enquiry-signoff > span {
  font-size: 27px;
  color: #2bab96;
  line-height: 1;
}
.enquiry-form {
  border: 1px solid #d6e5dc;
  border-radius: 14px;
  background: #fffffffa;
  padding: 36px;
  position: relative;
  box-shadow: 0 16px 46px #0734560b;
}
.form-heading {
  margin-bottom: 26px;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;
  flex-wrap: wrap;
}
.form-heading h3 {
  font-size: 22px;
  letter-spacing: -0.6px;
  line-height: 1.4;
}
.form-heading > span {
  font-size: 12px;
  color: #6b8078;
}
.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}
.form-field {
  margin-bottom: 20px;
  min-width: 0;
}
.field-label-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 10px;
}
.field-hint {
  font-size: 11px;
  color: #1c857a;
}
.form-field label {
  display: block;
  font-size: 14px;
  font-weight: 550;
  margin-bottom: 7px;
}
.form-field label > span {
  color: #338978;
}
.form-field small {
  font-size: 12px;
  color: #7a8a82;
  font-weight: 400;
}
.form-field input,
.form-field select,
.form-field textarea {
  font: 400 16px/1.5 var(--font);
  width: 100%;
  max-width: 100%;
  border: 1px solid #c8d9cf;
  border-radius: 7px;
  color: #14394b;
  background: #fbfdfb;
  padding: 11px 12px;
  min-height: 47px;
  outline-offset: 3px;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;
}
.form-field input:focus,
.form-field select:focus,
.form-field textarea:focus {
  outline: 2px solid #2cbab1;
  outline-offset: 2px;
  border-color: #30a795;
  background: #fff;
}
.select-wrap.highlighted select {
  border-color: #2cbab1;
  box-shadow: 0 0 0 3px #2cbab130;
  background: #f3fbf8;
}
.form-field textarea {
  resize: vertical;
  min-height: 135px;
}
.form-field textarea::placeholder {
  font-size: 14px;
  color: #86978d;
}
.select-wrap {
  position: relative;
}
.select-wrap:after {
  content: '';
  position: absolute;
  right: 15px;
  top: 18px;
  height: 7px;
  width: 7px;
  transform: rotate(45deg);
  border-right: 1.5px solid #497c6d;
  border-bottom: 1.5px solid #497c6d;
  pointer-events: none;
}
.form-field select {
  appearance: none;
  padding-right: 34px;
  font-size: 14px;
}
.enquiry-privacy {
  font-size: 12px;
  line-height: 1.7;
  color: #76897e;
  margin-bottom: 20px;
}
.enquiry-submit {
  width: 100%;
  gap: 10px;
}
.enquiry-submit:disabled {
  opacity: 0.7;
  cursor: wait;
  transform: none;
}
.form-field :disabled {
  opacity: 0.65;
}
.form-feedback {
  padding: 13px 15px;
  border-radius: 6px;
  font-size: 14px;
  line-height: 1.7;
  margin-bottom: 20px;
  overflow-wrap: anywhere;
}
.form-feedback.success {
  background: #e8f7ed;
  color: #216b4b;
  border: 1px solid #c5e5d0;
}
.form-feedback.error {
  background: #fff3ec;
  color: #864c32;
  border: 1px solid #eed9c9;
}
.form-feedback a {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.form-trap {
  position: absolute !important;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  pointer-events: none;
}
.form-spinner {
  width: 15px;
  height: 15px;
  border-radius: 50%;
  border: 2px solid #ffffff50;
  border-top-color: white;
  animation: contact-spin 0.8s linear infinite;
}
@keyframes contact-spin {
  to {
    transform: rotate(360deg);
  }
}
@media (max-width: 1100px) {
  .enquiry-grid {
    gap: 45px;
  }
  .enquiry-copy h2 {
    font-size: 35px;
  }
  .enquiry-form {
    padding: 26px;
  }
  .form-row {
    gap: 14px;
  }
  .form-field label {
    font-size: 13px;
  }
}
@media (max-width: 760px) {
  .enquiry-section {
    padding: 65px 0;
  }
  .enquiry-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .enquiry-copy {
    padding-top: 0;
  }
  .enquiry-copy h2 {
    font-size: 34px;
  }
  .enquiry-copy > p {
    max-width: 450px;
  }
  .enquiry-signoff {
    margin-top: 24px;
    padding-top: 20px;
  }
  .enquiry-form {
    padding: 23px 20px;
  }
  .form-heading h3 {
    font-size: 22px;
  }
  .form-row {
    grid-template-columns: 1fr;
    gap: 0;
  }
  .form-field label {
    font-size: 14px;
  }
  .form-field select {
    font-size: 16px;
  }
  .enquiry-contact > a:first-child {
    font-size: 20px;
  }
}
</style>
