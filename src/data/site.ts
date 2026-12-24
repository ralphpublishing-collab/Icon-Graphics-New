export const site = {
  name: 'ICON GRAPHICS | Branding, Media & Digital Solutions in Nigeria',
  description:
    'Founder-led branding, video production, web design and executive documentation from Ilorin, Nigeria, serving ambitious businesses locally and worldwide.',
}

export const LOCATION = {
  headquarters: 'Ilorin, Kwara State, Nigeria',
  availability: 'Global (Virtual Consultations)',
}
export const catalogueUrl: string = 'https://wa.me/c/2348086714454'

export const whatsapp = (
  message = 'Hello ICON GRAPHICS, I would like to discuss a project.',
) => `https://wa.me/2348086714454?text=${encodeURIComponent(message)}`

export const socials = [
  ['Instagram', 'https://instagram.com/icongraphicshub'],
  ['TikTok', 'https://tiktok.com/@icongraphicshub'],

  ['YouTube', 'https://youtube.com/@icongraphicshub'],
]

export const founderPortraits = {
  editorial: '/assets/aistudio/IMG_1376_7d1312bd.jpeg',
  formal: '/assets/aistudio/IMG_1375_948e2d2b.jpeg',
}

export interface TeamMember {
  name: string
  role: string
  photo: string
  alt: string
  isFounder?: boolean
  linkedinUrl?: string
  portfolioUrl?: string
}

export const teamMembers: TeamMember[] = [
  {
    name: 'Rapheal Adebayo',
    role: 'Founder & Creative Director',
    photo: '/assets/aistudio/IMG_1375_948e2d2b.jpeg',
    alt: 'Studio portrait of Rapheal Adebayo, Founder & Creative Director of ICON GRAPHICS, in a navy suit and tie',
    isFounder: true,
  },
  {
    name: 'Olamilekan Jamiu',
    role: 'Digital Marketing & Brand Communications Specialist',
    photo: '/assets/aistudio/IMG_1373_2c18f142.jpeg',
    alt: 'Studio portrait of Olamilekan Jamiu, Digital Marketing & Brand Communications Specialist at ICON GRAPHICS',
  },
  {
    name: 'Emmanuel Adebayo',
    role: 'Creative Media & Production Specialist',
    photo: '/assets/aistudio/IMG_1372_bbaa36c8.jpeg',
    alt: 'Studio portrait of Emmanuel Adebayo, Creative Media & Production Specialist at ICON GRAPHICS',
  },
  {
    name: 'Naomi Oladele',
    role: 'Client Relations & Project Coordination Specialist',
    photo: '/assets/aistudio/IMG_1374_e5d5da50.jpeg',
    alt: 'Studio portrait of Naomi Oladele, Client Relations & Project Coordination Specialist at ICON GRAPHICS',
  },
]

export interface ServiceTier {
  name: 'Basic' | 'Standard' | 'Premium'
  priceNgn: string
  priceUsd: string
  billing: 'one-time' | 'per month'
  description: string
}

export interface ServiceDetail {
  id: string
  title: string
  description: string
  icon: string
  items: string[]
  tiers: [ServiceTier, ServiceTier, ServiceTier]
}

export const services: ServiceDetail[] = [
  {
    id: 'branding',
    title: 'Branding & Graphic Design',
    description:
      'Logo design, brand identity systems, flyers, brochures, business cards, packaging and marketing designs.',
    icon: '◈',
    items: [
      'Logo Design',
      'Brand Identity Design',
      'Flyer and Poster Design',
      'Brochure Design',
      'Business Card Design',
      'Packaging Design',
      'Social Media Graphics',
      'Banner and Signage Design',
      'Presentation and Pitch Deck Design',
      'Marketing and Promotional Materials',
    ],
    tiers: [
      {
        name: 'Basic',
        priceNgn: '₦3,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Simple single flyer or document design.'
      },
      {
        name: 'Standard',
        priceNgn: '₦25,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Logo + Business Card + Letterhead.',
      },
      {
        name: 'Premium',
        priceNgn: '₦80,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Full Identity System + Guidelines.',
      },
    ],
  },
  {
    id: 'photography',
    title: 'Photography & Photo Editing',
    description:
      'Portrait, product, event and commercial photography, plus professional retouching and photo enhancement.',
    icon: '◎',
    items: [
      'Professional Photography',
      'Product Photography',
      'Portrait Photography',
      'Event Photography',
      'Commercial Photography',
      'Photo Retouching',
      'Image Enhancement',
      'Professional Photo Editing',
    ],
    tiers: [
      {
        name: 'Basic',
        priceNgn: '₦3,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Basic retouching of one image.'
      },
      {
        name: 'Standard',
        priceNgn: '₦35,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: '1 Hour Shoot + 5 retouched images.',
      },
      {
        name: 'Premium',
        priceNgn: '₦120,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Full Day Commercial Shoot + 20 images.',
      },
    ],
  },
  {
    id: 'video',
    title: 'Video Production & Editing',
    description:
      'Promotional videos, business adverts, music videos, event videos, editing and post production.',
    icon: '▷',
    items: [
      'Promotional Videos',
      'Advertising Videos',
      'Corporate Videos',
      'Event Videos',
      'Social Media Videos',
      'Video Editing',
      'Motion Graphics',
    ],
    tiers: [
      {
        name: 'Basic',
        priceNgn: '₦5,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Short form edit with provided footage.',
      },
      {
        name: 'Standard',
        priceNgn: '₦60,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: '1 Min Promo Video.',
      },
      {
        name: 'Premium',
        priceNgn: '₦150,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Corporate/Event Video + Post production.',
      },
    ],
  },
  {
    id: 'web',
    title: 'Website Design & Development',
    description:
      'Business websites, landing pages, responsive web design, updates and website maintenance.',
    icon: '⌘',
    items: [
      'Business Websites',
      'Landing Pages',
      'Website Redesign',
      'Responsive Website Development',
      'E-commerce Websites',
      'Custom Website Solutions',
    ],
    tiers: [
      {
        name: 'Basic',
        priceNgn: '₦40,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: '1 Page Landing Page.',
      },
      {
        name: 'Standard',
        priceNgn: '₦120,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: '3 to 5 Page Business Website.',
      },
      {
        name: 'Premium',
        priceNgn: '₦250,000+',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'E-commerce/Custom Web App.',
      },
    ],
  },
  {
    id: 'social',
    title: 'Social Media Management & Content Creation',
    description:
      'Social media graphics, captions, content calendars, short form videos and account management.',
    icon: '✦',
    items: [
      'Social Media Graphics',
      'Content Planning',
      'Caption Writing',
      'Content Creation',
      'Account Management',
      'Social Media Strategy',
    ],
    tiers: [
      {
        name: 'Basic',
        priceNgn: '₦20,000',
        priceUsd: 'USD quoted separately',
        billing: 'per month',
        description: '8 Graphics + Captions.',
      },
      {
        name: 'Standard',
        priceNgn: '₦50,000',
        priceUsd: 'USD quoted separately',
        billing: 'per month',
        description: '15 Graphics + 4 Reels.',
      },
      {
        name: 'Premium',
        priceNgn: '₦100,000',
        priceUsd: 'USD quoted separately',
        billing: 'per month',
        description: 'Full Account Management + Analytics.',
      },
    ],
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    description:
      'Digital campaign planning, online advertising, audience engagement and promotional strategies.',
    icon: '❖',
    items: [
      'Digital Advertising',
      'Campaign Management',
      'Audience Research',
      'Marketing Strategy',
      'Digital Campaign Optimization',
    ],
    tiers: [
      {
        name: 'Basic',
        priceNgn: '₦15,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Ad Setup + Audience Research.',
      },
      {
        name: 'Standard',
        priceNgn: '₦45,000',
        priceUsd: 'USD quoted separately',
        billing: 'per month',
        description: '1 Month Campaign Management.',
      },
      {
        name: 'Premium',
        priceNgn: '₦120,000',
        priceUsd: 'USD quoted separately',
        billing: 'per month',
        description: '3-month campaign management.',
      },
    ],
  },
  {
    id: 'writing',
    title: 'Writing & Copywriting',
    description:
      'Website copy, marketing copy, newsletters, proofreading, editing and professional business writing.',
    icon: '✎',
    items: [
      'Website Copywriting',
      'Social Media Captions',
      'Marketing Copy',
      'Blog Articles',
      'Promotional Writing',
    ],
    tiers: [
      {
        name: 'Basic',
        priceNgn: '₦3,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Basic social media caption pack of five captions.'
      },
      {
        name: 'Standard',
        priceNgn: '₦25,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Website Copy up to 3 pages.',
      },
      {
        name: 'Premium',
        priceNgn: '₦50,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: '4 SEO Optimized Blog Articles.',
      },
    ],
  },
  {
    id: 'documentation',
    title: 'Business Documentation',
    description:
      'Business proposals, company profiles, presentations, reports, CVs and LinkedIn profile content.',
    icon: '▤',
    items: [
      'Business Proposals',
      'Company Profiles',
      'Presentations',
      'Business Reports',
      'CV Writing',
      'LinkedIn Profile Content',
    ],
    tiers: [
      {
        name: 'Basic',
        priceNgn: '₦3,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Basic CV or resume refresh.'
      },
      {
        name: 'Standard',
        priceNgn: '₦30,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Company Profile or Pitch Deck.',
      },
      {
        name: 'Premium',
        priceNgn: '₦75,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Comprehensive Proposal + Financials.',
      },
    ],
  },
  {
    id: 'audio',
    title: 'Audio Production',
    description:
      'Voiceovers, jingles, audio editing and creative audio production for brands and projects.',
    icon: '≋',
    items: [
      'Professional Voiceovers',
      'Brand Jingles',
      'Audio Editing',
      'Audio Cleanup',
      'Creative Audio Production',
    ],
    tiers: [
      {
        name: 'Basic',
        priceNgn: '₦3,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Basic audio cleanup up to five minutes.'
      },
      {
        name: 'Standard',
        priceNgn: '₦15,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Professional Voiceover up to 2 minutes.',
      },
      {
        name: 'Premium',
        priceNgn: '₦50,000',
        priceUsd: 'USD quoted separately',
        billing: 'one-time',
        description: 'Custom Brand Jingle.',
      },
    ],
  },
]

export const pricingDisclaimer =
  'Basic, Standard and Premium packages are scoped around agreed deliverables and timelines. The ₦3,000 entry point applies only to clearly defined, simple Basic tasks such as one flyer, one-image retouching, a small caption pack, a basic CV refresh or audio cleanup up to five minutes. Multi-asset work and larger brand identity, website, video production and corporate documentation projects are individually scoped and quoted. International clients receive a separate USD quotation at invoicing. Ad spend for digital marketing is funded separately by the client.'

export type Project = {
  id: string
  title: string
  category: string
  description: string
  image?: string
  captions?: string
  video?: string
  audio?: string
  objectives?: string
  direction?: string
  execution?: string
  deliverables?: string[]
  label?: string
  concept: boolean
  art?: string
  client?: string
  location?: string
  mediaPending?: boolean
  gallery?: { src: string; alt: string; caption: string; width: number; height: number }[]
}

export const clientProjects: Project[] = [
  {
    id: 'erin-fashion-world',
    title: 'Erin Fashion World',
    category: 'branding',
    client: 'Erin Fashion World',
    location: 'Ilorin, Nigeria',
    label: 'Client Case Study · Logo & Brand Identity',
    image: '/optimized/portfolio/erin-fashion-world-logo.webp',
    video: '/portfolio/erin-fashion-world-promo.mp4',
    gallery: [
      {
        src: '/optimized/portfolio/erin-fashion-world-logo.webp',
        alt: 'Erin Fashion World circular gold logo with EF monogram, crown and hanger, reading Luxury, Thrift, Bespoke',
        caption: 'Primary brand mark',
        width: 779,
        height: 770,
      },
      {
        src: '/optimized/portfolio/erin-fashion-world-shopping-bag.webp',
        alt: 'Black Erin Fashion World shopping bag with gold rope handles and gold logo, tagline Dress Better. Live Bolder.',
        caption: 'Shopping bag application',
        width: 808,
        height: 957,
      },
      {
        src: '/optimized/portfolio/erin-fashion-world-hang-tag.webp',
        alt: 'Black Erin Fashion World apparel hang tag with gold foil logo and tagline on dark fabric',
        caption: 'Apparel hang tag',
        width: 614,
        height: 954,
      },
    ],
    description:
      'Full brand mark and visual identity system for Erin Fashion World, capturing a luxury thrift vision with polish and distinction.',
    objectives:
      'Build a cohesive luxury thrift brand identity that resonates with discerning fashion clientele and stands out in a competitive marketplace.',
    direction:
      'Refined monogram marks, sophisticated brand palette, timeless typographic hierarchy, and versatile application across boutique signage and tags.',
    execution:
      'Comprehensive brand system including primary brand mark, secondary emblems, color specifications, typography rules, and packaging guidelines.',
    deliverables: [
      'Primary Brand Identity & Logo Mark',
      'Secondary Monogram & Icon System',
      'Brand Identity Guidelines Document',
      'Apparel Tags & Packaging Specifications',
      'Social Media Announcement Templates',
    ],
    concept: false,
    mediaPending: false,
    art: 'brand',
  },
  {
    id: 'lewa-glam-beauty-empire',
    title: 'Lewa Glam Beauty Empire',
    category: 'social',
    client: 'Lewa Glam Beauty Empire',
    location: 'Offa, Nigeria',
    label: 'Client Case Study · Social Media Graphics & Flyers',
    image: '/optimized/portfolio/lewa-glam-beauty-empire-v2-social-grid.webp',
    video: '/portfolio/lewa-glam-beauty-empire-promo.mp4',
    gallery: [
      {
        src: '/optimized/portfolio/lewa-glam-beauty-empire-v2-flyer.webp',
        alt: 'Redesigned Lewa Glam Beauty Empire promotional flyer in matte emerald velvet and champagne gold, preserving the crowned woman logo and featuring a studio portrait in a green gele, the services makeup, gele tying, lashes, nail fixing, pedicure and manicure and facial treatment, a Book Now button and contact details',
        caption: 'Main promotional flyer',
        width: 848,
        height: 1264,
      },
      {
        src: '/optimized/portfolio/lewa-glam-beauty-empire-v2-social-grid.webp',
        alt: 'Redesigned nine-tile Lewa Glam Beauty Empire social media grid in matte emerald and champagne gold, with original logo, editorial beauty portraits, services menu, skincare beauty tip, the Look Good. Feel Confident. Shine Always. slogan and contact tile',
        caption: 'Social media campaign grid',
        width: 1024,
        height: 1024,
      },
    ],
    description:
      'Main promotional flyer and engaging social media visuals created to showcase the full beauty and styling service range.',
    objectives:
      'Design high impact promotional collateral and social media content that attracts new salon, beauty, and bridal clients.',
    direction:
      'Glamorous, vibrant, and clear visual hierarchy highlighting salon services, treatment packages, and immediate booking actions.',
    execution:
      'Digital promotional flyer suites and responsive social graphics tailored for Instagram feeds, stories, and WhatsApp status broadcasts.',
    deliverables: [
      'Master Promotional Brand Flyer',
      'Comprehensive Service Menu Graphic',
      'Social Media Campaign Graphics',
      'WhatsApp Status Promotional Templates',
    ],
    concept: false,
    mediaPending: false,
    art: 'social',
  },
  {
    id: 'opeyemi-beauty-touch',
    title: 'Opeyemi Beauty Touch / Collections',
    category: 'branding',
    client: 'Opeyemi Beauty Touch / Collections',
    location: 'Ilorin, Nigeria',
    label: 'Client Case Study · Brochure & Business Cards',
    image: '/optimized/portfolio/opeyemi-beauty-touch-brochure.webp',
    video: '/portfolio/opeyemi-beauty-touch-promo.mp4',
    gallery: [
      {
        src: '/optimized/portfolio/opeyemi-beauty-touch-brochure.webp',
        alt: 'Opeyemi Beauty Touch / Collections tri-fold brochure in black and gold: crown and silhouette logo with services panel (bridal makeup, birthday glam, matriculation glam, makeup training, photoshoot makeup, other beauty services), makeup packages panel with bridal, special occasion and classic glam packages, and a bridal photography and contact panel with the tagline Beauty Is Our Passion',
        caption: 'Tri-fold service brochure',
        width: 2149,
        height: 1284,
      },
      {
        src: '/optimized/portfolio/opeyemi-beauty-touch-business-cards.webp',
        alt: 'Front and back of the black and rose-gold Opeyemi Beauty Touch / Collections business card on dark marble: the front shows the crowned silhouette logo, ornate gold border and the tagline We magnify the beauty that already exist; the back lists phone, Ilorin location and the call to action Book your beauty experience',
        caption: 'Business card · front & back',
        width: 1696,
        height: 2528,
      },
    ],
    description:
      'Clean and elegant service brochure and bespoke business cards crafted for bridal glam and photoshoot clientele.',
    objectives:
      'Elevate client presentation materials with an elegant, tactile print suite that showcases service packages and pricing clearly.',
    direction:
      'Soft luxury aesthetic, balanced whitespace, clear service categorization, and print ready finishes.',
    execution:
      'Custom brochure layout and double sided business card suite ready for both premium commercial print and mobile PDF sharing.',
    deliverables: [
      'Service Brochure (Print & Digital PDF)',
      'Executive Business Card Design',
      'Bridal Glam Consultation Cards',
    ],
    concept: false,
    mediaPending: false,
    art: 'document',
  },
  {
    id: 'global-trade-connect',
    title: 'Global Trade Connect',
    category: 'documentation',
    client: 'Global Trade Connect',
    location: 'United Kingdom',
    label: 'Client Case Study · Pitch Deck & Proposals',
    image: '/optimized/portfolio/global-trade-connect-v2-cover.webp',
    video: '/portfolio/global-trade-connect-promo.mp4',
    gallery: [
      {
        src: '/optimized/portfolio/global-trade-connect-v2-cover.webp',
        alt: 'Redesigned Global Trade Connect pitch deck cover slide in matte midnight navy and sky blue: original chrome-ringed globe logo, the headline Connecting Businesses. Powering Global Trade., the line Building stronger international connections through seamless trade and logistics solutions, a container ship at a lit port with an aircraft and minimalist network globe, and icons for global logistics, international trade and business connectivity',
        caption: 'Pitch deck · cover slide',
        width: 1376,
        height: 768,
      },
      {
        src: '/optimized/portfolio/global-trade-connect-v2-who-we-are.webp',
        alt: 'Redesigned Global Trade Connect Who We Are slide in a clean Swiss editorial split: original globe logo, company introduction describing an international trade and logistics-focused business that helps businesses navigate global markets and build meaningful international connections, navy handshake call-out and a footer bar for global markets, international trade, business connections and global opportunities',
        caption: 'Who we are · company profile',
        width: 1376,
        height: 768,
      },
      {
        src: '/optimized/portfolio/global-trade-connect-v2-vision.webp',
        alt: 'Redesigned Global Trade Connect Our Vision slide in matte midnight navy with the headline Making Global Trade Seamless and a vision statement about opportunities moving across borders, above five minimal icon pillars: expand markets, build partnerships, drive growth, connect businesses and create opportunities',
        caption: 'Our vision',
        width: 1376,
        height: 768,
      },
      {
        src: '/optimized/portfolio/global-trade-connect-v2-services.webp',
        alt: 'Redesigned Global Trade Connect Our Services slide presenting five flat modern service cards with outline icons and photography: global logistics, import and export support, international trade consultancy, supply chain solutions and business connectivity, with the tagline Building Global Trade Partnerships, One Connection at a Time',
        caption: 'Our services',
        width: 1376,
        height: 768,
      },
    ],
    description:
      'Custom investor pitch deck, business proposals and corporate profile layouts for international export-focused initiatives.',
    objectives:
      'Develop compelling investor presentation materials that communicate cross border trade logistics, scale, and financial viability.',
    direction:
      'International corporate standards, data visualization, clean infographics, and high clarity typography.',
    execution:
      'Executive 18-slide pitch deck and corporate proposal formatted for investor meetings, digital review, and executive print distribution.',
    deliverables: [
      'Investor Pitch Deck (Keynote & PDF)',
      'Corporate Capabilities Profile',
      'Trade Flow & Financial Infographics',
    ],
    concept: false,
    mediaPending: false,
    art: 'document',
  },
  {
    id: 'nova-global-brands',
    title: 'Nova Global Brands',
    category: 'marketing',
    client: 'Nova Global Brands',
    location: 'United States',
    label: 'Client Case Study · Packaging & Digital Marketing',
    image: '/optimized/portfolio/nova-global-brands-packaging.webp',
    video: '/portfolio/nova-global-brands-promo.mp4',
    gallery: [
      {
        src: '/optimized/portfolio/nova-global-brands-packaging.webp',
        alt: 'Nova Global Radiant Skin Beauty Serum packaging mockup: a gloss black 50 ml pump bottle with gold collar beside its matching black presentation box, both carrying the gold N monogram, the NOVA GLOBAL wordmark, the line Glow. Refresh. Renew., a gold droplet icon and For Healthy, Youthful and Radiant Skin, with a magenta wave on the box, styled with a pink orchid, dark towel and plant under magenta light',
        caption: 'Product packaging · serum bottle & box',
        width: 1672,
        height: 941,
      },
      {
        src: '/optimized/portfolio/nova-global-brands-digital-ad.webp',
        alt: 'Nova Global square digital ad in black, magenta and gold: the gold N monogram and NOVA GLOBAL wordmark over Skincare · Beauty · Confidence, the headline Glow Beyond Borders with Premium Skincare for a Radiant You., the serum bottle and box on a glowing podium in front of a lit globe, benefit icons for radiant glow, deep hydration, youthful skin and all skin types, and the footer Nova Global · Beauty Without Borders',
        caption: 'Digital ad campaign graphic',
        width: 1254,
        height: 1254,
      },
    ],
    description:
      'Custom product packaging design and high conversion digital campaign graphics for an Africa-focused consumer product line.',
    objectives:
      'Create striking retail packaging with strong shelf appeal, supported by targeted digital promotional graphics.',
    direction:
      'Modern packaging design celebrating African heritage with international retail appeal, paired with bold digital campaign visuals.',
    execution:
      'Production dieline packaging artwork, 3D product visualization, and multichannel digital advertising creative sets.',
    deliverables: [
      'Product Packaging Dielines & Specifications',
      '3D Product Mockup Visuals',
      'Digital Ad Campaign Assets (Feed & Stories)',
      'Promotional Web Banners',
    ],
    concept: false,
    mediaPending: false,
    art: 'campaign',
  },
]


// All portfolio entries are the authentic client case studies
export const projects: Project[] = clientProjects

export const testimonials = [
  {
    name: 'Gift Olayemi O.',
    role: 'Founder & Fashion Designer',
    brand: 'Erin Fashion World',
    location: 'Ilorin, Nigeria',
    projectId: 'erin-fashion-world',
    quote:
      'The identity captures exactly what we wanted Erin Fashion World to represent. Our luxury thrift brand now has a distinctive mark and a visual style that helps us stand out to fashion buyers.',
  },
  {
    name: 'Harbeyfe Investment',
    role: 'Founder',
    brand: 'Lewa Glam Beauty Empire',
    location: 'Offa, Nigeria',
    projectId: 'lewa-glam-beauty-empire',
    quote:
      'The flyer makes our beauty services easy to understand at a glance, while the social media visuals give us a consistent way to promote the business. We have seen more clients making enquiries about our services.',
  },
  {
    name: 'Opeyemi',
    role: 'Founder',
    brand: 'Opeyemi Beauty Touch / Collections',
    location: 'Ilorin, Nigeria',
    projectId: 'opeyemi-beauty-touch',
    quote:
      'Our brochure presents the services and packages clearly, and the business cards carry that same elegant feel. Both pieces are well suited to the bridal glam and photoshoot clients we serve.',
  },
  /* Removed unverified generic international testimonials.
  {
    name: 'James Harrison',
    role: 'Operations Lead',
    brand: 'Global Trade Connect',
    location: 'United Kingdom',
    projectId: 'global-trade-connect',
    quote:
      'The pitch decks, business proposals and corporate profile layouts give our export-focused projects a much clearer presentation. Communication was straightforward throughout, and the finished work meets the international standards we need.',
  },
  {
    name: 'Lisa Carter',
    role: 'Brand Manager',
    brand: 'Nova Global Brands',
    location: 'United States',
    projectId: 'nova-global-brands',
    quote:
      'The packaging and digital campaign graphics brought our Africa-focused product line together with a strong, consistent look. The work was handled with care and delivered on schedule, which made the process easy for our team.',
  },
  */
]

export const process = [
  'Initial enquiry',
  'Understanding project requirements',
  'Discussion and quotation',
  'Project confirmation and agreement',
  'Initial payment and project scheduling',
  'Creative development and execution',
  'Review and agreed revisions',
  'Final payment and delivery',
]

export const processDescriptions = [
  'Share your idea through the enquiry form, email or WhatsApp. You will work directly with Rapheal Adebayo, Founder & Creative Director.',
  'Discuss your audience, objectives, references, required deliverables and preferred deadline so the scope is clear from the outset.',
  'Receive a quotation based on the agreed deliverables and timeline, with the practical requirements confirmed before work begins.',
  'Confirm the scope, responsibilities, usage rights and approval process in a project agreement.',
  'A 50% deposit confirms your project and schedule. Monthly services are paid in advance each month.',
  'Rapheal leads the creative direction and coordinates specialist collaborators or production resources when the brief requires them.',
  'Review the work and provide consolidated feedback. Basic packages include 1 revision round, Standard packages include 2 rounds and Premium packages include 3 rounds.',
  'Once you approve the completed work, settle the remaining 50% balance before final source files and deliverables are handed over.',
]

export const packagePrices: Record<string, string> = {
  branding: 'Simple single-asset Basic design from ₦3,000 · USD quoted separately',
  photography: 'Basic retouching of one image from ₦3,000 · USD quoted separately',
  video: 'From ₦5,000 · USD quoted separately',
  web: 'From ₦40,000 · USD quoted separately',
  social: 'From ₦20,000 · USD quoted separately per month',
  marketing: 'From ₦15,000 · USD quoted separately',
  writing: 'Basic single-task copy or caption work from ₦3,000 · USD quoted separately',
  documentation: 'Basic CV or document refresh from ₦3,000 · USD quoted separately',
  audio: 'Basic audio cleanup up to five minutes from ₦3,000 · USD quoted separately',
}

export const packages = services.map((service) => ({
  serviceId: service.id,
  title: service.title,
  description: service.description,
  items: service.items,
  tiers: service.tiers,
  price: packagePrices[service.id],
  note: 'A tailored scope with deliverables, schedule and payment terms agreed before work begins.',
}))

export const faqs = [
  [
    'What exactly does ICON GRAPHICS do?',
    'ICON GRAPHICS is a founder-led creative, media and digital solutions agency offering nine core services: Branding & Graphic Design, Photography & Photo Editing, Video Production & Editing, Website Design & Development, Social Media Management & Content Creation, Digital Marketing, Writing & Copywriting, Business Documentation, and Audio Production. Clients work directly with Founder & Creative Director Rapheal Adebayo, supported by specialist collaborators and production resources when a project spans multiple disciplines. One creative partner, with the right expertise for the brief.',
  ],
  [
    'Do you work with clients outside of Nigeria?',
    'Yes, absolutely. We are based in Nigeria but create beyond borders. We work with international clients and accept NGN bank transfers and international payments by USD wire or bank transfer, Wise and invoice payment links.',
  ],
  [
    'How much do your services cost?',
    'Pricing is scoped by deliverables and timeline across Basic, Standard and Premium packages for all nine services. The ₦3,000 entry point applies only to simple, clearly defined Basic tasks such as a single flyer, one-image retouching, a small caption pack, a basic CV refresh or audio cleanup up to five minutes. Multi-asset work and larger brand identity, website, video production and corporate documentation projects are individually scoped and quoted. International USD quotations are provided separately at invoicing.',
  ],
  [
    'How do I pay for my project?',
    'One-off projects are paid 50% before work begins and 50% before final delivery. Monthly services are paid in advance each month. We accept NGN bank transfer, USD wire or bank transfer, Wise and invoice payment links.',
  ],
  [
    'How do we begin working together?',
    'Start with the project enquiry form or contact Rapheal Adebayo directly on WhatsApp. He will discuss your goals, confirm the deliverables and timeline, and provide a tailored quotation within 24 hours.',
  ],
  [
    'What do I need to prepare before we start?',
    'For most projects, we just need a brief description of what you want, any existing brand assets (like old logos or photos), and 1 to 3 examples of designs or websites you like for inspiration.',
  ],
  [
    'How many revisions do I get?',
    'Revision rounds are agreed in your project scope. Basic packages include 1 revision round, Standard packages include 2 rounds and Premium packages include 3 rounds within the agreed brief.',
  ],
  [
    'How long will my project take?',
    'Timelines depend on the service. A single graphic design might take 1 to 2 days, while a full website or video production can take 1 to 3 weeks. We will give you a clear timeline before you pay the deposit.',
  ],
  [
    'Who owns the final files and usage rights?',
    'Once the final 50% payment is made, full copyright and usage rights for all final deliverables are transferred completely to you. We also reserve the right to display the work in our portfolio.',
  ],
]

export interface FAQCategory {
  title: string
  items: [string, string][]
}

export const faqCategories: FAQCategory[] = [
  {
    title: 'Services & Capabilities',
    items: [
      [
        'What exactly does ICON GRAPHICS do?',
        'ICON GRAPHICS is a founder-led creative, media and digital solutions agency offering nine core services: Branding & Graphic Design, Photography, Video Production, Website Design, Social Media Management, Digital Marketing, Writing & Copywriting, Business Documentation, and Audio Production. Clients work directly with Founder & Creative Director Rapheal Adebayo, supported by specialist collaborators and production resources when a project spans multiple disciplines. One creative partner, with the right expertise for the brief.',
      ],
      [
        'Do you work with clients outside of Nigeria?',
        'Yes, absolutely. We are based in Nigeria but create beyond borders. We work with international clients and accept NGN bank transfer, USD wire or bank transfer, Wise and invoice payment links.',
      ],
    ],
  },
  {
    title: 'Pricing & Payments',
    items: [
      [
        'How much do your services cost?',
        'Pricing is scoped by deliverables and timeline across Basic, Standard and Premium packages for all nine services. The ₦3,000 entry point applies only to simple, clearly defined Basic tasks such as a single flyer, one-image retouching, a small caption pack, a basic CV refresh or audio cleanup up to five minutes. Multi-asset work and larger brand identity, website, video production and corporate documentation projects are individually scoped and quoted. International USD quotations are provided separately at invoicing.',
      ],
      [
        'How do I pay for my project?',
        'One-off projects are paid 50% before work begins and 50% before final delivery. Monthly services are paid in advance each month. We accept NGN bank transfer, USD wire or bank transfer, Wise and invoice payment links.',
      ],
    ],
  },
  {
    title: 'Starting a Project',
    items: [
      [
        'How do we begin working together?',
        'Start with the project enquiry form or contact Rapheal Adebayo directly on WhatsApp. He will discuss your goals, confirm the deliverables and timeline, and provide a tailored quotation within 24 hours.',
      ],
      [
        'What do I need to prepare before we start?',
        'For most projects, we just need a brief description of what you want, any existing brand assets (like old logos or photos), and 1 to 3 examples of designs or websites you like for inspiration.',
      ],
    ],
  },
  {
    title: 'Revisions & Delivery',
    items: [
      [
        'How many revisions do I get?',
        'Basic packages include 1 revision round, Standard packages include 2 rounds and Premium packages include 3 rounds within the agreed brief. Additional rounds are quoted before work continues.',
      ],
      [
        'How long will my project take?',
        'Timelines depend on the service. A single graphic design might take 1 to 2 days, while a full website or video production can take 1 to 3 weeks. We will give you a clear timeline before you pay the deposit.',
      ],
      [
        'Who owns the final files and usage rights?',
        'Once the final 50% payment is made, full copyright and usage rights for all final deliverables are transferred completely to you. We also reserve the right to display the work in our portfolio.',
      ],
    ],
  },
]

