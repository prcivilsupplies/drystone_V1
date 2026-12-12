import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import services from '@/data/services'
import { ProjectJourney } from '@/components/ProjectJourney'
import { ArrowUpRight } from 'lucide-react'
import { pageSeo, responsiveImage, phoneHref } from '@/lib/seo'

export const Route = createFileRoute('/services/$serviceId')({
  component: ServicePage,
  loader: ({ params }) => {
    const service = services.find((s) => s.id === params.serviceId)
    if (!service) throw notFound()
    return { service }
  },
  head: ({ params }) => {
    const service = services.find((item) => item.id === params.serviceId)
    if (!service) return { meta: [{ title: 'Service not found | DryStone' }, { name: 'robots', content: 'noindex' }] }
    return pageSeo({ title: service.seoTitle, description: service.seoDescription, path: `/services/${service.id}`, image: service.image, imageAlt: service.imageExamples?.[0].alt ?? `${service.name} by DryStone Construction`, service, faqs: service.faqs })
  },
})

function ServicePage() {
  const { service } = Route.useLoaderData()
  const otherServices = services.filter(
    (s) => s.id !== service.id && s.id !== 'new-home-construction',
  )

  return (
    <div className="service-page premium-page">
      {/* Hero */}
      <section
        className="service-hero relative flex items-end overflow-hidden"
        style={{
          background: `linear-gradient(to bottom, rgba(15,46,26,0.3) 0%, rgba(15,46,26,0.88) 100%), url('${service.image}') center/cover no-repeat`,
        }}
      >
        <div className="page-width service-hero-content">
          <div className="max-w-2xl">
            <nav aria-label="Breadcrumb" className="mb-6">
              <ol className="flex flex-wrap items-center gap-2 text-white/60 text-xs font-semibold">
                <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li><a href="/#services" className="hover:text-white transition-colors">Services</a></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-white/90">{service.shortName}</li>
              </ol>
            </nav>
            <span className="section-label">DryStone Construction · NSW</span>
            <h1
              className="mt-3 text-4xl sm:text-5xl lg:text-7xl font-black text-white leading-tight"
            >
              {service.name}
            </h1>
            <p className="mt-4 text-white/70 text-lg max-w-lg leading-relaxed">
              {service.tagline}
            </p>
            <p className="mt-3 text-white/80 text-base max-w-xl leading-relaxed">
              {service.description} Available to homeowners, builders and design teams across New South Wales.
            </p>
          </div>
        </div>

      </section>

      {/* Content */}
      <section className="service-details section-space">
        <div className="page-width">
          <div className="service-detail-grid">
            {/* Gallery */}
            <div className="space-y-4">
              {service.imageExamples ? (
                <>
                  <p className="text-sm leading-relaxed text-[#5a5a56]">
                    {service.exampleNote}
                  </p>
                  {service.imageExamples.map((example) => (
                    <figure key={example.image} className="overflow-hidden rounded-none border border-[#e0dbd4]">
                      <img {...responsiveImage(example.image, '(max-width: 1024px) 100vw, 50vw')} alt={example.alt} loading="lazy" decoding="async" className="block w-full h-auto" />
                      <figcaption className="bg-[#f5f2ed] px-5 py-4 text-sm text-[#0f2e1a]">
                        <p>{example.caption}</p>
                        {example.sourceUrl && <a href={example.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs underline underline-offset-4">
                          Photo source: {example.sourceName}
                        </a>}
                      </figcaption>
                    </figure>
                  ))}
                </>
              ) : (
                <>
              <div className="rounded-none overflow-hidden aspect-[4/3]">
                <img
                  {...responsiveImage(service.image, '(max-width: 1024px) 100vw, 50vw')}
                  alt={`${service.name} by DryStone Construction`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              {service.galleryImages.length > 1 && (
                <div className="grid grid-cols-2 gap-4">
                  {service.galleryImages.slice(1).map((img, i) => (
                    <div key={i} className="rounded-none overflow-hidden aspect-[4/3]">
                      <img
                        {...responsiveImage(img, '(max-width: 1024px) 50vw, 25vw')}
                        alt={`${service.shortName} project example ${i + 2} by DryStone Construction`}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
                </>
              )}
            </div>

            {/* Details */}
            <div className="lg:sticky lg:top-28">
              <span className="section-label">Service details</span>
              <h2
                className="mt-3 text-3xl lg:text-5xl font-black text-[#0f2e1a] leading-tight"
              >
                {service.shortName}
              </h2>
              <div className="w-10 h-1 bg-[#e67e22] mt-4 mb-6" />
              <p className="text-[#5a5a56] leading-relaxed mb-8">
                {service.longDescription}
              </p>

              <p className="text-[#5a5a56] leading-relaxed mb-8">
                Often combined with{' '}
                {service.relatedIds.map((id, i) => {
                  const related = services.find((item) => item.id === id)
                  if (!related) return null
                  return (
                    <span key={id}>
                      {i > 0 && (i === service.relatedIds.length - 1 ? ' and ' : ', ')}
                      <Link to="/services/$serviceId" params={{ serviceId: id }} className="text-[#1a4d2e] underline underline-offset-4 hover:text-[#e67e22]">
                        {related.name}
                      </Link>
                    </span>
                  )
                })}
                . You can also <Link to="/contact" search={{ service: service.id }} className="text-[#1a4d2e] underline underline-offset-4 hover:text-[#e67e22]">request a {service.shortName.toLowerCase()} quote</Link> online.
              </p>

              <h3 className="text-lg font-bold text-[#0f2e1a] mb-4">
                What’s included in {service.shortName.toLowerCase()}
              </h3>
              <ul className="space-y-3 mb-10">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-sm text-[#4a4a46]">
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="shrink-0 mt-0.5 text-[#1a4d2e]"
                    >
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-4">
                <Link to="/contact" search={{ service: service.id }} className="btn-primary">
                  Get a {service.shortName.toLowerCase()} quote
                </Link>
                <a href={phoneHref} className="btn-primary" style={{ background: 'var(--forest)' }}>
                  Call us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {service.id === 'project-management' && <ProjectJourney />}

      {/* FAQs */}
      <section className="project-faq section-space" style={{ background: "#fff" }} aria-labelledby="service-faq-heading">
        <div className="page-width">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Common questions</p>
              <h2 id="service-faq-heading">{service.shortName} FAQs.</h2>
            </div>
            <p className="heading-aside">Can’t see your question? Call <a href={phoneHref} className="underline underline-offset-4">0481 003 030</a> or send an enquiry.</p>
          </div>
          <div className="faq-list">
            {service.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Other Services */}
      <section className="related-services section-space" style={{ background: '#f5f2ed' }}>
        <div className="page-width">
          <span className="section-label">Also available</span>
          <h2
            className="mt-3 text-3xl lg:text-5xl font-black text-[#0f2e1a] mb-10"
          >
            {service.id === 'new-home-construction'
              ? 'Specialist services'
              : 'Other services'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherServices.map((s) => (
              <Link
                key={s.id}
                to="/services/$serviceId" params={{ serviceId: s.id }}
                className="service-card group relative overflow-hidden rounded-none block min-h-[200px]"
              >
                <img
                  {...responsiveImage(s.image, '(max-width: 640px) 100vw, 33vw', [480, 828])}
                  alt={s.imageExamples?.[0].alt ?? `${s.name} by DryStone Construction`}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2e1a] via-[#0f2e1a]/30 to-transparent" />
                <div className="absolute inset-0 p-5 flex flex-col justify-end z-10">
                  <h3
                    className="font-black text-white text-xl"
                  >
                    {s.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs font-bold tracking-normal text-[#e67e22]">
                      View service
                    </span>
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" className="text-[#e67e22]">
                      <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
                    </svg>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="service-enquiry section-space"
        style={{ background: 'linear-gradient(135deg, #0f2e1a 0%, #1a4d2e 100%)' }}
      >
        <div className="page-width">
          <span className="section-label">Ready to start?</span>
          <h2
            className="mt-3 text-3xl lg:text-5xl font-black text-white"
          >
            A considered start.<br /><em>A lasting result.</em>
          </h2>
          <p className="mt-4 text-white/60 text-sm leading-relaxed">
            Get in touch with the DryStone team — we'll assess your project and
            provide a clear, itemised quote with no obligation.
          </p>
          <div className="mt-8">
            <Link to="/contact" search={{ service: service.id }} className="btn-primary text-base px-8 py-4">
              Discuss your project <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
