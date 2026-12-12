import services from '@/data/services'
import type { Service } from '@/data/services'

export const siteUrl = 'https://drystone.com.au'
export const organizationId = `${siteUrl}/#organization`
export const businessName = 'DryStone Construction'
export const phoneDisplay = '0481 003 030'
export const phoneHref = 'tel:+61481003030'
export const email = 'info@drystone.com.au'
const areaServed = { '@type': 'State', name: 'New South Wales', containedInPlace: { '@type': 'Country', name: 'Australia' } }
const json = (value: unknown) => JSON.stringify(value).replace(/</g, '\\u003c')

/** Questions shown on the homepage. Also published as FAQPage structured data. */
export const homeFaqs = [
  { question: 'Where does DryStone work?', answer: 'We work with homeowners, builders and design teams across New South Wales. Share your project location when you enquire so we can confirm availability.' },
  { question: 'Can you manage a complete build or a single service?', answer: 'Both. We offer residential construction and end-to-end project management, as well as coordination for individual trade packages such as windows, timber doors, flooring, cladding and rendering.' },
  { question: 'What should I include in a quote request?', answer: 'Include your project location, the service you need, the approximate scope and your preferred timeframe. Mention whether plans and measurements are available so we can discuss the next steps.' },
  { question: 'Do you install tall timber doors?', answer: 'Our wooden door service includes 2.4-metre internal doors and 3-metre pivot entrances with flush cladding. We review the opening, door specifications and hardware requirements for each installation.' },
]

/** Responsive image attributes served through Netlify Image CDN (automatic WebP/AVIF). */
export function responsiveImage(src: string, sizes = '100vw', widths = [480, 828, 1280, 1920]) {
  if (src.endsWith('.svg')) return { src }
  const url = (w: number) => `/.netlify/images?url=${encodeURIComponent(src)}&w=${w}&q=72`
  return { src: url(widths[widths.length - 1]), srcSet: widths.map((w) => `${url(w)} ${w}w`).join(', '), sizes }
}

const faqSchema = (url: string, faqs: { question: string; answer: string }[]) => ({
  '@type': 'FAQPage', '@id': `${url}#faq`, url,
  mainEntity: faqs.map((faq) => ({ '@type': 'Question', name: faq.question, acceptedAnswer: { '@type': 'Answer', text: faq.answer } })),
})

export const organizationSchema = {
  type: 'application/ld+json',
  children: json({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization', '@id': organizationId,
        name: businessName, alternateName: 'DryStone', legalName: 'PR Civil Supplies Pty Ltd',
        description: 'DryStone Construction is a New South Wales residential builder and construction project manager that also supplies and installs aluminium windows, wooden doors, Hebel/AAC/concrete flooring and wall cladding, and professional rendering.',
        url: siteUrl,
        logo: { '@type': 'ImageObject', url: `${siteUrl}/images/logo-new.png` },
        image: `${siteUrl}/images/new-home-exterior.jpeg`,
        telephone: '+61481003030', email,
        contactPoint: { '@type': 'ContactPoint', contactType: 'sales', telephone: '+61481003030', email, areaServed: 'AU-NSW', availableLanguage: 'English' },
        areaServed,
        knowsAbout: ['Residential home construction', 'Construction project management', 'Hebel PowerFloor', 'AAC panel flooring', 'Hebel PowerPanel wall cladding', 'Bison precast concrete panels', 'Aluminium windows', 'Timber pivot doors', 'Acrylic and lime rendering'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog', name: 'Construction & specialist building services',
          itemListElement: services.map((service) => ({ '@type': 'Offer', itemOffered: { '@id': `${siteUrl}/services/${service.id}#service` } })),
        },
      },
      { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: siteUrl, name: businessName, inLanguage: 'en-AU', publisher: { '@id': organizationId } },
    ],
  }),
}

export function pageSeo({ title, description, path, image = '/images/new-home-exterior.jpeg', imageAlt = 'Contemporary residential home built by DryStone Construction', service, faqs }: {
  title: string; description: string; path: string; image?: string; imageAlt?: string; service?: Service; faqs?: { question: string; answer: string }[]
}) {
  const url = `${siteUrl}${path}`
  const imageUrl = `${siteUrl}${image}`
  // 1200×630 crop (1.91:1) — the size Facebook, LinkedIn, X and messaging apps use for large preview cards.
  const cardImage = `${siteUrl}/.netlify/images?url=${encodeURIComponent(image)}&w=1200&h=630&fit=cover&fm=jpg&q=80`
  const graph: Record<string, unknown>[] = [{
    '@type': path === '/contact' ? 'ContactPage' : 'WebPage', '@id': `${url}#webpage`,
    url, name: title, description, inLanguage: 'en-AU',
    primaryImageOfPage: { '@type': 'ImageObject', url: imageUrl },
    isPartOf: { '@id': `${siteUrl}/#website` }, about: { '@id': service ? `${url}#service` : organizationId },
    ...(path !== '/' && { breadcrumb: { '@id': `${url}#breadcrumb` } }),
  }]
  if (path !== '/') graph.push({
    '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/` },
      ...(service ? [{ '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/#services` }] : []),
      { '@type': 'ListItem', position: service ? 3 : 2, name: service?.shortName ?? 'Contact', item: url },
    ],
  })
  if (service) graph.push({
    '@type': 'Service', '@id': `${url}#service`, name: service.name,
    serviceType: service.shortName, description: service.longDescription,
    url, image: imageUrl, provider: { '@id': organizationId }, areaServed,
    hasOfferCatalog: { '@type': 'OfferCatalog', name: `${service.shortName} — what's included`, itemListElement: service.features.map((feature) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: feature } })) },
  })
  if (faqs?.length) graph.push(faqSchema(url, faqs))
  return {
    meta: [
      { title }, { name: 'description', content: description },
      { name: 'robots', content: 'index,follow,max-image-preview:large,max-snippet:-1' },
      { name: 'geo.region', content: 'AU-NSW' },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: businessName },
      { property: 'og:locale', content: 'en_AU' },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:image', content: cardImage },
      { property: 'og:image:secure_url', content: cardImage },
      { property: 'og:image:type', content: 'image/jpeg' },
      { property: 'og:image:width', content: '1200' },
      { property: 'og:image:height', content: '630' },
      { property: 'og:image:alt', content: imageAlt },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: title },
      { name: 'twitter:description', content: description },
      { name: 'twitter:image', content: cardImage },
      { name: 'twitter:image:alt', content: imageAlt },
    ],
    links: [{ rel: 'canonical', href: url }],
    scripts: [{ type: 'application/ld+json', children: json({ '@context': 'https://schema.org', '@graph': graph }) }],
  }
}
