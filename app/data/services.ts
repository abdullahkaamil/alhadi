import { persianData } from '~/utils/persian'
const primaryServices = {
  en: {
    market: {
      title: 'Market entry & global sourcing',
      intro: "Turn regional opportunity into a clear route to market. We identify local partners, source from verified manufacturers and develop the commercial strategy for the CIS region and Afghanistan.",
      tags: ['WHO-GMP / EU-GMP Facilities', 'Batch-specific CoA', 'Local distributor network'],
      items: [
        'Market intelligence and go-to-market strategy for the CIS region and Afghanistan.',
        'Identification of reliable local partners and verified global suppliers.',
        'Sourcing from facilities with WHO-GMP, EU-GMP or equivalent certifications, supported by batch-specific Certificates of Analysis.',
        'Coordination across commercial, regulatory and supply chain requirements.'
      ]
    },
    label: {
      title: 'European private labelling',
      intro: "Bring your supplement brand to life with European manufacturing partners. We coordinate formulation, production in certified facilities, packaging design, artwork and delivery, from the first concept to the finished product.",
      tags: ['Contract manufacturing', 'Food supplements', 'Your own brand'],
      items: [
        'Formulation and product development coordination with EU-based CDMOs.',
        'Capsules, powders and effervescent tablets.',
        'Packaging design, compliant artwork and private label packaging coordination.',
        'Commercial pricing, production coordination and delivery support.'
      ]
    },
    regulatory: {
      title: 'Regulatory affairs & compliance',
      intro: 'Practical regulatory support to help prepare your products for market.',
      tags: ['CTD / ACTD Dossiers', 'Ministries of Health', 'GxP Compliance'],
      items: [
        'Compilation and submission coordination for CTD and ACTD dossiers.',
        'Liaison with local Ministries of Health.',
        'Product registration and renewal coordination.',
        'Support with local import requirements and GxP compliance.'
      ]
    }
  },
  de: {
    market: {
      title: 'Markteintritt & globale Beschaffung',
      intro: "Wir machen aus regionalen Chancen einen klaren Weg in den Markt. Wir identifizieren lokale Partner, beschaffen bei geprüften Herstellern und entwickeln die Handelsstrategie für die GUS-Region und Afghanistan.",
      tags: ['WHO-GMP-/EU-GMP-Betriebe', 'Chargenspezifisches CoA', 'Lokales Vertriebsnetz'],
      items: [
        'Marktanalysen und Markteintrittsstrategien für die GUS-Region und Afghanistan.',
        'Auswahl zuverlässiger lokaler Partner und geprüfter globaler Lieferanten.',
        'Beschaffung bei Betrieben mit WHO-GMP-, EU-GMP- oder gleichwertiger Zertifizierung, unterstützt durch chargenspezifische Analysezertifikate.',
        'Koordination kaufmännischer, regulatorischer und logistischer Anforderungen.'
      ]
    },
    label: {
      title: 'Europäische Eigenmarken',
      intro: "Verwirklichen Sie Ihre Supplement-Marke mit europäischen Fertigungspartnern. Wir koordinieren Rezepturentwicklung, Produktion in zertifizierten Betrieben, Verpackungsdesign, Artwork und Lieferung – von der ersten Idee bis zum fertigen Produkt.",
      tags: ['Auftragsfertigung', 'Nahrungsergänzungsmittel', 'Ihre eigene Marke'],
      items: [
        'Koordination von Rezeptur und Produktentwicklung mit europäischen CDMOs.',
        'Kapseln, Pulver und Brausetabletten.',
        'Koordination von Verpackungsdesign, konformem Artwork und Eigenmarkenverpackungen.',
        'Unterstützung bei Preisgestaltung, Produktionskoordination und Lieferung.'
      ]
    },
    regulatory: {
      title: 'Regulatory Affairs & Compliance',
      intro: 'Praxisnahe regulatorische Unterstützung für Ihre Markteinführung.',
      tags: ['CTD-/ACTD-Dossiers', 'Gesundheitsministerien', 'GxP-Compliance'],
      items: [
        'Koordination der Zusammenstellung und Einreichung von CTD- und ACTD-Dossiers.',
        'Abstimmung mit lokalen Gesundheitsministerien.',
        'Koordination von Produktregistrierungen und Verlängerungen.',
        'Unterstützung bei lokalen Importanforderungen und GxP-Compliance.'
      ]
    }
  }
}

const primaryRegions = {
  en: {
    europe: {"label": "Europe", "title": "European manufacturing connections.", "markets": ["German subsidiary", "Certified manufacturers", "Private labelling"], "description": "Our German subsidiary connects our Afghanistan-based network with European manufacturers for sourcing, private labelling and coordinated delivery."},
    usa: {"label": "USA", "title": "Connections across the Atlantic.", "markets": ["USA subsidiary", "Trade coordination", "Supplier relationships"], "description": "Our USA subsidiary supports supplier relationships and commercial coordination, connecting American partners with our Afghanistan-based network and target markets."},
    central: {
      label: 'Central Asia',
      title: 'Access through understanding.',
      markets: ['CIS Region', 'Market Intelligence', 'Regulatory Liaison'],
      description:
        'Market intelligence, partner identification and regulatory coordination to help manufacturers navigate the CIS region and build a sustainable presence.'
    },
    south: {
      label: 'South Asia',
      title: 'Strong connections at the source.',
      markets: ['India', 'Bangladesh', 'Pakistan', 'Afghanistan'],
      description:
        'Connecting manufacturing networks in India, Bangladesh and Pakistan with regional demand. Our experience in Afghanistan brings practical distribution knowledge to every partnership.'
    },
    middle: {
      label: 'Middle East',
      title: 'A bridge to new opportunities.',
      markets: ['Verified Sourcing', 'Market Entry', 'Supply Chain'],
      description:
        'Connecting verified global suppliers with emerging markets in the Middle East, with support across sourcing, market entry planning and supply chain coordination.'
    }
  },
  de: {
    europe: {"label": "Europa", "title": "Verbindungen zur europäischen Fertigung.", "markets": ["Deutsche Tochtergesellschaft", "Zertifizierte Hersteller", "Eigenmarken"], "description": "Unsere deutsche Tochtergesellschaft verbindet unser Netzwerk mit Sitz in Afghanistan mit europäischen Herstellern für Beschaffung, Eigenmarken und koordinierte Lieferung."},
    usa: {"label": "USA", "title": "Verbindungen über den Atlantik.", "markets": ["US-Tochtergesellschaft", "Handelskoordination", "Lieferantenbeziehungen"], "description": "Unsere US-Tochtergesellschaft unterstützt Lieferantenbeziehungen und die kaufmännische Koordination und verbindet amerikanische Partner mit unserem Netzwerk in Afghanistan und unseren Zielmärkten."},
    central: {
      label: 'Zentralasien',
      title: 'Zugang durch Verständnis.',
      markets: ['GUS-Region', 'Marktanalysen', 'Regulatorik'],
      description:
        'Marktanalysen, Partnerauswahl und regulatorische Koordination helfen Herstellern, sich in der GUS-Region zu orientieren und nachhaltig Fuß zu fassen.'
    },
    south: {
      label: 'Südasien',
      title: 'Starke Verbindungen an der Quelle.',
      markets: ['Indien', 'Bangladesch', 'Pakistan', 'Afghanistan'],
      description:
        'Wir verbinden Fertigungsnetzwerke in Indien, Bangladesch und Pakistan mit regionaler Nachfrage. Unsere Erfahrung in Afghanistan bringt praxisnahes Vertriebswissen in jede Partnerschaft.'
    },
    middle: {
      label: 'Naher Osten',
      title: 'Eine Brücke zu neuen Chancen.',
      markets: ['Geprüfte Beschaffung', 'Markteintritt', 'Lieferkette'],
      description:
        'Wir verbinden geprüfte globale Lieferanten mit aufstrebenden Märkten im Nahen Osten und unterstützen bei Beschaffung, Markteintrittsplanung und Lieferkettenkoordination.'
    }
  }
}

export const services = { ...primaryServices, fa: persianData(primaryServices.en) }
export const regions = { ...primaryRegions, fa: persianData(primaryRegions.en) }
