import { createFileRoute, Link } from '@tanstack/react-router'
import { useState } from 'react'
import { ArrowUpRight, ArrowRight, ChevronLeft, ChevronRight, Check, Plus } from 'lucide-react'
import services from '@/data/services'
import { pageSeo, homeFaqs, responsiveImage } from '@/lib/seo'

export const Route = createFileRoute('/')({
  component: HomePage,
  head: () => pageSeo({ title: 'New Home Builds & Construction Services NSW | DryStone', description: 'New home builders in NSW. DryStone builds custom homes and installs aluminium windows, timber doors, Hebel/AAC flooring, cladding and render.', path: '/', faqs: homeFaqs }),
})

const slides = [
  { image: '/images/new-home-exterior.jpeg', eyebrow: 'New home builds · NSW', text: 'Architectural and custom residential homes, delivered by one team from the first plans to the final handover.', link: '/services/new-home-construction', label: 'Explore new home builds', caption: 'New home builds', alt: 'Contemporary two-storey residential home exterior built by DryStone Construction' },
  { image: '/images/new-home-interior.jpeg', eyebrow: 'Specialist building services', text: 'Aluminium windows, timber doors, Hebel and AAC flooring and cladding, and rendering, supplied and installed.', link: '/#services', label: 'View all services', caption: 'Specialist services', alt: 'Light-filled residential interior with timber, window and flooring finishes' },
  { image: '/images/project-management-drystone.webp', eyebrow: 'Construction project management', text: 'Practical project management with clear communication, from planning through to handover.', link: '/services/project-management', label: 'Explore project management', caption: 'Project management', alt: 'Construction professional reviewing architectural drawings during project planning' },
]

const heroServices = [...services].sort((a, b) => (a.id === 'new-home-construction' ? -1 : b.id === 'new-home-construction' ? 1 : 0))

function HomePage() {
  const [active, setActive] = useState(0)
  const slide = slides[active]
  return (
    <div className="home-redesign">
      <section className="showcase" aria-label="Discover DryStone">
        {slides.map((item, i) => <img key={item.image} {...responsiveImage(item.image)} alt={item.alt} className={`showcase-image ${i === active ? 'is-active' : ''}`} fetchPriority={i === 0 ? 'high' : 'auto'} loading={i === 0 ? 'eager' : 'lazy'} decoding="async" />)}
        <div className="showcase-shade" />
        <div className="showcase-content page-width" key={active}>
          <p className="eyebrow light">{slide.eyebrow}</p>
          <h1><span>New home builds</span><span className="hero-second-line">&amp; specialist services.</span></h1>
          <p className="showcase-description">{slide.text}</p>
          <a href={slide.link} className="btn-primary">{slide.label}<ArrowUpRight size={18} /></a>
          <nav aria-label="Our services" className="hero-services">
            {heroServices.map((service) => <Link key={service.id} to="/services/$serviceId" params={{ serviceId: service.id }}>{service.id === 'new-home-construction' ? 'New home builds' : service.shortName}</Link>)}
          </nav>
        </div>
        <div className="showcase-bottom page-width">
          <a className="scroll-note" href="#services">Explore DryStone <span>↓</span></a>
          <div className="slide-controls">
            <span className="slide-count">0{active + 1} <span>/ 03</span></span>
            <button aria-label="Previous featured service" onClick={() => setActive((active + 2) % 3)}><ChevronLeft size={18} /></button>
            <button aria-label="Next featured service" onClick={() => setActive((active + 1) % 3)}><ChevronRight size={18} /></button>
          </div>
        </div>
        <div className="slide-tabs" aria-label="Featured services">
          {slides.map((item, i) => <button key={item.caption} aria-pressed={i === active} onClick={() => setActive(i)}><span>0{i + 1}</span>{item.caption}<ArrowUpRight size={17} /></button>)}
        </div>
      </section>

      <div className="assurance-strip"><div className="page-width"><span>Built with care. Finished with pride.</span><span><Check size={15} /> New home builds</span><span><Check size={15} /> Specialist building services</span><span><Check size={15} /> Project management</span><span><Check size={15} /> Serving NSW</span></div></div>

      <section id="services" className="services-gallery page-width section-space">
        <div className="section-heading"><div><p className="eyebrow">What we do</p><h2>Building expertise.<br />Carefully delivered.</h2></div><div className="heading-aside"><p>Complete home construction and specialist building services. The right expertise for every part of your project.</p><a href="#service-collection" className="text-link">Explore our services <ArrowRight size={17} /></a></div></div>
        <div id="service-collection" className="service-collection">
          {[...services].sort((a, b) => (a.id === 'new-home-construction' ? -1 : b.id === 'new-home-construction' ? 1 : 0)).map((service, i) => (
            <Link to="/services/$serviceId" params={{ serviceId: service.id }} key={service.id} className={`collection-card ${i === 0 ? 'collection-featured' : ''}`}>
              <div className="collection-image"><img {...responsiveImage(service.image, i === 0 ? '(max-width: 768px) 100vw, 60vw' : '(max-width: 768px) 100vw, 40vw')} alt={service.imageExamples?.[0].alt ?? `${service.name} by DryStone Construction`} loading="lazy" decoding="async" /><span className="collection-number">0{i + 1}</span><span className="collection-open"><ArrowUpRight size={23} /></span>{i === 0 && <span className="collection-tag">From concept to completion</span>}</div>
              <div className="collection-caption"><div><h3>{service.shortName}</h3><p>{service.tagline}</p>{service.imageExamples && <p>Example photo · {service.imageExamples[0].sourceName}</p>}</div><ArrowUpRight size={20} /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="story-section"><div className="page-width story-grid"><div className="story-image"><img {...responsiveImage('/images/new-home-interior.jpeg', '(max-width: 1024px) 100vw, 50vw')} alt="Light-filled residential interior with carefully finished architectural details" loading="lazy" /><div className="image-label"><span>The DryStone approach</span><ArrowUpRight size={20} /></div></div><div className="story-copy"><p className="eyebrow">Built around you</p><h2>Good people.<br />Thoughtful work.</h2><p>Practical site experience and careful workmanship, from custom homes to specialist trade packages.</p><p>We work with homeowners, builders and design teams across NSW to bring plans, people and materials together.</p><div className="story-values"><span><Plus size={16} /> Clear communication</span><span><Plus size={16} /> Quality workmanship</span><span><Plus size={16} /> Hands-on coordination</span></div><Link to="/contact" className="text-link">Request a building quote <ArrowRight size={18} /></Link></div></div></section>

      <section className="management-feature section-space">
        <div className="page-width management-feature-grid">
          <div className="management-feature-copy"><p className="eyebrow">From the first plan to the final key</p><h2>Your project.<br /><em>Expertly managed.</em></h2><p>Every build brings people, plans and decisions together. We coordinate the moving parts so you can see where your project stands and what comes next.</p><div className="management-options"><span>End-to-end residential management</span><span>Individual trade & service packages</span></div><Link to="/services/$serviceId" params={{ serviceId: 'project-management' }} className="text-link">Discover project management <ArrowUpRight size={18} /></Link></div>
          <figure><img {...responsiveImage('/images/project-management-drystone.webp', '(max-width: 1024px) 100vw, 50vw')} alt="Construction professional reviewing architectural plans" loading="lazy" /><figcaption>Planning, coordination & delivery <span>Example photo · Unsplash · branding edited</span></figcaption></figure>
        </div>
      </section>

      <section className="featured-build page-width section-space"><div className="section-heading"><div><p className="eyebrow">Spaces to call home</p><h2>From vision to reality.</h2></div><Link to="/services/$serviceId" params={{ serviceId: "new-home-construction" }} className="text-link">Explore residential construction <ArrowRight size={17} /></Link></div><Link to="/services/$serviceId" params={{ serviceId: "new-home-construction" }} className="project-banner"><img {...responsiveImage('/images/new-home-exterior.jpeg')} alt="Contemporary DryStone residential home exterior" loading="lazy" /><div className="project-banner-copy"><div><p className="eyebrow light">Residential construction</p><h3>Thoughtfully built.<br />Beautifully finished.</h3></div><span className="project-circle"><ArrowUpRight size={28} /></span></div></Link></section>

      <section className="process-section"><div className="page-width"><div className="section-heading"><div><p className="eyebrow">A clear path forward</p><h2>Your project, simplified.</h2></div><p className="process-intro">One team. Clear communication.<br />Support at every stage of your build.</p></div><div className="process-grid">{[
        ['01', 'Let’s talk', 'Tell us about your plans, priorities and the services you need.'],
        ['02', 'Plan with confidence', 'We review the scope and provide a clear, itemised quote.'],
        ['03', 'Build with care', 'Our team coordinates the work and keeps you informed along the way.'],
        ['04', 'Enjoy the result', 'Careful finishing and a considered handover bring it all together.'],
      ].map(([number, title, text]) => <div key={number} className="process-step"><span>{number}</span><h3>{title}</h3><p>{text}</p></div>)}</div></div></section>

      <section className="project-faq section-space"><div className="page-width"><div className="section-heading"><div><p className="eyebrow">Before you begin</p><h2>Your project questions.</h2></div><p className="heading-aside">Straightforward answers to help you take the next step.</p></div><div className="faq-list">
        {homeFaqs.map((faq) => <details key={faq.question}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}
      </div></div></section>

      <section className="enquiry-section page-width"><p className="eyebrow">Let’s build something lasting</p><div><h2>Let’s discuss<br />your project.</h2><div><p>A new home, a fresh finish, or a project ready to take shape.<br />We’d love to hear what you have in mind.</p><Link to="/contact" className="btn-primary">Discuss your project <ArrowUpRight size={18} /></Link></div></div></section>
    </div>
  )
}
