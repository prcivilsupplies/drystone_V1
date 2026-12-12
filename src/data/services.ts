export interface Service {
  id: string
  name: string
  shortName: string
  tagline: string
  description: string
  longDescription: string
  features: string[]
  image: string
  galleryImages: string[]
  exampleNote?: string
  imageExamples?: {
    image: string
    alt: string
    caption: string
    sourceName: string
    sourceUrl: string
  }[]
  color: string
  /** Search result title (under 60 characters) and meta description (under 155 characters). */
  seoTitle: string
  seoDescription: string
  /** Related services linked from this page's body copy. */
  relatedIds: string[]
  /** Visible questions and answers; also published as FAQPage structured data. Keep answers factual. */
  faqs: { question: string; answer: string }[]
}

const services: Service[] = [
  {
    id: 'aluminium-windows',
    name: 'Aluminium Windows Supply & Install',
    shortName: 'Aluminium Windows',
    tagline: 'Precision-engineered frames for every build',
    description:
      'Premium aluminium window systems supplied and professionally installed for residential and commercial projects.',
    longDescription:
      'DryStone supplies and installs a full range of aluminium window systems — from slimline casement frames to large-format sliding and bi-fold configurations. We work directly with leading manufacturers to bring you durable, thermally broken profiles that meet Australian energy standards. Every install is measured, flashed, and finished to trade standard.',
    features: [
      'Custom sizing for new builds and renovations',
      'Thermally broken profiles for energy efficiency',
      'Sliding, casement, awning & bi-fold configurations',
      'Powder-coat colour matching available',
      'Full supply-and-install service',
      'Commercial & residential projects',
    ],
    image: '/images/windows.png',
    galleryImages: ['/images/windows.png', '/images/windows1.png'],
    color: '#1a4d2e',
    seoTitle: "Aluminium Windows Supply & Installation NSW | DryStone",
    seoDescription: "Aluminium windows supplied and installed across NSW: sliding, casement, awning and bi-fold, thermally broken frames and powder-coat colours. Get a quote.",
    relatedIds: ["new-home-construction", "wooden-door-installation", "wall-cladding"],
    faqs: [
      { question: "Does DryStone supply and install aluminium windows?", answer: "Yes. DryStone offers a full supply-and-install service for aluminium windows, including measuring, flashing and finishing each installation to trade standard." },
      { question: "Which aluminium window styles are available?", answer: "Sliding, casement, awning and bi-fold configurations are available, including large-format and slimline frames. Powder-coat colour matching is available." },
      { question: "Are the windows suitable for new builds and renovations?", answer: "Yes. Windows are custom sized for new builds and renovations, for both residential and commercial projects. Thermally broken profiles are available to improve energy efficiency." },
    ],
  },
  {
    id: 'wooden-door-installation',
    name: 'Internal & External Wooden Door Installation',
    shortName: 'Wooden Door Installation',
    tagline: 'A welcoming entrance. A precise finish.',
    description:
      'Professional installation of internal and external wooden doors for new homes and renovations.',
    longDescription:
      'DryStone installs internal and external wooden doors with careful attention to fit, alignment and everyday use. Our service includes 2.4-metre-high internal doors and 3-metre-high pivot entry doors with flush cladding, with fitting requirements reviewed for each opening. We measure the opening, fit and hang the door, and install the agreed hinges, handles and locking hardware. For external doors, we also consider thresholds and weather seals to suit the entrance. Whether you are completing a new build or replacing existing doors, our team focuses on a neat finish and smooth operation.',
    features: [
      '2.4-metre-high internal timber doors',
      '3-metre-high pivot entry doors with flush cladding',
      'New builds and replacement installations',
      'Measuring, fitting and door alignment',
      'Hinge, handle and lock installation',
      'External threshold and weather-seal fitting',
    ],
    exampleNote: 'Door style inspiration. Example photographs from Cedar West, not DryStone projects; pictured dimensions are not verified.',
    image: '/images/wooden-pivot-door-example.webp',
    galleryImages: [
      '/images/wooden-pivot-door-example.webp',
      '/images/wooden-internal-door-example.webp',
    ],
    imageExamples: [
      {
        image: '/images/wooden-pivot-door-example.webp',
        alt: 'Tall dark timber pivot entrance with horizontal cladding aligned across the door and surrounding wall',
        caption: 'Flush-clad pivot entrance — style example',
        sourceName: 'Cedar West',
        sourceUrl: 'https://cedarwest.com.au/timber-pivot-doors',
      },
      {
        image: '/images/wooden-internal-door-example.webp',
        alt: 'Residential entrance interior with a large timber entry door and a natural timber internal door on the right',
        caption: 'Timber internal door and entry detailing — style example',
        sourceName: 'Cedar West',
        sourceUrl: 'https://cedarwest.com.au/timber-pivot-doors',
      },
    ],
    color: '#1a4d2e',
    seoTitle: "Timber Pivot & Internal Door Installation NSW | DryStone",
    seoDescription: "Timber door installation in NSW: 2.4 m internal doors and 3 m flush-clad pivot entry doors, fitted with hardware and weather seals. Request a quote.",
    relatedIds: ["aluminium-windows", "new-home-construction", "rendering"],
    faqs: [
      { question: "What sizes of timber doors does DryStone install?", answer: "The service includes 2.4-metre-high internal timber doors and 3-metre-high pivot entry doors with flush cladding. Fitting requirements are reviewed for each opening." },
      { question: "What does a wooden door installation include?", answer: "DryStone measures the opening, fits and hangs the door, aligns it, and installs the agreed hinges, handles and locking hardware. External doors also include threshold and weather-seal fitting." },
      { question: "Can you replace existing doors?", answer: "Yes. DryStone installs doors in new builds and as replacement installations in existing homes." },
    ],
  },
  {
    id: 'flooring',
    name: 'Hebel / XCEM / AAC / Concrete Flooring',
    shortName: 'Concrete Flooring',
    tagline: 'Structural performance underfoot',
    description:
      'Hebel, AAC panel and XCEM concrete flooring systems installed with precision for long-lasting, thermally efficient floors.',
    longDescription:
      'Our flooring division specialises in Hebel PowerFloor, AAC panel systems, and XCEM concrete solutions. These systems offer outstanding structural performance combined with thermal mass properties that reduce heating and cooling loads. Whether you\'re building ground-up or extending an existing slab, our team delivers a flat, level, code-compliant floor system every time.',
    features: [
      'Hebel PowerFloor AAC panel systems',
      'XCEM & polished concrete finishes',
      'Excellent thermal mass & acoustic insulation',
      'Suitable for upper-storey and ground-floor applications',
      'Fire-resistant construction',
      'Rapid installation timelines',
    ],
    image: '/images/flooring.jpeg',
    galleryImages: ['/images/flooring.jpeg'],
    color: '#2a6b41',
    seoTitle: "Hebel & AAC Concrete Flooring Installers NSW | DryStone",
    seoDescription: "Hebel PowerFloor, AAC panel and XCEM concrete flooring installed across NSW for upper and ground floors. Thermal, acoustic and fire resistant.",
    relatedIds: ["wall-cladding", "new-home-construction", "project-management"],
    faqs: [
      { question: "Which flooring systems does DryStone install?", answer: "DryStone installs Hebel PowerFloor, AAC panel flooring systems and XCEM concrete solutions, including polished concrete finishes." },
      { question: "Can AAC or Hebel flooring be used upstairs?", answer: "Yes. The systems DryStone installs are suitable for upper-storey and ground-floor applications." },
      { question: "What are the benefits of Hebel and AAC flooring?", answer: "These systems offer structural performance, thermal mass, acoustic insulation and fire resistance, with rapid installation timelines." },
    ],
  },
  {
    id: 'wall-cladding',
    name: 'Hebel / AAC / Concrete Wall Cladding',
    shortName: 'Wall Cladding',
    tagline: 'Durable cladding with striking character',
    description:
      'Hebel, AAC and Bison concrete wall cladding panels that deliver thermal performance, fire resistance and a bold architectural finish.',
    longDescription:
      'DryStone installs Hebel PowerPanel, AAC block and Bison precast cladding systems for exterior and interior walls. These lightweight yet structurally robust panels are non-combustible, dimensionally stable and provide exceptional insulation. The result is a wall system that performs for decades and takes any render, texture or paint finish beautifully.',
    features: [
      'Hebel PowerPanel & AAC block systems',
      'Bison precast concrete panels',
      'Non-combustible — BAL rated options available',
      'Precision-cut for clean reveals and joints',
      'Suitable for render, paint or textured finishes',
      'Residential & commercial facades',
    ],
    image: '/images/wallcladding.jpg',
    galleryImages: ['/images/wallcladding.jpg', '/images/wallcladding1.jpg'],
    color: '#0f2e1a',
    seoTitle: "Hebel, AAC & Concrete Wall Cladding NSW | DryStone",
    seoDescription: "Hebel PowerPanel, AAC block and Bison precast wall cladding installed in NSW. Non-combustible, BAL-rated options, ready for render or paint.",
    relatedIds: ["rendering", "flooring", "new-home-construction"],
    faqs: [
      { question: "Which wall cladding systems does DryStone install?", answer: "DryStone installs Hebel PowerPanel, AAC block and Bison precast concrete cladding systems for exterior and interior walls on residential and commercial facades." },
      { question: "Is AAC wall cladding non-combustible?", answer: "AAC and Hebel panels are non-combustible, and BAL-rated options are available for bushfire-prone sites." },
      { question: "What finishes can be applied to the cladding?", answer: "The panels are precision cut for clean reveals and joints, and are suitable for render, paint or textured finishes." },
    ],
  },
  {
    id: 'rendering',
    name: 'Professional Rendering',
    shortName: 'Rendering',
    tagline: 'Flawless finishes that stand the test of time',
    description:
      'Expert rendering services for new construction, renovation and heritage projects — acrylic, sand-and-cement, and textured finishes.',
    longDescription:
      'Our rendering team delivers smooth, textured and decorative finishes for internal and external surfaces. We use premium render systems suited to the substrate — whether Hebel, brick, masonry or compressed sheet — and apply them with meticulous preparation and craftsmanship. From flat white acrylic render to deep-textured feature walls, the result is always clean, durable and architecturally considered.',
    features: [
      'Acrylic & polymer render systems',
      'Sand-and-cement & traditional lime render',
      'Textured and feature wall finishes',
      'Hebel-compatible render products',
      'Internal and external applications',
      'Heritage & remediation work',
    ],
    image: '/images/render.jpg',
    galleryImages: ['/images/render.jpg'],
    color: '#1a4d2e',
    seoTitle: "Acrylic, Lime & Hebel Rendering Services NSW | DryStone",
    seoDescription: "Professional rendering in NSW: acrylic, sand-and-cement, lime and textured finishes for Hebel, brick and masonry, including heritage work.",
    relatedIds: ["wall-cladding", "new-home-construction", "flooring"],
    faqs: [
      { question: "What types of render does DryStone apply?", answer: "DryStone applies acrylic and polymer render systems, sand-and-cement and traditional lime render, and textured and feature wall finishes." },
      { question: "Which surfaces can be rendered?", answer: "Render systems are matched to the substrate, including Hebel, brick, masonry and compressed sheet, for internal and external surfaces." },
      { question: "Do you take on heritage or remediation rendering?", answer: "Yes. The rendering service covers new construction, renovation, heritage and remediation work." },
    ],
  },
  {
    id: 'project-management',
    name: 'Construction Project Management',
    shortName: 'Project Management',
    tagline: 'One experienced team from planning to handover',
    description:
      'Practical construction management that keeps your build coordinated, transparent and moving from pre-construction through to completion.',
    longDescription:
      'DryStone provides hands-on project management for residential construction and specialist building packages. We coordinate trades, suppliers, programmes and site activity, giving clients one clear point of contact throughout the build. Our practical site experience helps identify issues early, maintain quality and keep each stage focused on a successful handover.',
    features: [
      'Pre-construction planning and programme development',
      'Trade, supplier and site coordination',
      'Budget and progress tracking',
      'Quality assurance at every key stage',
      'Clear client communication and reporting',
      'Completion, defects and handover coordination',
    ],
    image: '/images/project-management-drystone.webp',
    galleryImages: ['/images/project-management-drystone.webp', '/images/project-management-coordination.webp'],
    exampleNote: 'Representative photography illustrating planning and site coordination, rather than a record of a DryStone project.',
    imageExamples: [
      {
        image: '/images/project-management-drystone.webp',
        alt: 'A professional reviewing architectural drawings with a ruler and pencil',
        caption: 'Planning & programme development — example photo with edited DryStone shirt branding',
        sourceName: 'Unsplash',
        sourceUrl: 'https://unsplash.com/photos/-FPFq_trr2Y',
      },
      {
        image: '/images/project-management-coordination.webp',
        alt: 'Construction professionals coordinating work on an active building site',
        caption: 'On-site coordination & progress review',
        sourceName: 'Existing site photography',
        sourceUrl: '',
      },
    ],
    color: '#b85f1b',
    seoTitle: "Construction Project Management NSW | DryStone",
    seoDescription: "Construction project management in NSW: planning, trade and supplier coordination, budget tracking, quality checks and handover. One point of contact.",
    relatedIds: ["new-home-construction", "wall-cladding", "aluminium-windows"],
    faqs: [
      { question: "What does DryStone's construction project management include?", answer: "Pre-construction planning and programme development, trade, supplier and site coordination, budget and progress tracking, quality checks at key stages, client reporting, and completion, defects and handover coordination." },
      { question: "Can DryStone manage a single trade package instead of a whole build?", answer: "Yes. DryStone offers end-to-end residential project management as well as coordination for individual trade and service packages." },
      { question: "Will I have one point of contact?", answer: "Yes. DryStone gives clients one clear point of contact throughout the build." },
    ],
  },
  {
    id: 'new-home-construction',
    name: 'Architectural & Residential Home Construction',
    shortName: 'Residential Construction',
    tagline: 'Custom residential homes, built with detail and discipline',
    description:
      'End-to-end construction for custom residential homes, backed by the specialist systems and workmanship DryStone is known for.',
    longDescription:
      'DryStone delivers complete residential home construction as well as specialist trade services. After successfully building three residential homes, our team has commenced a new architectural residence that brings together our experience in structure, AAC systems, windows, finishes and site coordination. We work closely with homeowners and design teams to turn detailed plans into well-resolved, enduring residential homes.',
    features: [
      'Complete residential home construction',
      'Architectural and custom residential builds',
      'Planning, procurement and trade coordination',
      'Hebel, AAC and concrete construction expertise',
      'Window, cladding and rendering integration',
      'Quality control through to final handover',
    ],
    image: '/images/new-home-exterior.jpeg',
    galleryImages: [
      '/images/new-home-exterior.jpeg',
      '/images/new-home-interior.jpeg',
      '/images/project-management-site.jpg',
    ],
    color: '#0f2e1a',
    seoTitle: "Custom & Architectural New Home Builds NSW | DryStone",
    seoDescription: "Custom and architectural new home builds across NSW, from planning and trade coordination to handover, backed by AAC, window and rendering expertise.",
    relatedIds: ["project-management", "wall-cladding", "aluminium-windows"],
    faqs: [
      { question: "Does DryStone build complete residential homes?", answer: "Yes. DryStone delivers complete residential home construction, including architectural and custom builds, alongside its specialist trade services." },
      { question: "What residential building experience does DryStone have?", answer: "DryStone has completed three residential homes and has commenced a new architectural residence." },
      { question: "Who does DryStone work with on new homes?", answer: "DryStone works closely with homeowners and design teams, coordinating planning, procurement and trades through to final handover." },
    ],
  },
]

export default services
