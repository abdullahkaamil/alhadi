import { persian } from '~/utils/persian'
export const SITE_URL = 'https://alhadi-pharma.recep-8047.chatgpt.site'
export const SITE_NAME = 'ALHADI PHARMA'
export const LEGAL_NAME = 'ALHADI Pharmaceutical Marketing & Distribution'
export const CONTACT_EMAIL = 'info@alhadipharma.com'
export const CONTACT_PHONE = '+49 177 9250414'
export const OG_IMAGE_URL = `${SITE_URL}/assets/pharma-partnership.png`
export const LOGO_URL = `${SITE_URL}/assets/brand.svg?v=20261229`

export type Locale = 'en' | 'de' | 'fa'

const primarySeoMeta: Record<'en' | 'de', {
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
      'Afghanistan-based pharmaceutical trade & market entry consultancy with subsidiaries in the USA and Germany. WHO-GMP/EU-GMP sourcing, European CDMO private-label supplements & CTD/ACTD regulatory affairs across Central Asia (CIS), South Asia & the Middle East.',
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
      'Hamburg pharmaceutical trade consultancy'
    ],
    ogLocale: 'en_US',
    ogLocaleAlternate: 'de_DE',
    ogImageAlt: 'ALHADI PHARMA — Afghanistan-based pharmaceutical sourcing, European private labelling and market entry consultancy with subsidiaries in the USA and Germany',
    serviceCatalogName: 'Pharmaceutical Sourcing, European Private Labelling & Regulatory Affairs Services'
  },
  de: {
    title: 'ALHADI PHARMA | Pharmazeutische Beschaffung, EU-Eigenmarken & Markteintritt',
    description:
      'Beratung für Pharmahandel und Markteintritt mit Sitz in Afghanistan und Tochtergesellschaften in den USA und Deutschland. WHO-GMP-/EU-GMP-Beschaffung, europäische CDMO-Eigenmarken für Supplements sowie CTD-/ACTD-Regulatory-Affairs für Zentralasien (GUS), Südasien & den Nahen Osten.',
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
      'Pharma Handelsberatung Hamburg'
    ],
    ogLocale: 'de_DE',
    ogLocaleAlternate: 'en_US',
    ogImageAlt: 'ALHADI PHARMA — Beratung aus Deutschland für pharmazeutische Beschaffung, europäische Eigenmarken und Markteintritt',
    serviceCatalogName: 'Leistungen für pharmazeutische Beschaffung, europäische Eigenmarken und Regulatory Affairs'
  }
}

export const seoMeta = {
  ...primarySeoMeta,
  fa: {
    title: 'الهادی فارما | تأمین دارو، برند اختصاصی اروپایی و ورود به بازار',
    description: 'مشاوره تجارت دارویی و ورود به بازار با مرکزیت افغانستان و شرکت‌های تابعه در آمریکا و آلمان؛ تأمین جهانی، مکمل‌های اروپایی با برند اختصاصی و پشتیبانی امور مقرراتی.',
    keywords: ['الهادی فارما', 'تأمین دارو', 'مکمل غذایی', 'برند اختصاصی', 'ورود به بازار افغانستان', 'مواد مؤثره دارویی', 'مواد شیمیایی صنعتی'],
    ogLocale: 'fa_AF',
    ogLocaleAlternate: 'en_US',
    ogImageAlt: 'الهادی فارما؛ پیوند افغانستان با اروپا، آمریکا، آسیای مرکزی، آسیای جنوبی و خاورمیانه',
    serviceCatalogName: 'خدمات تأمین دارو، تولید اروپایی با برند اختصاصی و امور مقرراتی'
  }
}

export function buildStructuredData(locale: Locale) {
  const isDe = locale === 'de'
  const ui = (german: string, english: string) => locale === 'fa' ? persian(english) : isDe ? german : english
  const meta = seoMeta[locale]
  const pageUrl = `${SITE_URL}${locale === 'en' ? '/' : `/${locale}/`}`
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
          width: 1614,
          height: 324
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
          addressLocality: 'Hamburg',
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
        knowsLanguage: ['en', 'de', 'fa'],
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
            availableLanguage: ['English', 'German', 'Persian'],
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
                name: ui('Markteintritt & globale pharmazeutische Beschaffung', 'Market Entry & Global Pharmaceutical Sourcing'),
                serviceType: 'Pharmaceutical Sourcing & Market Access Consultancy',
                description: ui('Marktanalysen, lokale Partnerauswahl und geprüfte Beschaffung (WHO-GMP, EU-GMP, chargenspezifische CoAs) für die GUS-Region, Afghanistan, Südasien und den Nahen Osten.', 'Market intelligence, local partner identification, and verified WHO-GMP/EU-GMP sourcing with batch-specific Certificates of Analysis for the CIS region, Afghanistan, South Asia, and the Middle East.'),
                provider: { '@id': orgId }
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: ui('Europäische Eigenmarken (Nahrungsergänzung & Nutraceuticals)', 'European Private Labelling (Supplements & Nutraceuticals)'),
                serviceType: 'EU CDMO Private Label Manufacturing Coordination',
                description: ui('Rezeptur, konforme Gestaltung, Produktion und Lieferung von Nahrungsergänzungsmitteln (Kapseln, Pulver, Brausetabletten) über europäische CDMOs.', 'Formulation, compliant artwork, packaging, production, and delivery of capsules, powders, and effervescent tablets through EU-based CDMOs.'),
                provider: { '@id': orgId }
              }
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: ui('Regulatory Affairs & GxP Compliance', 'Regulatory Affairs & GxP Compliance'),
                serviceType: 'Pharmaceutical Regulatory Consulting',
                description: ui('Zusammenstellung und Einreichung von CTD- und ACTD-Dossiers, Abstimmung mit Gesundheitsministerien, Produktregistrierungen, Verlängerungen und GxP-Compliance.', 'Compilation and submission coordination for CTD and ACTD dossiers, Ministry of Health liaison, product registrations, renewals, import requirements, and GxP compliance.'),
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
        inLanguage: ['en', 'de', 'fa'],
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
      }
    ]
  }
}
