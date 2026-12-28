<template>
  <section id="faq" class="faq section" aria-labelledby="faq-heading">
    <div class="wrap faq-grid">
      <div class="faq-intro reveal">
        <div class="eyebrow">{{ de ? 'HÄUFIGE FRAGEN' : 'FREQUENTLY ASKED QUESTIONS' }}</div>
        <h2 id="faq-heading">
          {{ de ? 'Klare Antworten.' : 'Clear answers.' }}<br>
          <span>{{ de ? 'Verlässliche Standards.' : 'Reliable standards.' }}</span>
        </h2>
        <p>
          {{
            de
              ? 'Wichtige Details zu Zertifizierungen, europäischen Eigenmarken, Dossiers und unseren Zielmärkten.'
              : 'Key details on GMP certifications, European private labelling, regulatory dossiers and our target regions.'
          }}
        </p>
        <a class="text-link faq-cta" href="#contact">
          {{ de ? 'Eine individuelle Frage stellen' : 'Ask about your specific project' }}
        </a>
      </div>

      <div class="faq-list reveal">
        <details
          v-for="(item, index) in items"
          :key="item.question"
          class="faq-item"
          :open="index === 0"
        >
          <summary class="faq-question">
            <span>{{ item.question }}</span>
            <span class="faq-icon" aria-hidden="true"></span>
          </summary>
          <div class="faq-answer">
            <p>{{ item.answer }}</p>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { faqs } from '~/data/seo'

const route = useRoute()
const de = computed(() => route.path.replace(/\/$/, '') === '/de')
const items = computed(() => faqs[de.value ? 'de' : 'en'])
</script>

<style scoped>
.faq {
  background: #fff;
  border-top: 1px solid var(--line);
}
.faq-grid {
  display: grid;
  grid-template-columns: 0.85fr 1.15fr;
  gap: 80px;
  align-items: start;
}
.faq-intro h2 span {
  color: #249c93;
}
.faq-intro p {
  margin-top: 22px;
  font-size: 16px;
  line-height: 1.85;
  color: var(--muted);
  max-width: 390px;
}
.faq-cta {
  margin-top: 24px;
}
.faq-list {
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.faq-item {
  border: 1px solid #dbe9e3;
  border-radius: 12px;
  background: #f9fcfb;
  transition: border-color 0.25s, background 0.25s, box-shadow 0.25s;
}
.faq-item[open] {
  background: #fff;
  border-color: #b7dad0;
  box-shadow: 0 10px 30px #0734560a;
}
.faq-question {
  list-style: none;
  cursor: pointer;
  padding: 21px 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  font-family: 'Manrope', var(--font);
  font-size: 17px;
  font-weight: 600;
  line-height: 1.45;
  color: var(--navy);
}
.faq-question::-webkit-details-marker {
  display: none;
}
.faq-question:hover {
  color: #126d68;
}
.faq-icon {
  position: relative;
  width: 24px;
  height: 24px;
  flex-shrink: 0;
  border-radius: 50%;
  background: #e6f4ee;
  transition: background 0.2s, transform 0.25s;
}
.faq-icon::before,
.faq-icon::after {
  content: '';
  position: absolute;
  left: 50%;
  top: 50%;
  width: 10px;
  height: 1.8px;
  background: #1a8d83;
  border-radius: 2px;
  transform: translate(-50%, -50%);
  transition: transform 0.25s, opacity 0.2s;
}
.faq-icon::after {
  transform: translate(-50%, -50%) rotate(90deg);
}
.faq-item[open] .faq-icon {
  background: #2cbab1;
}
.faq-item[open] .faq-icon::before {
  background: #fff;
}
.faq-item[open] .faq-icon::after {
  background: #fff;
  transform: translate(-50%, -50%) rotate(0deg);
  opacity: 0;
}
.faq-answer {
  padding: 0 24px 22px;
}
.faq-answer p {
  font-size: 15px;
  line-height: 1.85;
  color: var(--muted);
}

@media (max-width: 1100px) {
  .faq-grid {
    gap: 48px;
  }
}
@media (max-width: 760px) {
  .faq-grid {
    grid-template-columns: 1fr;
    gap: 32px;
  }
  .faq-question {
    padding: 18px 18px;
    font-size: 16px;
  }
  .faq-answer {
    padding: 0 18px 18px;
  }
}
</style>
