// Site content, taken from "Catch Global Website Content Build Pack" (final
// handover, 30 September 2026) in /docs. Items the pack marks as internal notes,
// permission-dependent or pending approval are deliberately left out.

export const company = {
  name: 'Catch Global',
  legalName: 'CATCH GLOBAL PTY LTD',
  legalNameTitle: 'Catch Global Pty Ltd',
  abn: '19 702 264 122',
  acn: '702 264 122',
  locality: 'Springfield Lakes, QLD 4300',
  locationLong: 'Springfield Lakes, Queensland 4300, Australia',
  region: 'Brisbane / Queensland',
  since: 'March 2026',
  // Main contact email, confirmed by the client (1 Oct 2026).
  email: 'info@catchglobal.com.au',
  emailConfirmed: true,
  // Approved business phone not supplied yet — leave empty to hide it.
  phone: '',
  tagline: 'Technology, digital growth, brand and creative services for Australian businesses and organisations.',
  // Top bar badge (client request, 1 Oct 2026). Original artwork in docs/brand/.
  veteranOwned: 'Veteran-Owned Australian Business',
  reach: 'Australian-led digital and technology services with delivery capability across Australia, Bangladesh, Europe and the USA.',
}

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Technology', to: '/technology' },
  { label: 'Our Work', to: '/our-work' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
]

// Per-page <title> and meta description (pack section 12).
export const seo = {
  '/': {
    title: 'Catch Global | Technology, Digital & Creative Services Australia',
    description: 'Technology, software, automation, SEO, branding, content and media services for Australian businesses and organisations. Explore Catch Global services and work.',
  },
  '/about': {
    title: 'About Catch Global | Australian Digital & Technology Team',
    description: 'Learn about Catch Global, our Australian operations since March 2026, our multidisciplinary delivery team and the way we approach technology, digital and creative projects.',
  },
  '/services': {
    title: 'Digital, Technology & Creative Services | Catch Global',
    description: 'Explore Catch Global services across software, SaaS, automation, AI, SEO, digital marketing, branding, content and media documentation.',
  },
  '/technology': {
    title: 'Software, SaaS, Automation & AI Solutions | Catch Global',
    description: 'Custom software, SaaS, workflow automation, mobile and web applications, AI-enabled solutions and selected technology products from Catch Global’s wider delivery team.',
  },
  '/our-work': {
    title: 'Our Work | Catch Global Australia',
    description: 'See Catch Global work across event documentation, live streaming, social media content, SEO, brand establishment and digital growth for Australian clients.',
  },
  '/team': {
    title: 'Our Team | Catch Global',
    description: 'Meet the Catch Global leadership, operations, technology and creative specialists supporting client delivery.',
  },
  '/contact': {
    title: 'Get a Quote | Catch Global',
    description: 'Tell Catch Global what you need to build, improve or communicate. Submit a project enquiry for a tailored scope and quotation.',
  },
  '/privacy': { title: 'Privacy Policy | Catch Global', description: 'How Catch Global collects, uses and protects enquiry and website data.' },
  '/terms': { title: 'Terms & Conditions | Catch Global', description: 'Terms of use for the Catch Global website.' },
}

export const home = {
  hero: {
    title: 'Technology, digital and creative solutions for growing organisations.',
    sub: 'Catch Global helps Australian businesses and organisations build digital systems, improve visibility, strengthen brands and document the work that matters — from software and automation to SEO, content, brand development and media production.',
    support: ['Australian operations since March 2026', 'Brisbane / Queensland'],
  },
  intro: {
    title: 'One team across strategy, technology and creative delivery.',
    body: 'Business problems rarely sit in one box. A website may need better search visibility. A growing team may need a new workflow system. A new brand may need positioning, content and an e-commerce experience at the same time. Catch Global coordinates these connected needs through one delivery approach, with specialists across technology, digital growth, branding and creative production.',
  },
  work: {
    title: 'Work already delivered in Australia.',
    body: 'From multicultural events and community organisations to local retail, hospitality, footwear and wellness brands, our Australian portfolio has grown through practical delivery across content, SEO, brand work and digital documentation.',
  },
  products: {
    title: 'Selected technology products.',
    body: 'Explore business automation, e-commerce operations, fleet and workforce management and AI-assisted career tools developed within our wider technology ecosystem.',
  },
  why: [
    { icon: 'layers', title: 'Coordinated delivery', text: 'A single project conversation can connect strategy, technology, digital marketing and creative production instead of splitting the work across unrelated vendors.' },
    { icon: 'pin', title: 'Australian client focus', text: 'Client communication, project scoping and delivery coordination are structured around Australian business needs and timelines.' },
    { icon: 'users', title: 'Scalable specialist team', text: 'Projects can draw on software engineers, digital strategists, designers, video specialists and project coordinators according to scope.' },
    { icon: 'compass', title: 'Custom scope, not fixed packages', text: 'We don’t publish fixed prices. Each enquiry is reviewed and quoted against the actual work required.' },
    { icon: 'chart', title: 'Evidence-led growth', text: 'For SEO and digital work, reporting focuses on measurable search visibility, content delivery and conversion actions rather than vague activity counts.' },
  ],
}

export const cta = {
  title: 'Have a project, process or digital growth problem to solve?',
  body: 'Tell us what you are trying to achieve. We will review the requirement, identify the right capability and prepare a tailored scope and quotation.',
  button: 'Get a Quote',
}

export const about = {
  title: 'One coordinated team for technology, digital growth, brand and creative delivery.',
  paragraphs: [
    'Catch Global Pty Ltd commenced Australian operations in March 2026 with a simple focus: provide businesses and organisations with one coordinated team for technology, digital growth, brand and creative delivery.',
    'Our first Australian client was Multicultural Mailer. That work began with event and digital documentation for Eid For All 2026 and Parliament Eid Evening 2026, producing documentary-style video, interviews and social-first content. From there, the Australian portfolio expanded into community event coverage, live streaming, ongoing social media content, SEO, brand establishment, product presentation and broader digital support.',
    'Today, Catch Global combines Australian-facing project coordination with a wider delivery team covering software and SaaS development, process automation, AI-enabled applications, web and mobile development, SEO, digital marketing, brand and creative production. This allows us to scope work around the problem rather than force every client into a single service category.',
    'We work with local businesses, community organisations, growing brands and organisations that need practical support to build, improve or communicate something digital. Each project starts with the requirement. We then define the right combination of strategy, technology and creative delivery, with a clear scope and customised quotation.',
  ],
  // Milestones for the About hero — dates as stated in the build pack.
  timeline: [
    { when: 'March 2026', what: 'Australian operations begin' },
    { when: '28 March 2026', what: 'Eid For All 2026 — first client, Multicultural Mailer' },
    { when: '21 April 2026', what: 'Parliament Eid Evening at Queensland Parliament' },
    { when: 'ANZAC Day 2026', what: 'Full-event coverage for Greater Springfield RSL' },
    { when: 'Now', what: 'Ongoing SEO, social content and brand work for local businesses' },
  ],
  facts: [
    { label: 'Australian operations', value: 'Since March 2026' },
    { label: 'First Australian client', value: 'Multicultural Mailer' },
    { label: 'Core capability', value: 'Technology • Digital Growth • Brand • Creative' },
    { label: 'Working model', value: 'Project-specific specialist team coordinated through Catch Global' },
    { label: 'Quote model', value: 'Custom scope and quotation after enquiry review' },
  ],
}

// How a project moves from enquiry to delivery (derived from the pack's quote model).
export const process = [
  { icon: 'mail', title: 'Enquiry', text: 'Share the problem, the result you want, any existing website or system, and your timing. No technical brief needed.' },
  { icon: 'compass', title: 'Review', text: 'We review the requirement, ask the right questions and identify the capability the work needs.' },
  { icon: 'layers', title: 'Scope & quotation', text: 'You receive a tailored scope and customised quotation — not a fixed package.' },
  { icon: 'flag', title: 'Delivery', text: 'A project-specific specialist team delivers, coordinated through Catch Global.' },
]

export const servicesIntro = {
  title: 'Services built around the job that needs to be done.',
  body: 'Catch Global works across technology, digital growth, brand and creative delivery. Services can be engaged individually or combined into one project scope. Because requirements vary, we assess the project first and prepare a tailored quotation rather than publishing fixed online prices.',
}

export const services = [
  {
    id: 'technology-software',
    icon: 'code',
    title: 'Technology & Software',
    card: 'Custom software, SaaS platforms, websites, e-commerce, web applications and mobile apps built around real operational needs.',
    headline: 'Build digital products and systems around the way your organisation actually works.',
    items: ['Custom software development', 'SaaS platform development', 'Web applications', 'Business websites', 'E-commerce', 'iOS/Android or cross-platform mobile applications', 'API and system integration', 'Dashboards', 'Maintenance and technical support'],
    who: 'Suitable for businesses replacing spreadsheets/manual processes, launching a digital product, improving customer self-service, or connecting systems that currently operate separately.',
  },
  {
    id: 'automation',
    icon: 'workflow',
    title: 'Digital Transformation & Automation',
    card: 'Process mapping, workflow digitisation, dashboards, CRM/operations tools, reporting and system integrations that reduce repetitive work.',
    headline: 'Turn repetitive, fragmented processes into clearer digital workflows.',
    items: ['Process mapping', 'Workflow digitisation', 'CRM and client-management systems', 'Operational platforms', 'Digital forms', 'Approval flows', 'Task/project systems', 'Automated notifications', 'Reporting', 'Integrations and business dashboards'],
    who: 'Suitable for organisations that have grown beyond email/spreadsheets or want better visibility over work, clients, projects and internal processes.',
  },
  {
    id: 'ai-data',
    icon: 'spark',
    title: 'AI & Data Innovation',
    card: 'AI-enabled applications, intelligent workflows, data-driven tools and practical integrations designed around an agreed business use case.',
    headline: 'Apply AI where there is a clear use case, data source and business outcome.',
    items: ['AI-enabled applications', 'Conversational interfaces', 'AI-assisted document/content workflows', 'Intelligent automation', 'Data dashboards', 'Analytics', 'Data-driven tools', 'Model/API integration', 'Structured reporting and decision-support interfaces'],
    who: 'All AI work is scoped around privacy, data handling, human review and the specific business problem — not generic claims that every process can or should be automated.',
  },
  {
    id: 'seo-digital-growth',
    icon: 'chart',
    title: 'SEO & Digital Growth',
    card: 'Technical, on-page and local SEO, content planning, social media support, Google Business Profile work, analytics and campaign support.',
    headline: 'Improve how customers find, understand and act on a business online.',
    items: ['SEO audit and baseline', 'Keyword research', 'On-page optimisation', 'Technical SEO priorities', 'Local SEO', 'Google Business Profile support', 'Local landing pages', 'SEO blogs/content', 'Internal linking', 'Backlink opportunity work', 'Analytics', 'Reporting', 'Social media content planning and ongoing digital support'],
    who: 'For local businesses, the priority is search intent, location relevance, Google Business Profile, conversion actions and useful content rather than rankings alone.',
  },
  {
    id: 'brand-creative',
    icon: 'pen',
    title: 'Brand & Creative',
    card: 'Brand establishment, visual identity support, campaign creative, product presentation, graphic design, social content and motion assets.',
    headline: 'Build a consistent brand presence across the website, products, campaigns and social channels.',
    items: ['Brand establishment', 'Brand strategy support', 'Visual identity', 'Design systems', 'Social media creative', 'Motion/reels', 'Campaign creative', 'Product presentation', 'Content planning', 'Copy support', 'Digital collateral and e-commerce visual direction'],
    who: 'Useful for new brands, businesses going through a refresh, or companies whose website/social/product presentation no longer feels consistent.',
  },
  {
    id: 'media-documentation',
    icon: 'film',
    title: 'Media & Digital Documentation',
    card: 'Event documentation, documentary-style video, interviews, highlight content, reels, photography where scoped, and live streaming.',
    headline: 'Capture events, projects and stories in formats that can be used beyond the day itself.',
    items: ['Event documentation', 'Documentary-style video', 'Interviews', 'Event highlights', 'Reels and short-form content', 'Photography where scoped', 'Live streaming', 'Digital content packages and organised media archives'],
    who: 'The aim is to create a useful digital record and a bank of approved content that can support reporting, promotion, community communication and future storytelling.',
  },
]

// Search/filter terms (pack 5, "Services that should appear in the site search/filter").
export const serviceTerms = [
  ['Custom software', 'technology-software'],
  ['SaaS development', 'technology-software'],
  ['Website development', 'technology-software'],
  ['E-commerce', 'technology-software'],
  ['Mobile apps', 'technology-software'],
  ['Process automation', 'automation'],
  ['CRM and business systems', 'automation'],
  ['AI integrations', 'ai-data'],
  ['Data analytics and dashboards', 'ai-data'],
  ['SEO', 'seo-digital-growth'],
  ['Local SEO', 'seo-digital-growth'],
  ['Social media content', 'seo-digital-growth'],
  ['Digital marketing', 'seo-digital-growth'],
  ['Brand establishment', 'brand-creative'],
  ['Graphic design', 'brand-creative'],
  ['Motion/reel editing', 'brand-creative'],
  ['Event documentation', 'media-documentation'],
  ['Documentary video', 'media-documentation'],
  ['Interviews', 'media-documentation'],
  ['Live streaming', 'media-documentation'],
]

export const technology = {
  title: 'Technology should make work clearer, faster or easier to manage.',
  body: 'Our technology capability covers custom software and SaaS platforms, web and mobile applications, process automation, business systems, AI-enabled workflows and data-driven tools. We begin with the business requirement, map the user and operational needs, and then define the right technical approach.',
  capabilities: ['technology-software', 'automation', 'ai-data'],
}

export const products = [
  {
    name: 'SMICEE',
    cover: 'smicee',
    suffix: 'Smart Office',
    tag: 'Business management',
    href: 'https://smicee.com/',
    cta: 'Explore SMICEE',
    text: 'An integrated office and business-management platform designed to connect people, projects, clients and operations within one system.',
    features: ['HR management', 'Project & task management', 'Sales, finance & accounts', 'Client & vendor management', 'CRM workflows', 'Dashboards & automated reporting'],
    blobs: [['#1e5fd6', 0.7, 0.55, 0.25, 0.3], ['#0b2a6b', 0.8, 0.6, 0.8, 0.7], ['#4aa3ff', 0.35, 0.35, 0.7, 0.2]],
  },
  {
    name: 'NextCart',
    cover: 'nextcart',
    suffix: '',
    tag: 'E-commerce operations',
    href: 'https://nextcart.app/',
    cta: 'Explore NextCart',
    text: 'A business and e-commerce platform combining online presence with operational tools.',
    features: ['Website & e-commerce building', 'Business operations management', 'Branding & marketing support', 'Business mobile app', 'WordPress integration'],
    blobs: [['#e8a917', 0.55, 0.5, 0.75, 0.3], ['#1e5fd6', 0.6, 0.55, 0.2, 0.75], ['#0b2a6b', 0.7, 0.6, 0.5, 0.5]],
  },
  {
    name: 'QuickCV',
    cover: 'quickcv',
    suffix: '',
    tag: 'AI-assisted careers',
    href: 'https://createquickcv.com/',
    cta: 'Explore QuickCV',
    text: 'An AI-assisted CV and career-profile platform for job seekers.',
    features: ['ATS-friendly CV generation', 'Job-description-based CV tailoring', 'AI-assisted cover letters', 'Shareable professional profiles', 'Video resume / public profile', 'Multiple CV versions & sync'],
    blobs: [['#f2b632', 0.6, 0.5, 0.5, 0.15], ['#6a3fd8', 0.55, 0.55, 0.3, 0.85], ['#1e5fd6', 0.5, 0.5, 0.85, 0.7]],
  },
  {
    name: 'ConnectAuz',
    cover: 'connectauz',
    suffix: '',
    tag: 'Fleet, workforce & operations',
    href: 'https://www.connectauz.com.au/',
    cta: 'Explore ConnectAuz',
    text: 'An Australian software ecosystem of four linked products for fleet, workforce, sales and project management on one connected platform, built for operations-heavy businesses.',
    features: ['CA Fleet: real-time fleet monitoring, driver allocation and compliance', 'CA Workforce: attendance, timesheets and shift scheduling', 'CA POS: sales, payments, inventory and multi-outlet control', 'CA Project: planning, task assignment and progress tracking', 'Mobile apps and web portals', 'Custom enterprise solutions'],
    blobs: [['#0f9d7a', 0.65, 0.5, 0.3, 0.3], ['#1e5fd6', 0.6, 0.55, 0.8, 0.65], ['#f2b632', 0.4, 0.35, 0.7, 0.15]],
  },
]

export const teamExperience = {
  attribution: 'Selected technology experience from members of our wider delivery team.',
  items: [
    {
      title: 'Village Court Mobile Application',
      org: 'UNDP Bangladesh',
      paragraphs: [
        'A mobile information application designed to make village-court information easier to access and understand, including for users in remote communities and users with different accessibility needs.',
        'The solution used a hybrid mobile approach with user registration, legal information and FAQs, a geographic directory, multimedia content and external-form connections. The project also integrated 22 informational videos and considered offline/limited-connectivity use and colour-accessibility requirements.',
      ],
    },
    {
      title: 'Youth for Integrity',
      org: 'Civic technology platform',
      paragraphs: [
        'A scalable civic-engagement platform designed to support a digital campaign through interactive participation rather than static information alone.',
        'Published project information describes a custom CMS, live pledge and comment feeds with real-time database synchronisation, anonymised analytics, mobile-first design and performance optimisation for sudden traffic increases. The system was designed for future module expansion and backend data collection.',
      ],
    },
  ],
  evidence: ['Custom CMS and web-platform development', 'Mobile application development', 'Accessibility-aware digital design', 'Real-time data features', 'Analytics and behaviour tracking', 'Scalable campaign platforms', 'Content-rich public information systems', 'Offline/limited-connectivity considerations', 'Integration of video and structured information'],
}

// Australian client work (pack section 7). Performance figures are held back
// until client approval, per the pack.
export const work = [
  {
    slug: 'multicultural-mailer',
    client: 'Multicultural Mailer',
    eyebrow: 'Event & digital documentation • First Australian client',
    card: 'Digital documentation for Eid For All 2026 and Parliament Eid Evening 2026, including documentary-style video, interviews and short-form social content.',
    story: [
      'Catch Global began its Australian client work with Multicultural Mailer in March 2026. The assignment was to create more than event footage: the aim was to leave the organisation with a structured digital record that could be used for documentation, reporting and ongoing communication.',
      'The team covered Eid For All 2026 on 28 March 2026 and Parliament Eid Evening 2026 at Queensland Parliament on 21 April 2026. Across the two events, the content package included documentary-style video, interviews and social-first reels/highlight material.',
      'The work established Catch Global’s Australian event-documentation capability and created a repeatable approach for combining long-form records with shorter digital content.',
    ],
    deliverables: ['Event video documentation', 'Documentary-style edit', 'Interviews', 'Reels / short-form social content', 'Digital event archive / documentation package'],
    links: [{ label: 'multiculturalmailer.org.au', href: 'https://multiculturalmailer.org.au/' }],
    tags: ['media'],
    // Full project page at /our-work/multicultural-mailer. Videos supplied
    // 26 Nov 2026 from the team's Google Drive folder; reels compressed into
    // public/work/multicultural-mailer/. The two documentaries are embedded
    // from Drive, so those files must stay shared as "anyone with the link".
    caseStudy: {
      intro: 'Two Eid celebrations, one growing archive: Catch Global filmed Eid For All and the Eid evening at Queensland Parliament for Multicultural Mailer, then cut the footage into community reels, leader interviews and documentary films.',
      cover: { src: '/work/multicultural-mailer/cover', w: 1280, h: 720, alt: 'Guests gathered in the gardens at Queensland Parliament House for the Eid evening, lit at night.' },
      facts: [
        { label: 'Client', value: 'Multicultural Mailer Inc.' },
        { label: 'Events', value: 'Eid For All, 28 March 2026 · Eid evening at Queensland Parliament, 21 April 2026' },
        { label: 'Venues', value: 'Woodridge State High School · Parliament House, Brisbane' },
        { label: 'Scope', value: 'Event filming, interviews, reels, documentaries' },
      ],
      blocks: [
        {
          type: 'reels',
          ratio: '3 / 4',
          eyebrow: 'Eid For All 2026',
          title: 'The community, in its own words.',
          text: [
            'Eid For All brought families from many cultures to Woodridge State High School for a day of food, stalls, performances, face painting and fireworks. Rather than narrate the day, the reels let the people who were there describe it: organisers, volunteers, families and young people, with bold on-screen captions so every reel works with the sound off.',
          ],
          items: [
            { src: '/work/multicultural-mailer/eid-reel-1.mp4', poster: '/work/multicultural-mailer/eid-reel-1-poster.webp', title: 'For every culture', note: 'Event reel · 1 min 36 sec' },
            { src: '/work/multicultural-mailer/eid-reel-2.mp4', poster: '/work/multicultural-mailer/eid-reel-2-poster.webp', title: 'Voices from the day', note: 'Vox-pop reel · 1 min 18 sec' },
            { src: '/work/multicultural-mailer/eid-reel-3.mp4', poster: '/work/multicultural-mailer/eid-reel-3-poster.webp', title: 'Welcome to everyone', note: 'Event reel · 1 min 9 sec' },
          ],
        },
        {
          type: 'films',
          eyebrow: 'Eid at Queensland Parliament',
          title: 'An evening at Parliament House.',
          text: [
            'For the Eid evening at Queensland Parliament, the team filmed the formal program and the gathering in the gardens, and recorded interviews with Members of Parliament and community leaders. The event overview film brings the evening together in under four minutes.',
          ],
          items: [
            { title: 'Eid evening at Queensland Parliament: event overview', note: '3 min 51 sec · plays from Google Drive', poster: '/work/multicultural-mailer/parliament-doc-1280.webp', embed: 'https://drive.google.com/file/d/1dFEsLEH05Ry2EiPJg-GWE8PxNlYDXJ_o/preview' },
          ],
        },
        {
          type: 'reels',
          ratio: '2 / 3',
          eyebrow: 'Interview reels',
          title: 'Leaders on what the evening means.',
          text: [
            'Seven short interview reels were cut from the evening, each built around one speaker with a lower-third title and captions. A selection is shown here.',
          ],
          items: [
            { src: '/work/multicultural-mailer/int-simpson.mp4', poster: '/work/multicultural-mailer/int-simpson-poster.webp', title: 'Hon. Fiona Simpson MP', note: 'Interview reel · 51 sec' },
            { src: '/work/multicultural-mailer/int-power.mp4', poster: '/work/multicultural-mailer/int-power-poster.webp', title: 'Linus Power MP', note: 'Interview reel · 22 sec' },
            { src: '/work/multicultural-mailer/int-oconnor.mp4', poster: '/work/multicultural-mailer/int-oconnor-poster.webp', title: 'Hon. Sam O’Connor MP', note: 'Interview reel · 29 sec' },
            { src: '/work/multicultural-mailer/int-kadri.mp4', poster: '/work/multicultural-mailer/int-kadri-poster.webp', title: 'Ali Kadri, Islamic College of Brisbane', note: 'Interview reel · 50 sec' },
          ],
        },
        {
          type: 'films',
          eyebrow: 'Organisation documentary',
          title: 'The story behind Multicultural Mailer.',
          text: [
            'Alongside the event work, Catch Global produced an overview documentary about Multicultural Mailer itself: how it started, the partnerships it has built, and the programs, workshops and training it now runs for communities across Queensland, told by the people involved.',
          ],
          items: [
            { title: 'Multicultural Mailer overview', note: '4 min 26 sec · plays from Google Drive', poster: '/work/multicultural-mailer/overview-doc-1280.webp', embed: 'https://drive.google.com/file/d/12EootyNNZQHtpmOE1RzuIOxhmwykvpsM/preview' },
          ],
        },
      ],
      steps: ['Film Eid For All', 'Film the Parliament evening and interviews', 'Cut community and interview reels', 'Produce the documentaries'],
    },
  },
  {
    slug: 'greater-springfield-rsl',
    client: 'Greater Springfield RSL Sub-Branch',
    title: 'ANZAC Day 2026',
    eyebrow: 'Campaign creative + event video • Greater Springfield, Queensland',
    card: 'Full-event visual coverage of Greater Springfield RSL’s 2026 ANZAC Day program, documenting the commemorative and community elements of the day.',
    story: [
      'Catch Global provided visual documentation for the Greater Springfield RSL Sub-Branch’s ANZAC Day 2026 event program. The day included the inaugural veterans march into Brighton Homes Arena and the ANZAC Day AFL Cup involving Australian Defence Force and Queensland Fire and Rescue teams.',
      'The coverage focused on preserving the event as a complete visual record, capturing the formal program, community participation and key moments across the day.',
    ],
    deliverables: ['Pre-event invitation artwork', '“What to expect” social carousel (5 slides)', 'Veterans march promo reel', 'Full-event video coverage', 'Event highlight reels', 'Post-event visual documentation'],
    links: [{ label: 'Greater Springfield RSL on Facebook', href: 'https://www.facebook.com/GreaterSpringfieldRSL/' }],
    tags: ['media', 'brand'],
    // Full project page at /our-work/greater-springfield-rsl. Visuals supplied
    // 26 Nov 2026 from the team's Google Drive folder (originals stay there;
    // web exports in public/work/gsrsl-anzac-2026/).
    caseStudy: {
      intro: 'A campaign that ran from invitation to highlight reel: Catch Global built the pre-event social content that told the community what to expect, then filmed the day and turned it into short-form reels.',
      cover: { src: '/work/gsrsl-anzac-2026/invitation', w: 1080, h: 1350, alt: 'ANZAC Day 2026 invitation poster: 25 April, Brighton Homes Arena. Join us for a day of remembrance and community.' },
      facts: [
        { label: 'Client', value: 'Greater Springfield RSL Sub-Branch' },
        { label: 'Event', value: 'ANZAC Day, 25 April 2026' },
        { label: 'Venue', value: 'Brighton Homes Arena, Springfield' },
        { label: 'Scope', value: 'Campaign creative, video production, social content' },
      ],
      blocks: [
        {
          type: 'gallery',
          shape: 'square',
          eyebrow: 'Campaign · before the day',
          title: 'Show what to expect.',
          text: [
            'The campaign opened with an invitation poster for ANZAC Day 2026, setting the date, the venue and the message for the day: remembrance and community. Honour the past, support the present and build the future.',
            'A five-part “What to expect on ANZAC Day” carousel walked families through the program before they arrived: the dawn service, the veterans march, the ceremonial tribute, family activities and the ANZAC Day AFL Cup between the ADF Lions and the QFR Bears. Painted-style artwork kept the series respectful and consistent.',
          ],
          items: [
            { src: '/work/gsrsl-anzac-2026/carousel-1', w: 1080, h: 1080, title: 'Dawn Service', alt: 'Carousel slide: What to expect on ANZAC Day, Dawn Service. A painted light horseman with the Australian flag on the beach at dawn.' },
            { src: '/work/gsrsl-anzac-2026/carousel-2', w: 1080, h: 1080, title: 'Veterans March', alt: 'Carousel slide: Veterans March. Painted veterans and service members marching with flags.' },
            { src: '/work/gsrsl-anzac-2026/carousel-3', w: 1080, h: 1080, title: 'Ceremonial Tribute', alt: 'Carousel slide: Ceremonial Tribute. Service members saluting at the memorial with wreaths.' },
            { src: '/work/gsrsl-anzac-2026/carousel-4', w: 1080, h: 1080, title: 'Family Activities', alt: 'Carousel slide: Family Activities. A young child waving a small Australian flag as the march passes.' },
            { src: '/work/gsrsl-anzac-2026/carousel-5', w: 1080, h: 1080, title: 'AFL Cup', alt: 'Carousel slide: AFL Cup, ADF Lions versus QFR Bears. Teams running through a Lest We Forget banner.' },
          ],
        },
        {
          type: 'reels',
          eyebrow: 'Video · promo and event reels',
          title: 'From the march promo to the final whistle.',
          text: [
            'A promo reel marked a first for the area: the veterans march into Brighton Homes Arena. It combined historical-style footage with the local route to present the march as a proud moment for Greater Springfield.',
            'On the day, the team filmed the formal program and the community moments around it: the Last Post, the march into the arena, the flyover, the AFL Cup matches and the trophy presentation. The footage was edited into short highlight reels for the RSL’s social channels.',
          ],
          items: [
            { src: '/work/gsrsl-anzac-2026/march.mp4', poster: '/work/gsrsl-anzac-2026/march-poster.webp', title: 'Veterans march promo', note: 'Pre-event · 34 sec' },
            { src: '/work/gsrsl-anzac-2026/reel-1.mp4', poster: '/work/gsrsl-anzac-2026/reel-1-poster.webp', title: 'ANZAC Day highlights', note: 'Event reel 01 · 38 sec' },
            { src: '/work/gsrsl-anzac-2026/reel-2.mp4', poster: '/work/gsrsl-anzac-2026/reel-2-poster.webp', title: 'AFL Cup match & trophy', note: 'Event reel 02 · 15 sec' },
          ],
        },
      ],
      steps: ['Invite the community', 'Show what to expect', 'Build momentum for the march', 'Capture the day'],
    },
  },
  {
    slug: 'bangladesh-association-brisbane',
    client: 'Bangladesh Association in Brisbane',
    title: 'Boishakhi Mela 2026',
    eyebrow: 'Bilingual promo + event video • Springfield Central',
    card: 'Visual event documentation and live streaming for a large community festival, extending access beyond the physical venue.',
    story: [
      'For the Bangladesh Association in Brisbane’s Boishakhi Mela, Catch Global combined on-site visual documentation with live streaming. This allowed the event to be recorded for future use while also giving remote audiences a way to follow the program in real time.',
      'The project expanded the Australian media portfolio from post-event documentation into live digital delivery.',
    ],
    deliverables: ['Bilingual promo film (English + Bangla)', 'Motion-graphics event announcement', 'Promo and highlight reels', 'Event video documentation', 'Documentary-style highlights film', 'Live streaming'],
    links: [{ label: 'bab.org.au', href: 'https://www.bab.org.au/' }],
    tags: ['media', 'brand'],
    // Full project page at /our-work/bangladesh-association-brisbane. Videos
    // supplied 26 Nov 2026 from the team's Google Drive folder (originals stay
    // there; web exports and stills in public/work/bab-boishakhi-mela-2026/).
    // The 8-minute highlights film is embedded from Drive, so that file must
    // stay shared as "anyone with the link".
    caseStudy: {
      intro: 'A Bengali New Year festival told in two languages: Catch Global produced the bilingual promo campaign that brought the community out, then filmed the day from the first stall to the last song.',
      cover: { src: '/work/bab-boishakhi-mela-2026/aerial', w: 1280, h: 720, alt: 'Aerial view of Boishakhi Mela at Robelle Domain: stalls and tents around the lawn, the stage at one end, crowds on the grass.' },
      facts: [
        { label: 'Client', value: 'Bangladesh Association in Brisbane Inc. (BAB)' },
        { label: 'Event', value: 'Boishakhi Mela 1433 · Saturday 9 May 2026, 11am–9pm' },
        { label: 'Venue', value: 'Robelle Domain, Springfield Central' },
        { label: 'Scope', value: 'Promo films, motion graphics, event video, reels' },
      ],
      blocks: [
        {
          type: 'films',
          eyebrow: 'Campaign · before the day',
          title: 'One promo, two languages.',
          text: [
            'The promo film spoke to two audiences at once: families who had been before (“you already know the vibe”) and newcomers for whom this would be their first Mela. It previewed the Boishakhi procession, the cultural performances and the headline acts, Protic Hasan and DJ Rafsan.',
            'It was cut in English and in Bangla, so the same campaign could run across the wider community and in Bangla-speaking groups. An animated motion-graphics version carried the event details in Bangla, with Mela artwork of owls, tigers and the Ferris wheel. A vertical reel adapted the English promo for Reels and Stories.',
          ],
          items: [
            {
              title: 'Boishakhi Mela 2026 promo',
              note: '55 sec',
              poster: '/work/bab-boishakhi-mela-2026/promo-poster.webp',
              versions: [
                { label: 'English', src: '/work/bab-boishakhi-mela-2026/promo-en.mp4' },
                { label: 'বাংলা', src: '/work/bab-boishakhi-mela-2026/promo-bn.mp4' },
              ],
            },
            { title: 'Event details, motion graphics (Bangla)', note: '80 sec', poster: '/work/bab-boishakhi-mela-2026/motion-poster.webp', src: '/work/bab-boishakhi-mela-2026/motion.mp4' },
          ],
        },
        {
          type: 'gallery',
          shape: 'wide',
          eyebrow: 'On the day',
          title: 'From the first stall to the last song.',
          text: [
            'The team filmed the Mela across the whole day at Robelle Domain: aerial views of the grounds, the food and clothing stalls, face painting, families in their Boishakh colours, and the stage program of music, dance and performance that ran into the evening concert.',
          ],
          items: [
            { src: '/work/bab-boishakhi-mela-2026/face-paint', w: 1280, h: 720, title: 'Face painting', alt: 'A child painting a pattern on a visitor’s face at the Mela.' },
            { src: '/work/bab-boishakhi-mela-2026/stall', w: 1280, h: 720, title: 'Market stalls', alt: 'A stallholder in front of her clothing stall.' },
            { src: '/work/bab-boishakhi-mela-2026/crowd', w: 1280, h: 720, title: 'Boishakh colours', alt: 'Visitors in red and white Boishakh saris walking across the lawn.' },
            { src: '/work/bab-boishakhi-mela-2026/stage-dance', w: 1280, h: 720, title: 'Stage program', alt: 'Performers in saris dancing on the BAB stage.' },
            { src: '/work/bab-boishakhi-mela-2026/duet', w: 1280, h: 720, title: 'Performances', alt: 'Two performers on stage under coloured stage lights.' },
            { src: '/work/bab-boishakhi-mela-2026/kids', w: 1280, h: 720, title: 'Young performers', alt: 'Two children in matching outfits dancing on stage beside an adult performer.' },
            { src: '/work/bab-boishakhi-mela-2026/concert', w: 1280, h: 720, title: 'Evening concert', alt: 'The evening concert: performers under stage lights and a crowd holding up phones.' },
          ],
        },
        {
          type: 'reels',
          eyebrow: 'Social · vertical cuts',
          title: 'Reels for every channel.',
          text: [
            'Vertical edits carried the campaign and the day onto Facebook and Instagram: the English promo reel ahead of the event, then two highlight reels after it.',
          ],
          items: [
            { src: '/work/bab-boishakhi-mela-2026/promo-reel.mp4', poster: '/work/bab-boishakhi-mela-2026/promo-reel-poster.webp', title: 'Promo reel (English)', note: 'Pre-event · 42 sec' },
            { src: '/work/bab-boishakhi-mela-2026/highlights-reel-1.mp4', poster: '/work/bab-boishakhi-mela-2026/highlights-reel-1-poster.webp', title: 'Event highlights', note: 'Reel 01 · 41 sec' },
            { src: '/work/bab-boishakhi-mela-2026/highlights-reel-2.mp4', poster: '/work/bab-boishakhi-mela-2026/highlights-reel-2-poster.webp', title: 'Event highlights', note: 'Reel 02 · 90 sec' },
          ],
        },
        {
          type: 'films',
          eyebrow: 'The full story',
          title: 'The highlights film.',
          text: [
            'An eight-minute documentary-style highlights film keeps the day as a record for the association. On-screen storytelling lines guide the viewer from “home is not always a place” through the taste of Bangladesh and the stage program to the night’s final performances.',
          ],
          items: [
            { title: 'Boishakhi Mela 2026 highlights film', note: '8 min 15 sec · plays from Google Drive', poster: '/work/bab-boishakhi-mela-2026/concert-1280.webp', embed: 'https://drive.google.com/file/d/1GPwwm0t7CRjsXNPRsK7j8YrRcaBfRhDY/preview' },
          ],
        },
      ],
      steps: ['Bilingual promo films', 'Motion graphics with event details', 'Full-day filming at Robelle Domain', 'Reels and the highlights film'],
    },
  },
  {
    slug: 'fully-promoted-springfield',
    client: 'Fully Promoted Springfield',
    eyebrow: 'Ongoing digital growth • Social content + SEO',
    card: 'Ongoing social media content and SEO support for a local branded workwear, uniforms and promotional-products business in Greater Springfield.',
    story: [
      'Catch Global provides ongoing digital support to Fully Promoted Springfield, combining social media content production with an expanding local SEO program.',
      'The SEO work has focused on building suburb-specific search visibility, creating local landing pages and blogs, strengthening internal links and backlinks, and tracking conversion-oriented search performance across Springfield, Ipswich and surrounding areas.',
      'The social content stream supports consistent product and service communication across the business’s digital channels.',
    ],
    deliverables: ['Monthly social media content creation', 'SEO strategy and implementation', 'Local landing pages', 'SEO blog content', 'Backlink development', 'Google Business Profile / local visibility support', 'Performance reporting'],
    links: [{ label: 'fullypromoted.com.au/stores/springfield', href: 'https://fullypromoted.com.au/stores/springfield' }],
    tags: ['growth'],
    // Full project page at /our-work/fully-promoted-springfield. Visuals are
    // the "Final output" posts from the team's Google Drive folder (26 Nov 2026);
    // web exports in public/work/fully-promoted-springfield/. Client-supplied
    // photos are not shown, nor posts featuring other businesses' brands or
    // contact details. SEO figures stay held until client approval (pack).
    caseStudy: {
      intro: 'Six months of social content for a local branded-apparel store: Catch Global plans and designs the weekly posts and carousels that show Greater Springfield businesses, clubs and teams what Fully Promoted can make for them.',
      cover: { src: '/work/fully-promoted-springfield/roles-5', w: 1080, h: 1350, alt: 'Social post “One brand across every role”: a team in matching branded orange and navy uniforms.' },
      facts: [
        { label: 'Client', value: 'Fully Promoted Springfield' },
        { label: 'Business', value: 'Branded workwear, uniforms and promotional products' },
        { label: 'Timeline', value: 'June 2026 – ongoing' },
        { label: 'Scope', value: 'Monthly social content, carousels, local SEO' },
      ],
      blocks: [
        {
          type: 'series',
          eyebrow: 'Social content · carousels',
          title: 'Carousels built around what customers ask.',
          text: [
            'Each month mixes product, audience and timing. Carousels do the explaining: how a club jersey is built up piece by piece, how one brand can work across every role in a team, why comfort and accessibility matter in a uniform, and which branded gifts people actually keep.',
            'Every post follows one visual system (the Fully Promoted blue, bold condensed headlines, the store’s contact strip) so the feed reads as one brand from week to week.',
          ],
          items: [
            {
              title: 'Ready to design your club jersey?',
              note: 'Sports carousel · July',
              ratio: '1 / 1',
              slides: [
                { src: '/work/fully-promoted-springfield/jersey-1', alt: 'What can you add to a sublimated sports jersey? Cover slide with a green and white kit.' },
                { src: '/work/fully-promoted-springfield/jersey-2', alt: 'Club crest on the jersey.' },
                { src: '/work/fully-promoted-springfield/jersey-3', alt: 'Sponsor logos on the jersey.' },
                { src: '/work/fully-promoted-springfield/jersey-4', alt: 'Player name and number.' },
                { src: '/work/fully-promoted-springfield/jersey-5', alt: 'Sleeve details.' },
                { src: '/work/fully-promoted-springfield/jersey-6', alt: 'Custom colours and patterns.' },
                { src: '/work/fully-promoted-springfield/jersey-7', alt: 'Ready to design your club jersey?' },
              ],
            },
            {
              title: 'One brand across every role',
              note: 'Uniforms carousel · November',
              ratio: '4 / 5',
              slides: [
                { src: '/work/fully-promoted-springfield/roles-1', alt: 'One team, different roles: staff in branded orange polos.' },
                { src: '/work/fully-promoted-springfield/roles-2', alt: 'Office: smart business shirts.' },
                { src: '/work/fully-promoted-springfield/roles-3', alt: 'Field crew: practical workwear.' },
                { src: '/work/fully-promoted-springfield/roles-4', alt: 'Customer service: comfortable polos.' },
                { src: '/work/fully-promoted-springfield/roles-5', alt: 'One brand across every role.' },
              ],
            },
            {
              title: 'Does your uniform work for everyone?',
              note: 'Comfort and accessibility carousel · November',
              ratio: '4 / 5',
              slides: [
                { src: '/work/fully-promoted-springfield/comfort-1', alt: 'Does your uniform work for everyone? Cover slide.' },
                { src: '/work/fully-promoted-springfield/comfort-2', alt: 'Comfort and movement matter: fitted polos.' },
                { src: '/work/fully-promoted-springfield/comfort-3', alt: 'Comfort and movement matter: hi-vis polo.' },
                { src: '/work/fully-promoted-springfield/comfort-4', alt: 'Consider accessibility and practical needs.' },
                { src: '/work/fully-promoted-springfield/comfort-5', alt: 'Better uniform choices start with listening.' },
              ],
            },
            {
              title: '5 branded gifts people actually use',
              note: 'Promotional products carousel · October',
              ratio: '4 / 5',
              slides: [
                { src: '/work/fully-promoted-springfield/gifts-1', alt: '5 branded gifts people actually use: cover slide.' },
                { src: '/work/fully-promoted-springfield/gifts-2', alt: 'Drinkware: branded bottles and tumblers.' },
                { src: '/work/fully-promoted-springfield/gifts-3', alt: 'Cooler bags.' },
                { src: '/work/fully-promoted-springfield/gifts-4', alt: 'Notebooks with your logo.' },
                { src: '/work/fully-promoted-springfield/gifts-5', alt: 'Tech items.' },
              ],
            },
            {
              title: 'One brand. Many products.',
              note: 'Range carousel · August',
              ratio: '1 / 1',
              slides: [
                { src: '/work/fully-promoted-springfield/products-1', alt: 'One brand, many products: polos, shirts and hi-vis on a rack.' },
                { src: '/work/fully-promoted-springfield/products-2', alt: 'Uniforms: yellow and blue work shirts.' },
                { src: '/work/fully-promoted-springfield/products-3', alt: 'Workwear: navy polo and hi-vis shirt.' },
                { src: '/work/fully-promoted-springfield/products-4', alt: 'Promotional items for local businesses.' },
              ],
            },
          ],
        },
        {
          type: 'series',
          eyebrow: 'Social content · single posts',
          title: 'Single posts that keep the feed moving.',
          text: [
            'Between carousels, single posts tie the range to the moment: spring workwear, end-of-year gifting, National Agriculture Day, safety checks before the busy season, and practical tips such as getting the logo size right on a uniform. Product spotlights put caps, tees and the full uniform range in front of local buyers.',
          ],
          items: [
            {
              title: 'Seasonal and practical posts',
              note: 'Static posts · July – November',
              unit: 'posts',
              ratio: '4 / 5',
              slides: [
                { src: '/work/fully-promoted-springfield/single-1', alt: 'Is your logo too small? Logo size matters on uniforms.' },
                { src: '/work/fully-promoted-springfield/single-2', alt: 'Old team kit versus one consistent club look: before and after.' },
                { src: '/work/fully-promoted-springfield/single-3', alt: 'Recognise great work: custom awards and gifts for employees.' },
                { src: '/work/fully-promoted-springfield/single-4', alt: 'Custom embroidered hats for service teams.' },
                { src: '/work/fully-promoted-springfield/single-5', alt: 'Spring workwear ready? Lightweight, breathable, branded.' },
                { src: '/work/fully-promoted-springfield/single-6', alt: 'Is your team safety ready? Hi-vis workwear.' },
                { src: '/work/fully-promoted-springfield/single-7', alt: 'Your team is the first ad customers see.' },
                { src: '/work/fully-promoted-springfield/single-8', alt: 'A cap can finish the uniform.' },
                { src: '/work/fully-promoted-springfield/single-9', alt: 'Our farmers, our future: celebrating National Agriculture Day.' },
                { src: '/work/fully-promoted-springfield/single-10', alt: 'Christmas gifting starts now: branded cooler bag and drinkware.' },
              ],
            },
            {
              title: 'Product spotlights',
              note: 'Static posts',
              unit: 'posts',
              ratio: '1 / 1',
              slides: [
                { src: '/work/fully-promoted-springfield/spotlight-1', alt: 'Custom uniforms in Springfield QLD: polos, shirts, jackets and caps.' },
                { src: '/work/fully-promoted-springfield/spotlight-2', alt: 'Premium custom caps: add your logo.' },
                { src: '/work/fully-promoted-springfield/spotlight-3', alt: 'Premium T-shirt spotlight on a hanger.' },
                { src: '/work/fully-promoted-springfield/spotlight-4', alt: 'Premium T-shirt spotlight in a city setting.' },
              ],
            },
          ],
        },
      ],
      steps: ['Plan the month around products and dates', 'Design carousels and single posts', 'Keep one visual system', 'Publish weekly alongside local SEO'],
    },
  },
  {
    slug: 'fully-promoted-tingalpa',
    client: 'Fully Promoted Tingalpa',
    eyebrow: 'Ongoing digital growth • Social content + local SEO',
    card: 'Social media content and local SEO support focused on helping the Tingalpa store appear for high-intent uniform, workwear, embroidery and promotional-product searches.',
    story: [
      'Catch Global supports Fully Promoted Tingalpa with social media content and a local SEO program covering technical priorities, location/service pages, content, backlinks, Google Business Profile activity and search-performance monitoring.',
      'The first campaign month concentrated on building the search foundation and extending local relevance into nearby Brisbane bayside and southside suburbs.',
    ],
    deliverables: ['Social media content creation', 'Local and service landing pages', 'SEO blogs', 'Backlink development', 'Google Business Profile posts', 'On-page and technical SEO', 'Local search reporting'],
    links: [{ label: 'fullypromoted.com.au/stores/tingalpa', href: 'https://fullypromoted.com.au/stores/tingalpa' }],
    tags: ['growth'],
    // Full project page at /our-work/fully-promoted-tingalpa. Visuals are the
    // designed posts from the team's Google Drive folder (26 Nov 2026); web
    // exports in public/work/fully-promoted-tingalpa/. Client-supplied photos,
    // posts showing other businesses' branding and the not-yet-published
    // November week 4 post are left out.
    caseStudy: {
      intro: 'Social content that matches the store’s search strategy: Catch Global designs the weekly posts that put Fully Promoted Tingalpa’s uniforms, workwear, sportswear and gifts in front of businesses, schools and clubs across Brisbane’s bayside and southside.',
      cover: { src: '/work/fully-promoted-tingalpa/roles-6', w: 1080, h: 1080, alt: 'Social post “Different roles. One consistent brand.”: branded shirts, polos and hi-vis in one colour scheme.' },
      facts: [
        { label: 'Client', value: 'Fully Promoted Tingalpa' },
        { label: 'Business', value: 'Uniforms, workwear, embroidery and promotional products' },
        { label: 'Timeline', value: 'July 2026 – ongoing' },
        { label: 'Scope', value: 'Weekly social content, carousels, local SEO' },
      ],
      blocks: [
        {
          type: 'series',
          eyebrow: 'Social content · campaigns',
          title: 'Content planned around the searches that matter.',
          text: [
            'The social calendar mirrors the SEO plan: each month focuses on a product line or audience that Tingalpa wants to be found for. July launched custom sublimated sportswear for clubs and schools; August worked through uniforms sector by sector; November showed how one supplier can dress every role in a business.',
            'A consistent template (deep blue, bold condensed type, “100% premium print quality” texture and the store’s contact strip) makes every post instantly recognisable as Fully Promoted Tingalpa.',
          ],
          items: [
            {
              title: 'One supply chain, different uniform needs',
              note: 'Carousel · November',
              ratio: '1 / 1',
              slides: [
                { src: '/work/fully-promoted-tingalpa/roles-1', alt: 'One supply chain, different uniform needs: cover slide with a team in hi-vis.' },
                { src: '/work/fully-promoted-tingalpa/roles-2', alt: 'One supply chain, practical workwear: hi-vis polo with your logo.' },
                { src: '/work/fully-promoted-tingalpa/roles-3', alt: 'Delivery drivers: a professional appearance.' },
                { src: '/work/fully-promoted-tingalpa/roles-4', alt: 'Yard and site crew: visibility and function.' },
                { src: '/work/fully-promoted-tingalpa/roles-5', alt: 'Office and support: smart and branded.' },
                { src: '/work/fully-promoted-tingalpa/roles-6', alt: 'Different roles, one consistent brand.' },
              ],
            },
            {
              title: 'Custom sportswear launch',
              note: 'Campaign series · July',
              ratio: '1 / 1',
              slides: [
                { src: '/work/fully-promoted-tingalpa/sport-1', alt: 'Custom sublimated sportswear launch post.' },
                { src: '/work/fully-promoted-tingalpa/sport-2', alt: 'Custom jerseys made for your team.' },
                { src: '/work/fully-promoted-tingalpa/sport-3', alt: 'Sportswear for clubs, schools and teams.' },
                { src: '/work/fully-promoted-tingalpa/sport-4', alt: 'Training wear and team apparel.' },
                { src: '/work/fully-promoted-tingalpa/sport-5', alt: 'Why choose sublimated sportswear?' },
                { src: '/work/fully-promoted-tingalpa/sport-6', alt: 'Need custom sportswear? Get a quote today.' },
              ],
            },
            {
              title: 'Uniforms for every sector',
              note: 'Campaign series · August',
              ratio: '1 / 1',
              slides: [
                { src: '/work/fully-promoted-tingalpa/sector-1', alt: 'Uniforms that build first impressions.' },
                { src: '/work/fully-promoted-tingalpa/sector-2', alt: 'School uniforms made for a smart start.' },
                { src: '/work/fully-promoted-tingalpa/sector-3', alt: 'Hospitality uniforms that work as hard as your team.' },
                { src: '/work/fully-promoted-tingalpa/sector-4', alt: 'Branded hi-vis workwear for trade teams.' },
                { src: '/work/fully-promoted-tingalpa/sector-5', alt: 'Comfortable uniforms for care teams.' },
                { src: '/work/fully-promoted-tingalpa/sector-6', alt: 'Get event-ready with branded uniforms.' },
              ],
            },
          ],
        },
        {
          type: 'series',
          eyebrow: 'Social content · single posts',
          title: 'Timely, useful posts between campaigns.',
          text: [
            'Single posts keep the store present all month: seasonal moments such as National Recycling Week, National Agriculture Day and end-of-year gifting, plus practical advice that helps buyers order with confidence, from logos that look great on screen but not on fabric to planning childcare uniforms for next year.',
          ],
          items: [
            {
              title: 'Seasonal moments',
              note: 'Static posts · September – November',
              unit: 'posts',
              ratio: '1 / 1',
              slides: [
                { src: '/work/fully-promoted-tingalpa/season-1', alt: 'National Recycling Week: 4 ways to extend uniform life.' },
                { src: '/work/fully-promoted-tingalpa/season-2', alt: 'National Agriculture Day, 20 November: our farmers, our future.' },
                { src: '/work/fully-promoted-tingalpa/season-3', alt: 'Get your team ready for end-of-year events.' },
                { src: '/work/fully-promoted-tingalpa/season-4', alt: 'Christmas gift packs that carry your brand.' },
                { src: '/work/fully-promoted-tingalpa/season-5', alt: 'Start planning your Christmas branded gifts early.' },
                { src: '/work/fully-promoted-tingalpa/season-6', alt: 'Staff gift packs that carry your brand.' },
              ],
            },
            {
              title: 'Practical advice',
              note: 'Static posts · September – November',
              unit: 'posts',
              ratio: '1 / 1',
              slides: [
                { src: '/work/fully-promoted-tingalpa/practical-1', alt: 'Great on screen, bad on fabric? Logo artwork advice.' },
                { src: '/work/fully-promoted-tingalpa/practical-2', alt: 'Workwear that fits your team.' },
                { src: '/work/fully-promoted-tingalpa/practical-3', alt: 'Healthcare uniforms that need to do two jobs.' },
                { src: '/work/fully-promoted-tingalpa/practical-4', alt: 'Planning your childcare uniforms for 2027?' },
                { src: '/work/fully-promoted-tingalpa/practical-5', alt: 'Branded drinkware is the new business card.' },
                { src: '/work/fully-promoted-tingalpa/practical-6', alt: 'Promote your brand beyond the uniform.' },
              ],
            },
          ],
        },
      ],
      steps: ['Align the calendar with the SEO plan', 'Run a monthly campaign theme', 'Fill the gaps with timely single posts', 'Publish weekly, report monthly'],
    },
  },
  {
    slug: 'spice-dine',
    client: 'Spice Dine',
    title: 'Woolloongabba',
    eyebrow: 'Ongoing digital support • Hospitality',
    card: 'Social media content and SEO/digital growth support for a Bangladeshi restaurant in Woolloongabba.',
    story: [
      'Catch Global supports Spice Dine with ongoing digital content and search-focused marketing work designed to keep the restaurant visible, current and locally relevant online.',
      'The content work covers regular social media creative and reel/video content, while the SEO work supports local discovery around Woolloongabba and Brisbane food searches.',
    ],
    deliverables: ['Social media content creation', 'Reels / short-form video content', 'SEO / local digital growth support'],
    links: [{ label: 'Spice Dine on Facebook', href: 'https://www.facebook.com/profile.php?id=61574995122363' }],
    tags: ['growth', 'brand'],
    // Full project page at /our-work/spice-dine. Visuals are the designed posts
    // and reels from the team's Google Drive folder (26 Nov 2026); web exports
    // in public/work/spice-dine/. Raw phone photos of dishes and content
    // scheduled for December are left out.
    caseStudy: {
      intro: 'Making a new Bangladeshi restaurant the obvious choice in Woolloongabba: Catch Global introduced Spice Dine to Brisbane with a launch series built on its signature dishes, then kept the feed full of weekly offers, polls and short food reels.',
      cover: { src: '/work/spice-dine/launch-1', w: 1080, h: 1080, alt: 'Launch post “Welcome to Spice Dine”: a spread of dishes in front of the restaurant, with a location pin.' },
      facts: [
        { label: 'Client', value: 'Spice Dine · Bangladeshi restaurant' },
        { label: 'Location', value: 'Woolloongabba, Brisbane' },
        { label: 'Timeline', value: 'Launch series, then September – November 2026' },
        { label: 'Scope', value: 'Social posts, carousels, reels, local SEO' },
      ],
      blocks: [
        {
          type: 'series',
          eyebrow: 'Launch series',
          title: 'Introducing Spice Dine to Brisbane.',
          text: [
            'The first weeks set up who Spice Dine is: a welcome post, a clear position as authentic Bangladeshi food in Brisbane, and signature dishes such as tehari and chicken roast, each given its own hero post. A breakfast post introduced the morning menu.',
          ],
          items: [
            {
              title: 'Launch posts',
              note: 'Weeks 1–3',
              unit: 'posts',
              ratio: '1 / 1',
              slides: [
                { src: '/work/spice-dine/launch-1', alt: 'Welcome to Spice Dine: dishes in front of the restaurant.' },
                { src: '/work/spice-dine/launch-2', alt: 'Authentic Bangladeshi food in Brisbane: a pot of tehari.' },
                { src: '/work/spice-dine/launch-3', alt: 'Signature dish: tehari.' },
                { src: '/work/spice-dine/launch-4', alt: 'Signature dish: chicken roast.' },
                { src: '/work/spice-dine/launch-5', alt: 'Start your day with Spice Dine: paratha breakfast.' },
              ],
            },
          ],
        },
        {
          type: 'reels',
          ratio: '4 / 5',
          eyebrow: 'Reels',
          title: 'Food that moves.',
          text: [
            'Short reels do what a still post cannot: steam rising off a curry, paratha being folded, lassi being poured. Later reels turn the menu into a game (“This or that?”, “Which one would you pick?”) to get followers commenting.',
          ],
          items: [
            { src: '/work/spice-dine/reel-flavour.mp4', poster: '/work/spice-dine/reel-flavour-poster.webp', title: 'Flavour in every bite', note: 'Signature dishes · 35 sec' },
            { src: '/work/spice-dine/reel-weekend.mp4', poster: '/work/spice-dine/reel-weekend-poster.webp', title: 'Build your weekend', note: 'Weekend breakfast · 35 sec' },
            { src: '/work/spice-dine/reel-thisorthat.mp4', poster: '/work/spice-dine/reel-thisorthat-poster.webp', title: 'This or that?', note: 'Engagement reel · 29 sec' },
            { src: '/work/spice-dine/reel-threemeals.mp4', poster: '/work/spice-dine/reel-threemeals-poster.webp', title: 'Three meals, three prices', note: 'Offer reel · 24 sec' },
          ],
        },
        {
          type: 'series',
          eyebrow: 'Weekly content',
          title: 'A reason to visit every week.',
          text: [
            'From September the calendar moved to a steady rhythm of single posts and carousels: breakfast, lunch and weekend specials, combos and drinks, with offer posts that state the price up front. A bold red-and-gold template keeps every post recognisably Spice Dine.',
          ],
          items: [
            {
              title: 'Three lunch picks. Which one is yours?',
              note: 'Offer carousel · November',
              ratio: '4 / 5',
              slides: [
                { src: '/work/spice-dine/lunch-1', alt: 'Lunch break? Pick your plate: cover slide.' },
                { src: '/work/spice-dine/lunch-2', alt: 'Fish and chips lunch offer.' },
                { src: '/work/spice-dine/lunch-3', alt: 'Burger combo lunch offer.' },
                { src: '/work/spice-dine/lunch-4', alt: 'Kebab wrap combo lunch offer.' },
                { src: '/work/spice-dine/lunch-5', alt: 'Three lunch picks: which one is yours?' },
              ],
            },
            {
              title: 'Single posts',
              note: 'Static posts · September – November',
              unit: 'posts',
              ratio: '4 / 5',
              slides: [
                { src: '/work/spice-dine/posts-1', alt: 'Bangla heart, Asian twist: fried chicken and rice.' },
                { src: '/work/spice-dine/posts-2', alt: 'Your weekend deserves a proper breakfast.' },
                { src: '/work/spice-dine/posts-3', alt: 'Lunch sorted: kebab wrap combo.' },
                { src: '/work/spice-dine/posts-4', alt: 'Good food tastes better together: family night.' },
                { src: '/work/spice-dine/posts-5', alt: 'Friday craving? Keep it crispy: fish and chips.' },
                { src: '/work/spice-dine/posts-6', alt: 'Sip something different: lassi and drinks.' },
                { src: '/work/spice-dine/posts-7', alt: 'Something for every appetite: burger and wrap box.' },
                { src: '/work/spice-dine/posts-8', alt: 'A proper start to your weekend: breakfast sets.' },
                { src: '/work/spice-dine/posts-9', alt: 'So, what are you having today? The menu at a glance.' },
                { src: '/work/spice-dine/posts-10', alt: 'Family burger deal for dinner plans.' },
                { src: '/work/spice-dine/posts-11', alt: 'Large HSP: your Saturday night pick.' },
              ],
            },
          ],
        },
      ],
      steps: ['Position the restaurant', 'Hero the signature dishes', 'Keep a weekly rhythm', 'Drive visits with offers and reels'],
    },
  },
  {
    slug: 'balanti',
    client: 'BALANTI',
    eyebrow: 'Brand establishment • E-commerce • Product content',
    card: 'Brand-establishment and digital-launch support for an online Australian footwear brand, covering strategy, product presentation, website/e-commerce coordination, SEO and social planning.',
    story: [
      'Catch Global is supporting BALANTI as the footwear brand builds its Australian digital presence. The work is broader than social media: it combines brand establishment, website/e-commerce presentation, product imagery, content planning and search strategy.',
      'The project has included a three-month integrated marketing strategy, product photography, website product mock-up development and corrections, content/SEO planning, product naming and merchandising feedback, and detailed website QA to improve product ordering, colour accuracy, sizing information, policies and the overall shopping experience.',
      'The aim is to create a consistent digital system in which product visuals, website information, SEO and social content all present the brand in the same way.',
    ],
    deliverables: ['Brand-establishment support', 'Three-month marketing strategy', 'Product photography for website/social use', 'Product mock-ups and visual correction', 'Website/e-commerce content and QA', 'SEO strategy', 'Social media content planning', 'Product naming / merchandising feedback'],
    links: [{ label: 'balanti.com.au', href: 'https://www.balanti.com.au/' }],
    tags: ['brand', 'growth'],
    // Full project page at /our-work/balanti. Visuals supplied 26 Nov 2026 from
    // the team's Google Drive folder; web exports in public/work/balanti-2026/.
    // Only content already published (October + early November) is shown:
    // posts scheduled for December and the Black Friday offer are left out.
    caseStudy: {
      intro: 'Building a footwear brand’s digital presence one step at a time: Catch Global photographed and retouched the range for the website, then turned it into a weekly social program of carousels, single posts and reels.',
      cover: { src: '/work/balanti-2026/cover', w: 1600, h: 716, alt: 'BALANTI campaign banner, “Every journey begins with a step”: brogues, a Chelsea boot, boat shoes, loafers and sneakers arranged on dark rocks.' },
      facts: [
        { label: 'Client', value: 'BALANTI · Shoemakers since 2000' },
        { label: 'Market', value: 'Online footwear, Australia' },
        { label: 'Timeline', value: 'September – November 2026 (ongoing)' },
        { label: 'Scope', value: 'Product photography, retouching, social content, reels' },
      ],
      blocks: [
        {
          type: 'gallery',
          shape: 'wide',
          eyebrow: 'Product photography',
          title: 'A consistent catalogue for the website.',
          text: [
            'Each style was photographed and retouched to one standard: the same warm studio background, the same lighting and angles, and colour corrected so the shoe on screen matches the shoe in the box. Detail shots of soles and materials answer the questions shoppers ask before they buy.',
            'Rounds of corrections with the client tightened colour accuracy across the range before the images went onto product pages.',
          ],
          items: [
            { src: '/work/balanti-2026/product-sneaker-taupe-blue', w: 1280, h: 853, title: 'Suede sneaker, taupe and blue', alt: 'Pair of taupe suede sneakers with a blue side stripe on a cream background.' },
            { src: '/work/balanti-2026/product-boot-tan', w: 1280, h: 853, title: 'Lace-up boot, tan', alt: 'Close-up of tan nubuck lace-up boots with side zips.' },
            { src: '/work/balanti-2026/product-derby-brown', w: 1280, h: 853, title: 'Leather derby, brown', alt: 'Brown leather lace-up dress shoe in profile on a cream background.' },
            { src: '/work/balanti-2026/product-sneaker-black-white', w: 1280, h: 853, title: 'Leather sneaker, black and white', alt: 'Pair of black leather sneakers with white soles and white laces.' },
            { src: '/work/balanti-2026/product-oxford-black', w: 1280, h: 853, title: 'Cap-toe oxford, black', alt: 'Pair of black leather cap-toe oxford shoes.' },
            { src: '/work/balanti-2026/product-chelsea-suede', w: 1280, h: 853, title: 'Chelsea boot, brown suede', alt: 'Pair of brown suede Chelsea boots with elastic sides.' },
            { src: '/work/balanti-2026/product-chukka-sand', w: 1280, h: 853, title: 'Chukka boot, sand', alt: 'Sand suede chukka boot with a navy rubber sole.' },
            { src: '/work/balanti-2026/product-boot-black', w: 1280, h: 853, title: 'Zip boot, black', alt: 'Black leather ankle boot with a side zip.' },
            { src: '/work/balanti-2026/product-sole-tread', w: 1280, h: 853, title: 'Detail: moulded rubber sole', alt: 'Underside of a shoe showing the navy moulded rubber tread.' },
          ],
        },
        {
          type: 'series',
          eyebrow: 'Social content',
          title: 'A weekly program that teaches, not just sells.',
          text: [
            'The social calendar was planned week by week around how people actually shop for shoes online: which style suits which occasion, what the materials are, and what to check before ordering. Carousels carry the explaining; single posts keep the feed active between them.',
          ],
          items: [
            {
              title: 'Know your shoes',
              note: 'Educational carousel · November',
              slides: [
                { src: '/work/balanti-2026/social-know-1', alt: 'Know your shoes: cover slide.' },
                { src: '/work/balanti-2026/social-know-2', alt: 'Cap-toe: an extra piece of leather across the toe.' },
                { src: '/work/balanti-2026/social-know-3', alt: 'Brogue: decorative punched detailing.' },
                { src: '/work/balanti-2026/social-know-4', alt: 'Loafer: no laces, just slip on.' },
                { src: '/work/balanti-2026/social-know-5', alt: 'Boat shoe: laces that wrap around the collar.' },
                { src: '/work/balanti-2026/social-know-6', alt: 'Chelsea: ankle boot with elastic sides.' },
                { src: '/work/balanti-2026/social-know-7', alt: 'Save this for later.' },
              ],
            },
            {
              title: '5 shoes, 5 plans',
              note: 'Occasion carousel · October, week 1',
              slides: [
                { src: '/work/balanti-2026/social-plans-1', alt: '5 shoes, 5 different plans: cover slide with the range.' },
                { src: '/work/balanti-2026/social-plans-2', alt: 'Dinner: step it up, with black brogues.' },
                { src: '/work/balanti-2026/social-plans-3', alt: 'Which pair fits your week?' },
                { src: '/work/balanti-2026/social-plans-4', alt: 'Work: keep it sharp, with black loafers.' },
                { src: '/work/balanti-2026/social-plans-5', alt: 'Weekend: keep it easy, with taupe sneakers.' },
                { src: '/work/balanti-2026/social-plans-6', alt: 'Smart casual: relax the rules, with white sneakers.' },
              ],
            },
            {
              title: 'Which sneaker is yours?',
              note: 'Range carousel · October, week 2',
              slides: [
                { src: '/work/balanti-2026/social-sneaker-1', alt: 'Which BALANTI sneaker is yours? Cover slide.' },
                { src: '/work/balanti-2026/social-sneaker-2', alt: 'Clean. Simple. Easy to pair: white leather sneaker.' },
                { src: '/work/balanti-2026/social-sneaker-3', alt: 'Suede texture with leather detail: taupe and blue sneaker.' },
                { src: '/work/balanti-2026/social-sneaker-4', alt: 'A smarter everyday direction: brown leather sneaker.' },
                { src: '/work/balanti-2026/social-sneaker-5', alt: 'Which one fits yours? The sneakers side by side.' },
              ],
            },
            {
              title: 'Look beyond the outside',
              note: 'Materials carousel · October, week 3',
              slides: [
                { src: '/work/balanti-2026/social-materials-1', alt: 'Look beyond the outside: cover slide.' },
                { src: '/work/balanti-2026/social-materials-2', alt: 'The upper: leather, suede or nubuck.' },
                { src: '/work/balanti-2026/social-materials-3', alt: 'The lining: natural cow leather.' },
                { src: '/work/balanti-2026/social-materials-4', alt: 'Details you may not notice at first glance.' },
                { src: '/work/balanti-2026/social-materials-5', alt: 'The outsole: moulded rubber.' },
                { src: '/work/balanti-2026/social-materials-6', alt: 'Underfoot: leather sock liner and memory foam.' },
              ],
            },
            {
              title: 'Before you order',
              note: 'Shopping-help carousel · October, week 4',
              slides: [
                { src: '/work/balanti-2026/social-order-1', alt: 'Before you order BALANTI: cover slide.' },
                { src: '/work/balanti-2026/social-order-2', alt: 'Size? Start with the size guide.' },
                { src: '/work/balanti-2026/social-order-3', alt: 'Delivery? Check current delivery information.' },
                { src: '/work/balanti-2026/social-order-4', alt: 'Returns or exchanges? Review the current policy.' },
                { src: '/work/balanti-2026/social-order-5', alt: 'Payment? See options at checkout.' },
                { src: '/work/balanti-2026/social-order-6', alt: 'Know the details, then choose your pair.' },
              ],
            },
            {
              title: 'Single posts',
              note: 'Static posts · October',
              unit: 'posts',
              slides: [
                { src: '/work/balanti-2026/social-single-1', alt: 'Leather or suede? Which texture fits your style?' },
                { src: '/work/balanti-2026/social-single-2', alt: 'Colour without overdoing it: retro sneaker in olive.' },
                { src: '/work/balanti-2026/social-single-3', alt: 'Black never needs to try too hard: black boots.' },
                { src: '/work/balanti-2026/social-single-4', alt: 'Ordering shoes online? A checklist for choosing your size.' },
                { src: '/work/balanti-2026/social-single-5', alt: 'One style, wear it your way: brown leather sneaker.' },
              ],
            },
          ],
        },
        {
          type: 'reels',
          ratio: '4 / 5',
          eyebrow: 'Video · reels',
          title: 'Short videos that ask for a reaction.',
          text: [
            'Reels put the range in motion and give followers a reason to reply: a brand film for everyday wear, a “you can keep only one” sneaker poll, and a side-by-side explainer of cap-toe and brogue styles that ends on a question.',
          ],
          items: [
            { src: '/work/balanti-2026/reel-everyday.mp4', poster: '/work/balanti-2026/reel-everyday-poster.webp', title: 'Designed for everyday', note: 'Brand reel · 32 sec' },
            { src: '/work/balanti-2026/reel-abc.mp4', poster: '/work/balanti-2026/reel-abc-poster.webp', title: 'A, B or C?', note: 'Engagement reel · 24 sec' },
            { src: '/work/balanti-2026/reel-captoe.mp4', poster: '/work/balanti-2026/reel-captoe-poster.webp', title: 'Cap-toe or brogue?', note: 'Style explainer · 27 sec' },
          ],
        },
      ],
      steps: ['Photograph the range', 'Retouch and colour-correct', 'Plan the weekly content', 'Publish carousels, posts and reels'],
    },
  },
]

// Client/name strip order (pack 7). Names only: logos need client permission.
export const clients = [
  'Multicultural Mailer',
  'Greater Springfield RSL Sub-Branch',
  'Bangladesh Association in Brisbane',
  'Fully Promoted Springfield',
  'Fully Promoted Tingalpa',
  'Spice Dine',
  'BALANTI',
  'SCIREX',
]

// Logo ticker on Our Work (added 29 Nov 2026 at the client's request). Client
// logos were taken from each client's own website (GSRSL: its Facebook page);
// product logos from the product teams' files. Trimmed webp in public/logos/.
// `badge` marks square/round marks that need more height than wordmarks;
// `wide` lets very long wordmarks use more width.
export const logoTicker = {
  clients: [
    { name: 'Multicultural Mailer', logo: '/logos/multicultural-mailer.webp' },
    { name: 'Greater Springfield RSL Sub-Branch', logo: '/logos/gsrsl.webp', badge: true },
    { name: 'Bangladesh Association in Brisbane', logo: '/logos/bab.webp' },
    { name: 'Fully Promoted (Springfield & Tingalpa)', logo: '/logos/fully-promoted.webp' },
    { name: 'Spice Dine', logo: '/logos/spice-dine.webp', badge: true },
    { name: 'BALANTI', logo: '/logos/balanti.webp' },
    { name: 'SCIREX', logo: '/logos/scirex.webp' },
  ],
  products: [
    { name: 'SMICEE', logo: '/logos/smicee.webp' },
    { name: 'NextCart', logo: '/logos/nextcart.webp' },
    { name: 'QuickCV', logo: '/logos/quickcv.webp' },
    { name: 'ConnectAuz', logo: '/logos/connectauz.svg', wide: true },
  ],
}

export const workFilters = [
  { id: 'all', label: 'All work' },
  { id: 'media', label: 'Media & documentation' },
  { id: 'growth', label: 'SEO & digital growth' },
  { id: 'brand', label: 'Brand & content' },
]

// Team (pack 9). Only cards whose public name/title are settled are published.
// Photos are shown for Leadership & Operations only; other groups use initials cards.
export const team = {
  title: 'A multidisciplinary team for technology, digital growth and creative delivery.',
  body: 'Catch Global coordinates client strategy, project management and delivery through a team covering business operations, software development, digital marketing, branding, design and media production. Team members are brought into projects according to the skills required.',
  groups: [
    {
      id: 'leadership',
      label: 'Leadership & Operations',
      people: [
        { name: 'Aktaruzzaman Rasel', photo: '/team/aktaruzzaman-rasel.webp', role: 'Managing Director', bio: 'Leads business administration, client onboarding and commercial coordination for Catch Global.' },
        { name: 'Md Rakibul Iqbal', photo: '/team/md-rakibul-iqbal.webp', role: 'Director', bio: 'Coordinates project scoping, client communication and delivery across digital, technology and creative work.' },
        { name: 'Mustakim Hasan', photo: '/team/mustakim-hasan.webp', role: 'Director', bio: 'Senior leadership and strategic direction across Catch Global’s client work.' },
        { name: 'Mahmudul Hasan', photo: '/team/mahmudul-hasan.webp', role: 'VP Strategy and Planning', bio: 'Strategy and planning across Catch Global’s client work and delivery.' },
        { name: 'Biswajit Kumar Paul', photo: '/team/biswajit-kumar-paul.webp', role: 'VP Operations', bio: 'Supports operations, senior coordination and delivery.' },
        { name: 'MD Samiur Rahman Bhuiya', photo: '/team/samiur-rahman-bhuiya.webp', role: 'Chief Technology Officer', bio: 'Leads software engineering and platform/application delivery.' },
        { name: 'Md Rakibul Islam', photo: '/team/md-rakibul-islam.webp', role: 'Chief Business Officer', bio: 'Business development and commercial growth for Catch Global.' },
      ],
    },
    {
      id: 'technology',
      label: 'Technology',
      people: [
        { name: 'Mostafa Musab Naveed', role: 'Software Engineer', bio: 'Backend engineering with experience in Python/Django and AI/system development.' },
        { name: 'MD Siam Mahmud', role: 'Software Engineer', bio: 'Software/application development.' },
        { name: 'Md Rakib Hasan', role: 'Software Engineer', bio: 'Software/application development support.' },
        { name: 'Tazkir Taher', role: 'Junior Software Developer', bio: 'Backend development, APIs and AI-powered product work, including QuickCV.' },
        { name: 'MD Fardin Mazumder', role: 'Product Analyst', bio: 'Product analysis, requirements and user-focused product planning.' },
        { name: 'Rafid Rahman', role: 'Software Engineer', bio: 'Mobile and application development, including Flutter-based field and asset-management systems.' },
      ],
    },
    {
      id: 'creative',
      label: 'Creative',
      people: [
        { name: 'Arman Ahmed Jisan', role: 'Group Creative Director', bio: 'Visual storytelling, animation, campaign creative and creative-team leadership.' },
        { name: 'Arif Rabbani', role: 'Senior Visualizer', bio: 'Visual design and creative production within the Creative team.' },
        { name: 'Mohammad Shalauddin Talukder', role: 'Senior Visualizer', bio: 'Visual design and creative production within the Creative team.' },
      ],
    },
    {
      id: 'business',
      label: 'Business Development',
      people: [
        { name: 'Aditto Baidya Alok', role: 'Business Development Lead', bio: 'Leads business development and client partnerships.' },
        { name: 'Md. Saqib Rahman', photo: '/team/md-saqib-rahman.webp', role: 'Business Development Manager', bio: 'Business development, client relationships and new opportunities for Catch Global.' },
        { name: 'Nusrat Jahan Nova', role: 'Project Coordinator', bio: 'Project coordination within the Business Development team.' },
        { name: 'Afrin Shanaz Asha', role: 'Project Coordinator', bio: 'Project coordination within the Business Development team.' },
        { name: 'Nure Sanjida', role: 'Project Coordinator', bio: 'Project coordination within the Business Development team.' },
        { name: 'Sumaiya Akter', role: 'Project Coordinator', bio: 'Project coordination within the Business Development team.' },
      ],
    },
  ],
}

export const enquiry = {
  title: 'Tell us what you are trying to build, improve or solve.',
  body: 'You do not need to prepare a technical brief before contacting us. Share the problem, the result you want, any existing website/system/content, and the timing you are working toward. We will review the requirement and come back with the right questions, proposed scope and a customised quotation.',
  button: 'Submit Project Enquiry',
  serviceAreas: ['Technology & Software', 'Automation', 'AI & Data', 'SEO & Digital Growth', 'Brand & Creative', 'Media & Event Documentation', 'Not sure'],
  timings: ['As soon as possible', 'Within 1 month', '1–3 months', '3–6 months', 'Flexible / not sure'],
  budgets: ['Not sure yet', 'Under $5,000', '$5,000 – $15,000', '$15,000 – $50,000', '$50,000+'],
  sources: ['Search engine', 'Social media', 'Referral / word of mouth', 'Event', 'Other'],
  confirmTitle: 'Thanks — your project enquiry has been received.',
  confirmBody: 'Our team will review the requirement and identify the right next step. If we need more detail before preparing a scope or quotation, we will contact you using the details provided.',
}
