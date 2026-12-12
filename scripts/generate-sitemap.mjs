// Generates public/sitemap.xml and public/llms.txt from src/data/services.ts.
// Run: node --experimental-strip-types scripts/generate-sitemap.mjs
import { writeFile } from 'node:fs/promises'
import services from '../src/data/services.ts'

const origin = 'https://drystone.com.au'
const today = new Date().toISOString().slice(0, 10)
const esc = (value) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

const pages = [
  { path: '/', images: ['/images/new-home-exterior.jpeg', '/images/new-home-interior.jpeg'] },
  { path: '/contact', images: [] },
  ...services.map((service) => ({ path: `/services/${service.id}`, images: service.galleryImages.filter((image) => !image.endsWith('.svg')) })),
]

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${pages.map(({ path, images }) => `  <url>
    <loc>${origin}${path}</loc>
    <lastmod>${today}</lastmod>
${images.map((image) => `    <image:image><image:loc>${origin}${image}</image:loc></image:image>\n`).join('')}  </url>`).join('\n')}
</urlset>
`

const llms = `# DryStone Construction

> DryStone Construction (PR Civil Supplies Pty Ltd trading as DryStone) is a residential builder and construction project manager serving New South Wales, Australia. It also supplies and installs specialist building systems: aluminium windows, internal and external wooden doors, Hebel/AAC/XCEM concrete flooring, Hebel/AAC/Bison concrete wall cladding, and professional rendering.

- Service area: New South Wales, Australia. Clients confirm availability by sharing their project location.
- Clients: homeowners, builders and design teams; residential and commercial projects.
- Phone: 0481 003 030 (+61 481 003 030)
- Email: ${'info@drystone.com.au'}
- Quote requests: ${origin}/contact

## Services

${services.map((service) => `- [${service.name}](${origin}/services/${service.id}): ${service.description}`).join('\n')}

${services.map((service) => `## ${service.name}

${service.longDescription}

Includes:
${service.features.map((feature) => `- ${feature}`).join('\n')}

${service.faqs.map((faq) => `Q: ${faq.question}\nA: ${faq.answer}`).join('\n\n')}

More: ${origin}/services/${service.id}`).join('\n\n')}

## Optional

- [Contact and quote request](${origin}/contact)
- [Sitemap](${origin}/sitemap.xml)
`

await writeFile(new URL('../public/sitemap.xml', import.meta.url), sitemap.replace(/<loc>([^<]*)<\/loc>/g, (_, loc) => `<loc>${esc(loc)}</loc>`))
await writeFile(new URL('../public/llms.txt', import.meta.url), llms)
console.log(`Generated sitemap for ${pages.length} public pages and llms.txt for ${services.length} services`)
