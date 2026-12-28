<template>
  <section class="partnership section" aria-labelledby="partnership-heading">
    <div class="wrap partnership-grid">
      <div class="partnership-art reveal">
        <div class="partnership-dots"></div>
        <img
          src="/assets/pharma-partnership.png?v=hands-2"
          :alt="
            de
              ? 'ALHADI PHARMA Expertin für pharmazeutische Beschaffung und internationaler Handelspartner beim Handschlag für globalen Marktzugang'
              : 'ALHADI PHARMA pharmaceutical supply specialist and international trade partner shaking hands, representing trusted global market access partnerships'
          "
          width="1536"
          height="1024"
          loading="lazy"
        >
        <div class="float-label label-quality">
          <span aria-hidden="true">✓</span>{{ de ? 'Qualität verbindet.' : 'Connected by quality.' }}
        </div>
        <div class="float-label label-trust">
          <span aria-hidden="true">+</span>{{ de ? 'Vertrauen schafft Zugang.' : 'Trust opens markets.' }}
        </div>
        <div class="floating-capsule" aria-hidden="true"></div>
      </div>
      <div class="partnership-copy reveal">
        <div class="eyebrow">{{ de ? 'MENSCHEN MACHEN DEN UNTERSCHIED' : 'PEOPLE MAKE THE DIFFERENCE' }}</div>
        <h2 id="partnership-heading">
          {{ de ? 'Starke Verbindungen.' : 'Good connections.' }}<br>
          <span>{{ de ? 'Gemeinsam mehr erreichen.' : 'Even better partnerships.' }}</span>
        </h2>
        <p>
          {{
            de
              ? 'Hinter jeder Lieferung stehen Menschen. Wir arbeiten eng mit Herstellern, lokalen Partnern und regulatorischen Ansprechpartnern zusammen, damit aus Chancen verlässliche Lösungen werden.'
              : 'Behind every shipment are people. We work closely with manufacturers, local partners and regulatory contacts to turn opportunities into reliable solutions.'
          }}
        </p>
        <p>
          {{
            de
              ? 'Von Ihrem ersten Gespräch bis zum nächsten Markt: Wir begleiten Sie mit Erfahrung, Transparenz und persönlichem Engagement.'
              : 'From your first conversation to your next market, we bring experience, transparency and a personal commitment to your progress.'
          }}
        </p>
        <a class="button" href="#contact">{{ de ? 'Eine Partnerschaft beginnen' : 'Start a partnership' }}</a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const route = useRoute()
const de = computed(() => route.path.startsWith('/de'))
</script>
