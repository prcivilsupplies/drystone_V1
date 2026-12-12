import { HeadContent, Link, Scripts, createRootRoute } from '@tanstack/react-router'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import '../styles.css'
import { organizationSchema } from '@/lib/seo'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { name: 'theme-color', content: '#0f2e1a' },
      { name: 'format-detection', content: 'telephone=yes' },
    ],
    scripts: [organizationSchema],
    links: [
      { rel: 'icon', href: '/favicon.ico', sizes: 'any' },
      { rel: 'apple-touch-icon', href: '/images/logo-new.png' },
      { rel: 'alternate', type: 'text/plain', href: '/llms.txt', title: 'LLM-readable summary' },
      { rel: 'preload', href: '/fonts/inter-latin-variable.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'preload', href: '/fonts/michroma-400.ttf', as: 'font', type: 'font/ttf', crossOrigin: 'anonymous' }],
  }),
  shellComponent: RootDocument,
  notFoundComponent: NotFound,
})

function NotFound() {
  return (
    <section className="contact-hero" style={{ background: 'var(--forest-dark)', minHeight: '70vh' }}>
      <title>Page not found | DryStone</title>
      <meta name="robots" content="noindex" />
      <div className="page-width">
        <span className="section-label">404</span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-black text-white leading-tight">This page isn’t here.</h1>
        <p className="mt-4 text-white/80 max-w-md leading-relaxed">The page may have moved. Explore our services or get in touch about your project.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link to="/" className="btn-primary">Back to home</Link>
          <Link to="/contact" className="btn-primary" style={{ background: 'var(--forest)' }}>Contact DryStone</Link>
        </div>
      </div>
    </section>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU">
      <head>
        <HeadContent />
      </head>
      <body>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
        <Scripts />
      </body>
    </html>
  )
}
