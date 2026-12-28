export const SITE_URL = 'https://alhadi-pharma.recep-8047.chatgpt.site'
export const SITE_NAME = 'ALHADI PHARMA'
export const LEGAL_NAME = 'ALHADI Pharmaceutical Marketing & Distribution'
export const CONTACT_EMAIL = 'info@alhadipharma.com'
export const CONTACT_PHONE = '+49 611 029234'
export const OG_IMAGE_URL = `${SITE_URL}/assets/pharma-partnership.png`
export const LOGO_URL = `${SITE_URL}/assets/brand.svg`

export type Locale = 'en' | 'de'

export interface FaqItem {
  question: string
  answer: string
}

export const seoMeta: Record<Locale, {
  title: string
  description: string
  keywords: string[]
  ogLocale: string
  ogLocaleAlternate: string
  ogImageAlt: string
  serviceCatalogName: string
}> = {
  en: {
    title: 'ALHADI PHARMA | Pharmaceutical Sourcing, EU Private Labelling & Market Entry',
    description:
      'Berlin, Germany-based pharmaceutical trade & market entry consultancy. WHO-GMP/EU-GMP sourcing, European CDMO private-label supplements & CTD/ACTD regulatory affairs across Central Asia (CIS), South Asia & the Middle East.',
    keywords: [
      'ALHADI PHARMA',
      'pharmaceutical sourcing Germany',
      'WHO-GMP pharmaceutical supplier',
      'EU-GMP pharmaceutical sourcing',
      'pharmaceutical market entry CIS',
      'Central Asia pharmaceutical market access',
      'Afghanistan pharmaceutical distribution',
      'South Asia pharma sourcing India Bangladesh Pakistan',
      'Middle East pharmaceutical supply chain',
      'European private label supplements',
      'EU CDMO food supplements',
      'private label nutraceuticals Europe',
      'effervescent tablets capsules powders private label',
      'pharmaceutical regulatory affairs consultancy',
      'CTD ACTD dossier compilation',
      'Ministry of Health product registration',
      'GxP compliance consulting',
      'batch-specific Certificate of Analysis CoA',
      'industrial chemicals sourcing Germany',
      'Berlin pharmaceutical trade consultancy'
    ],
    ogLocale: 'en_US',
    ogLocaleAlternate: 'de_DE',
    ogImageAlt: 'ALHADI PHARMA — Germany-based pharmaceutical sourcing, European private labelling and market entry consultancy',
    serviceCatalogName: 'Pharmaceutical Sourcing, European Private Labelling & Regulatory Affairs Services'
  },
  de: {
    title: 'ALHADI PHARMA | Pharmazeutische Beschaffung, EU-Eigenmarken & Markteintritt',
    description:
      'Beratung für Pharmahandel und Markteintritt mit Sitz in Berlin, Deutschland. WHO-GMP-/EU-GMP-Beschaffung, europäische CDMO-Eigenmarken für Supplements sowie CTD-/ACTD-Regulatory-Affairs für Zentralasien (GUS), Südasien & den Nahen Osten.',
    keywords: [
      'ALHADI PHARMA',
      'pharmazeutische Beschaffung Deutschland',
      'WHO-GMP EU-GMP Pharmalieferanten',
      'Pharma Markteintritt GUS',
      'Zentralasien Pharmamarkt Zugang',
      'Afghanistan Pharmavertrieb',
      'Südasien Pharma Beschaffung Indien Bangladesch Pakistan',
      'Naher Osten Pharma Lieferkette',
      'europäische Eigenmarken Nahrungsergänzungsmittel',
      'EU CDMO Nahrungsergänzung',
      'Private Label Nutraceuticals Europa',
      'Brausetabletten Kapseln Pulver Eigenmarke',
      'Regulatory Affairs Beratung Pharma',
      'CTD ACTD Dossier Erstellung',
      'Produktregistrierung Gesundheitsministerium',
      'GxP Compliance Beratung',
      'Analysezertifikat CoA chargenspezifisch',
      'Industriechemikalien Beschaffung Deutschland',
      'Pharma Handelsberatung Berlin'
    ],
    ogLocale: 'de_DE',
    ogLocaleAlternate: 'en_US',
    ogImageAlt: 'ALHADI PHARMA — Beratung aus Deutschland für pharmazeutische Beschaffung, europäische Eigenmarken und Markteintritt',
    serviceCatalogName: 'Leistungen für pharmazeutische Beschaffung, europäische Eigenmarken und Regulatory Affairs'
  }
}

export const faqs: Record<Locale, FaqItem[]> = {
  en: [
    {
      question: 'What quality certifications do ALHADI PHARMA’s manufacturing and sourcing partners hold?',
      answer:
        'ALHADI PHARMA sources exclusively from verified facilities holding WHO-GMP, EU-GMP, or equivalent international quality certifications. Shipments are supported by batch-specific Certificates of Analysis (CoA) and full GxP-aligned documentation.'
    },
    {
      question: 'Which regions and markets does ALHADI PHARMA serve?',
      answer:
        'Headquartered in Berlin, Germany, ALHADI PHARMA connects European and Asian manufacturing hubs (including Germany, EU CDMOs, India, Bangladesh, Pakistan, China and Vietnam) with emerging markets across Central Asia and the CIS region, South Asia (including Afghanistan), and the Middle East.'
    },
    {
      question: 'Can ALHADI PHARMA develop a European private-label food supplement brand?',
      answer:
        'Yes. Through our network of EU-based Contract Development and Manufacturing Organizations (CDMOs), we coordinate end-to-end European private labelling for nutraceuticals and dietary supplements—including capsules, powders, and effervescent tablets—covering formulation, compliant packaging artwork, commercial pricing, production, and delivery.'
    },
    {
      question: 'How does ALHADI PHARMA support product registration and regulatory compliance?',
      answer:
        'Our regulatory affairs team coordinates CTD and ACTD dossier compilation and submission, liaises directly with local Ministries of Health, manages new product registrations and renewals, and advises on local import requirements and GxP compliance.'
    },
    {
      question: 'Which industries does ALHADI PHARMA operate in?',
      answer:
        'ALHADI PHARMA supports B2B partners across three core sectors: Pharmaceuticals, Nutraceuticals (food and dietary supplements), and Industrial Chemicals—combining European compliance standards with on-the-ground distribution experience dating back to 2008.'
    }
  ],
  de: [
    {
      question: 'Welche Qualitätszertifizierungen besitzen die Produktions- und Beschaffungspartner von ALHADI PHARMA?',
      answer:
        'ALHADI PHARMA beschafft ausschließlich bei geprüften Betrieben mit WHO-GMP-, EU-GMP- oder gleichwertigen internationalen Qualitätszertifizierungen. Lieferungen werden durch chargenspezifische Analysezertifikate (CoA) und GxP-konforme Dokumentation abgesichert.'
    },
    {
      question: 'Welche Regionen und Zielmärkte deckt ALHADI PHARMA ab?',
      answer:
        'Mit Sitz in Berlin, Deutschland verbindet ALHADI PHARMA europäische und asiatische Fertigungsstandorte (darunter Deutschland, EU-CDMOs, Indien, Bangladesch, Pakistan, China und Vietnam) mit Wachstumsmärkten in Zentralasien und der GUS-Region, Südasien (einschließlich Afghanistan) sowie dem Nahen Osten.'
    },
    {
      question: 'Unterstützt ALHADI PHARMA bei der Entwicklung europäischer Eigenmarken für Nahrungsergänzungsmittel?',
      answer:
        'Ja. Über unser Netzwerk europäischer CDMOs (Contract Development and Manufacturing Organizations) koordinieren wir die vollständige Entwicklung von Private-Label-Supplements und Nutraceuticals – darunter Kapseln, Pulver und Brausetabletten – von der Rezeptur über konforme Verpackungsgestaltung bis zu Produktion und Lieferung.'
    },
    {
      question: 'Wie unterstützt ALHADI PHARMA bei Produktregistrierungen und Regulatory Affairs?',
      answer:
        'Unser Regulatory-Affairs-Team koordiniert die Zusammenstellung und Einreichung von CTD- und ACTD-Dossiers, stimmt sich direkt mit lokalen Gesundheitsministerien ab, begleitet Erstregistrierungen sowie Verlängerungen und unterstützt bei Importanforderungen und GxP-Compliance.'
    },
    {
      question: 'In welchen Branchen ist ALHADI PHARMA tätig?',
      answer:
        'ALHADI PHARMA begleitet B2B-Partner in drei Kernbranchen: Pharmazeutika, Nahrungsergänzungsmittel (Nutraceuticals) und Industriechemikalien – auf Basis europäischer Compliance-Standards und praktischer Vertriebserfahrung seit 2008.'
    }
  ]
}

export function buildStructuredData(locale: Locale) {
  const isDe = locale === 'de'
  const meta = seoMeta[locale]
  const pageUrl = `${SITE_URL}${isDe ? '/de/' : '/'}`
  const orgId = `${SITE_URL}/#organization`
  const websiteId = `${SITE_URL}/#website`
  const pageId = `${pageUrl}#webpage`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['Organization', 'ProfessionalService'],
        '@id': orgId,
        name: SITE_NAME,
        legalName: LEGAL_NAME,
        alternateName: ['ALHADI Pharmaceutical Marketing & Distribution', 'Alhadi Pharma'],
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: LOGO_URL,
          width: 310,
          height: 64
        },
        image: OG_IMAGE_URL,
        description: meta.description,
        foundingDate: '2008',
        foundingLocation: {
          '@type': 'Place',
          name: 'Kabul, Afghanistan'
        },
        email: CONTACT_EMAIL,
        telephone: CONTACT_PHONE,
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'Ostendstr.',
          addressLocality: 'Berlin',
          addressCountry: 'DE'
        },
        areaServed: [
          { '@type': 'Country', name: 'Germany' },
          { '@type': 'Place', name: 'Central Asia' },
          { '@type': 'Place', name: 'CIS Region' },
          { '@type': 'Country', name: 'Afghanistan' },
          { '@type': 'Place', name: 'South Asia' },
          { '@type': 'Country', name: 'India' },
          { '@type': 'Country', name: 'Bangladesh' },
          { '@type': 'Country', name: 'Pakistan' },
          { '@type': 'Place', name: 'Middle East' },
          { '@type': 'Place', name: 'European Union' }
        ],
        knowsLanguage: ['en', 'de'],
        knowsAbout: [
          'Pharmaceutical Sourcing',
          'WHO-GMP Compliance',
          'EU-GMP Manufacturing',
          'European Private Label Nutraceuticals',
          'EU CDMO Food Supplements',
          'Regulatory Affairs',
          'CTD and ACTD Dossiers',
          'GxP Compliance',
          'Pharmaceutical Market Entry in CIS and Afghanistan',
          'Industrial Chemicals Trade'
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            contactType: 'sales',
            email: CONTACT_EMAIL,
            telephone: CONTACT_PHONE,
            availableLanguage: ['English', 'German'],
            areaServed: ['DE', 'AF', 'IN', 'BD', 'PK', 'AE', 'KZ', 'UZ']
          }
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: meta.serviceCatalogName,
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: isDe ? 'Markteintritt & globale pharmazeutische Beschaffung' : 'Market Entry & Global Pharmaceutical Sourcing',
                serviceType: 'Pharmaceutical Sourcing & Market Access Consultancy',
                description: isDe
                  ? 'Marktanalysen, lokale Partnerauswahl und geprüfte Beschaffung (WHO-GMP, EU-GMP, chargenspezifische CoAs) für die GUS-Region, Afghanistan, Südasien und den Nahen Osten.'
                  : 'Market intelligence, local partner identification, and verified WHO-GMP/EU-GMP sourcing with batch-specific Certificates of Analysis for the CIS region, Afghanistan, South Asia, and the Middle East.',
                provider: { '@id': orgId }
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: isDe ? 'Europäische Eigenmarken (Nahrungsergänzung & Nutraceuticals)' : 'European Private Labelling (Supplements & Nutraceuticals)',
                serviceType: 'EU CDMO Private Label Manufacturing Coordination',
                description: isDe
                  ? 'Rezeptur, konforme Gestaltung, Produktion und Lieferung von Nahrungsergänzungsmitteln (Kapseln, Pulver, Brausetabletten) über europäische CDMOs.'
                  : 'Formulation, compliant artwork, packaging, production, and delivery of capsules, powders, and effervescent tablets through EU-based CDMOs.',
                provider: { '@id': orgId }
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: isDe ? 'Regulatory Affairs & GxP Compliance' : 'Regulatory Affairs & GxP Compliance',
                serviceType: 'Pharmaceutical Regulatory Consulting',
                description: isDe
                  ? 'Zusammenstellung und Einreichung von CTD- und ACTD-Dossiers, Abstimmung mit Gesundheitsministerien, Produktregistrierungen, Verlängerungen und GxP-Compliance.'
                  : 'Compilation and submission coordination for CTD and ACTD dossiers, Ministry of Health liaison, product registrations, renewals, import requirements, and GxP compliance.',
                provider: { '@id': orgId }
              }
            }
          ]
        }
      },
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description: meta.description,
        inLanguage: ['en', 'de'],
        publisher: { '@id': orgId }
      },
      {
        '@type': 'WebPage',
        '@id': pageId,
        url: pageUrl,
        name: meta.title,
        description: meta.description,
        inLanguage: locale,
        isPartOf: { '@id': websiteId },
        about: { '@id': orgId },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: OG_IMAGE_URL,
          width: 1536,
          height: 1024
        }
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        inLanguage: locale,
        mainEntity: faqs[locale].map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer
          }
        }))
      }
    ]
  }
}
