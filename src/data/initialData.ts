import {
  User,
  EventCategory,
  EventItem,
  ServiceItem,
  HomepageSlider,
  ContactMessage,
  CompanySettings,
  Testimonial,
  TeamMember,
  AuditLog
} from '../types';

export const initialCategories: EventCategory[] = [
  {
    id: 'cat-weddings',
    name: 'Weddings',
    slug: 'weddings',
    description: 'Bespoke grand ceremonies, destination nuptials, and luxury marquee receptions.',
    iconName: 'HeartHandshake',
    badgeColor: '#D4AF37'
  },
  {
    id: 'cat-corporate',
    name: 'Corporate Events',
    slug: 'corporate-events',
    description: 'Annual shareholder galas, product reveals, high-stakes summits, and award dinners.',
    iconName: 'Building2',
    badgeColor: '#E5B842'
  },
  {
    id: 'cat-birthdays',
    name: 'Birthday Parties',
    slug: 'birthday-parties',
    description: 'Milestone celebrations, lavish themed soirees, and bespoke private anniversary bashes.',
    iconName: 'Cake',
    badgeColor: '#F6D67A'
  },
  {
    id: 'cat-concerts',
    name: 'Concerts & Festivals',
    slug: 'concerts',
    description: 'Acoustic amphitheater sessions, VIP symphonies, jazz evenings, and festival stagecraft.',
    iconName: 'Music',
    badgeColor: '#B89326'
  },
  {
    id: 'cat-private',
    name: 'Private Events',
    slug: 'private-events',
    description: 'Intimate penthouse culinary dining, vineyard retreats, and discrete VIP gatherings.',
    iconName: 'Sparkles',
    badgeColor: '#D4AF37'
  }
];

export const initialSliders: HomepageSlider[] = [
  {
    id: 'slide-1',
    title: 'Curating Unforgettable Celebrations & Grand Galas',
    subtitle: 'From candlelit estate weddings to global corporate summits, we craft immersive sensory experiences with flawless precision and refined luxury.',
    kicker: 'Artistry in Event Production',
    ctaPrimaryText: 'Explore Portfolio',
    ctaPrimaryLink: '#portfolio',
    ctaSecondaryText: 'Request VIP Quote',
    ctaSecondaryLink: '#contact',
    imageUrl: '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
    order: 1,
    isActive: true
  },
  {
    id: 'slide-2',
    title: 'Prestigious Corporate Summits & Annual Award Nights',
    subtitle: 'Elevate your brand presence with architectural staging, seamless VIP hospitality, and world-class audiovisual mastery.',
    kicker: 'Corporate Prestige & Innovation',
    ctaPrimaryText: 'View Corporate Works',
    ctaPrimaryLink: '#portfolio',
    ctaSecondaryText: 'Book Consultation',
    ctaSecondaryLink: '#contact',
    imageUrl: '/src/assets/images/hero_corporate_gala_1793463367573.jpg',
    order: 2,
    isActive: true
  },
  {
    id: 'slide-3',
    title: 'Magical Open-Air Concerts & Starlight Symphony Nights',
    subtitle: 'Immersive soundscapes, bespoke stage lighting, and world-class live acoustics designed for discerning audiences.',
    kicker: 'Live Entertainment & Stagecraft',
    ctaPrimaryText: 'Browse Experiences',
    ctaPrimaryLink: '#services',
    ctaSecondaryText: 'Plan Concert',
    ctaSecondaryLink: '#contact',
    imageUrl: '/src/assets/images/hero_luxury_concert_1793463368876.jpg',
    order: 3,
    isActive: true
  }
];

export const initialEvents: EventItem[] = [
  {
    id: 'evt-1',
    title: 'The Kensington Estate Royal Marquee Wedding',
    slug: 'kensington-estate-royal-marquee-wedding',
    categoryId: 'cat-weddings',
    categoryName: 'Weddings',
    description: 'A 450-guest fairytale glasshouse wedding with crystal chandeliers, bespoke floral canopies, and Michelin-inspired 5-course banquet.',
    fullStory: 'Nestled on the grounds of a historic heritage manor, this bespoke union integrated a custom-built clear-span glass marquee overlooking illuminated gardens. Guests enjoyed a string quartet cocktail reception before entering an ethereal dining room adorned with over 12,000 white garden roses, cascading orchids, and crystal chandelier arrays.',
    clientName: 'Lord & Lady Harrington',
    eventDate: '2025-06-18',
    guestCount: 450,
    venue: 'Kensington Manor Heritage Grounds',
    budgetTier: '$$$$',
    featured: true,
    coverImage: '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
    galleryImages: [
      '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
      '/src/assets/images/event_private_dinner_1793463369184.jpg',
      '/src/assets/images/event_birthday_gala_1793463369462.jpg'
    ],
    status: 'published',
    createdAt: '2025-06-20'
  },
  {
    id: 'evt-2',
    title: 'Global Fintech Summit & Luminary Awards Gala',
    slug: 'global-fintech-summit-luminary-awards',
    categoryId: 'cat-corporate',
    categoryName: 'Corporate Events',
    description: 'An ultra-luxurious corporate gathering bringing together 600 international executive leaders, featuring laser-cut geometric staging and custom video mapping.',
    fullStory: 'Festive Luxe handled the holistic production for this three-day international congress, culminating in a black-tie gala dinner. With custom LED ribbon displays, synchronized lighting cues, synchronous interpretation booths, and bespoke gold-and-navy table styling, the event received international media acclaim.',
    clientName: 'Apex Capital International',
    eventDate: '2025-09-14',
    guestCount: 600,
    venue: 'Grand Horizon Ballroom & Convention Centre',
    budgetTier: '$$$$',
    featured: true,
    coverImage: '/src/assets/images/hero_corporate_gala_1793463367573.jpg',
    galleryImages: [
      '/src/assets/images/hero_corporate_gala_1793463367573.jpg',
      '/src/assets/images/hero_luxury_concert_1793463368876.jpg'
    ],
    status: 'published',
    createdAt: '2025-09-16'
  },
  {
    id: 'evt-3',
    title: 'Starlight Acoustic Symphony & Wine Tasting',
    slug: 'starlight-acoustic-symphony-wine-tasting',
    categoryId: 'cat-concerts',
    categoryName: 'Concerts & Festivals',
    description: 'An intimate outdoor amphitheater evening showcasing a chamber orchestra alongside premier sommelier reserve pairings.',
    fullStory: 'Set under a clear celestial canopy, Festive Luxe transformed an ancient stone courtyard into a world-class acoustically calibrated amphitheater. Subtle golden footlights, fragrant jasmine boughs, and custom timber furniture provided an intimate setting for 280 VIP patrons.',
    clientName: 'Vanguard Arts Foundation',
    eventDate: '2025-07-28',
    guestCount: 280,
    venue: 'Château Bel-Air Amphitheater',
    budgetTier: '$$$',
    featured: true,
    coverImage: '/src/assets/images/hero_luxury_concert_1793463368876.jpg',
    galleryImages: [
      '/src/assets/images/hero_luxury_concert_1793463368876.jpg',
      '/src/assets/images/hero_grand_wedding_1793463494127.jpg'
    ],
    status: 'published',
    createdAt: '2025-07-30'
  },
  {
    id: 'evt-4',
    title: 'The Golden Decade 30th Birthday Penthouse Soirée',
    slug: 'golden-decade-30th-birthday-penthouse',
    categoryId: 'cat-birthdays',
    categoryName: 'Birthday Parties',
    description: 'A sparkling private penthouse celebration with bespoke balloon architecture, a 6-tier gold-leaf cake, and champagne tower.',
    fullStory: 'To honor a milestone 30th year, Festive Luxe designed a warm champagne-and-gold aesthetic overlooking London’s skyline. From customized monogrammed cocktail glassware and live jazz to a cascading Moët tower and custom photo room, every detail celebrated joyful luxury.',
    clientName: 'Sarah Montgomery',
    eventDate: '2025-10-12',
    guestCount: 85,
    venue: 'The Skyview Penthouse & Terrace',
    budgetTier: '$$$',
    featured: true,
    coverImage: '/src/assets/images/event_birthday_gala_1793463369462.jpg',
    galleryImages: [
      '/src/assets/images/event_birthday_gala_1793463369462.jpg',
      '/src/assets/images/event_private_dinner_1793463369184.jpg'
    ],
    status: 'published',
    createdAt: '2025-10-14'
  },
  {
    id: 'evt-5',
    title: 'Skyline Sunset Culinary Masterclass & Private Dinner',
    slug: 'skyline-sunset-culinary-masterclass',
    categoryId: 'cat-private',
    categoryName: 'Private Events',
    description: 'A 24-guest private dinner prepared live by a triple-starred guest chef against a panoramic golden hour skyline.',
    fullStory: 'An ultra-exclusive dinner held on an open-air private rooftop deck. Festoon lighting, solid rustic French oak tables, polished brass candelabras, and live acoustic Spanish guitar accompanied a 7-course seasonal tasting menu paired with rare vintage wines.',
    clientName: 'The Sterling Family Office',
    eventDate: '2025-08-04',
    guestCount: 24,
    venue: 'Highline Private Terrace Garden',
    budgetTier: '$$$',
    featured: false,
    coverImage: '/src/assets/images/event_private_dinner_1793463369184.jpg',
    galleryImages: [
      '/src/assets/images/event_private_dinner_1793463369184.jpg',
      '/src/assets/images/hero_grand_wedding_1793463494127.jpg'
    ],
    status: 'published',
    createdAt: '2025-08-06'
  }
];

export const initialServices: ServiceItem[] = [
  {
    id: 'srv-1',
    title: 'Full-Scale Wedding Planning & Design',
    slug: 'wedding-planning-and-design',
    summary: 'Comprehensive bespoke bridal management, architectural decor, vendor curation, and day-of orchestration.',
    description: 'Our flagship wedding service handles every touchpoint from concept sketches and mood boards to spatial CAD floor plans, floral installations, guest hospitality logistics, and meticulous timeline control.',
    iconName: 'Crown',
    coverImage: '/src/assets/images/hero_grand_wedding_1793463494127.jpg',
    priceRange: 'From $15,000 / event',
    inclusions: [
      'Comprehensive concept & 3D styling boards',
      'Curated vendor contracting & contract review',
      'Spatial layout & floral canopy design',
      'Full rehearsal direction & 3 senior coordinators on-site',
      'VIP guest transport & RSVP tracking'
    ],
    timelineWeeks: '16 - 36 Weeks',
    popular: true,
    isActive: true
  },
  {
    id: 'srv-2',
    title: 'Corporate Galas, Summits & Award Ceremonies',
    slug: 'corporate-galas-summits',
    summary: 'High-impact corporate brand experiences, multi-camera live streaming, keynote staging, and VIP banquet logistics.',
    description: 'Tailored for Fortune 500 enterprises, tech leaders, and prestigious charities. We deliver flawless technical AV, keynote staging, sponsor lounges, and black-tie dinner production with ironclad timing.',
    iconName: 'Building2',
    coverImage: '/src/assets/images/hero_corporate_gala_1793463367573.jpg',
    priceRange: 'From $20,000 / event',
    inclusions: [
      'Architectural stagecraft & custom LED backdrop design',
      'Broadcast-grade AV, teleprompter, and live streaming',
      'Run-of-show choreography & executive greenrooms',
      'Catering coordination & seating layout optimization',
      'Post-event analytical debrief and media assets'
    ],
    timelineWeeks: '8 - 24 Weeks',
    popular: true,
    isActive: true
  },
  {
    id: 'srv-3',
    title: 'Milestone Birthdays & Luxury Anniversaries',
    slug: 'milestone-birthdays-anniversaries',
    summary: 'Extraordinary personal milestones designed with signature themes, artisanal cakes, and high-energy entertainment.',
    description: 'Celebrate your 30th, 50th, or silver anniversary in breathtaking style. We curate bespoke venues, organic balloon installations, champagne towers, live show bands, and celebrity chef dinners.',
    iconName: 'Cake',
    coverImage: '/src/assets/images/event_birthday_gala_1793463369462.jpg',
    priceRange: 'From $7,500 / event',
    inclusions: [
      'Theme concept & custom invitation suite design',
      'Artisanal cake & dessert bar styling',
      'Live band, DJ, and interactive performers booking',
      'Photobooth installations & instant memory books',
      'Dedicated event day concierge team'
    ],
    timelineWeeks: '4 - 12 Weeks',
    popular: false,
    isActive: true
  },
  {
    id: 'srv-4',
    title: 'Concerts, Stagecraft & Acoustic Productions',
    slug: 'concerts-stagecraft-acoustic-productions',
    summary: 'Turnkey stage engineering, sound calibration, atmospheric lighting, and VIP hospitality for live performances.',
    description: 'From open-air symphony recitals to curated music festivals, we oversee line arrays, digital consoles, moving heads, stage trusses, security protocols, and artist riders.',
    iconName: 'Music',
    coverImage: '/src/assets/images/hero_luxury_concert_1793463368876.jpg',
    priceRange: 'From $18,000 / event',
    inclusions: [
      'Acoustic site survey & line array audio engineering',
      'Intelligent DMX stage lighting & laser effects',
      'Artist backstage management & hospitality riders',
      'Crowd circulation & perimeter security planning',
      'Municipal permits & environmental noise compliance'
    ],
    timelineWeeks: '12 - 28 Weeks',
    popular: false,
    isActive: true
  },
  {
    id: 'srv-5',
    title: 'Intimate VIP Soirées & Penthouse Dinners',
    slug: 'intimate-vip-soirees-penthouse-dinners',
    summary: 'Discrete high-society gatherings, private cellar tastings, and rooftop culinary banquets for 10 to 60 guests.',
    description: 'Exclusivity, discretion, and haute cuisine. We transform private residences, superyachts, or rooftop penthouses into Michelin-level fine dining venues with personal sommelier service.',
    iconName: 'Sparkles',
    coverImage: '/src/assets/images/event_private_dinner_1793463369184.jpg',
    priceRange: 'From $5,000 / event',
    inclusions: [
      'Private celebrity chef menu curation',
      'Bespoke calligraphy menus & crystal table scapes',
      'Sommelier cellar selection & vintage pairings',
      'Acoustic soloist or jazz trio arrangement',
      'Flawless pre-event setup and midnight spotless breakdown'
    ],
    timelineWeeks: '2 - 6 Weeks',
    popular: false,
    isActive: true
  },
  {
    id: 'srv-6',
    title: 'Brand Activations & Product Launches',
    slug: 'brand-activations-product-launches',
    summary: 'Viral experiential pop-ups, influencer showcases, and sensory retail installations that drive genuine engagement.',
    description: 'Bridge the physical and digital. We build striking, photo-worthy spatial activations that captivate media, influencers, and discerning buyers.',
    iconName: 'Sparkle',
    coverImage: '/src/assets/images/hero_corporate_gala_1793463367573.jpg',
    priceRange: 'From $12,000 / event',
    inclusions: [
      'Interactive sensory brand environment builds',
      'Viral photo moments & custom hashtag backdrops',
      'VIP gifting suites & sample bar staging',
      'Influencer check-in & media press coordination',
      'Real-time social media content capture'
    ],
    timelineWeeks: '6 - 16 Weeks',
    popular: false,
    isActive: true
  }
];

export const initialTestimonials: Testimonial[] = [
  {
    id: 'test-1',
    clientName: 'Lady Catherine Harrington',
    clientRole: 'Bride & Host',
    eventType: 'Royal Marquee Wedding (450 Guests)',
    date: 'June 2025',
    quote: 'Festive Luxe brought our dream glass marquee wedding to life beyond our wildest imagination. Every floral arrangement, the synchronized candlelit dinner, and the flawless transition into the midnight ball was pure perfection.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    location: 'London & Cotswolds'
  },
  {
    id: 'test-2',
    clientName: 'Marcus Vance',
    clientRole: 'Chief Executive Officer, Apex Capital',
    eventType: 'Annual FinTech Global Summit & Gala',
    date: 'September 2025',
    quote: 'Producing an event for 600 international investors with zero tolerance for delays requires exceptional precision. Festive Luxe commanded our stagecraft, VIP hospitality, and gala dinner with surgical excellence.',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    location: 'Geneva & New York'
  },
  {
    id: 'test-3',
    clientName: 'Sarah Montgomery',
    clientRole: 'Private Host',
    eventType: '30th Milestone Golden Birthday Soirée',
    date: 'October 2025',
    quote: 'The penthouse transformation with the custom balloon installations and champagne tower was simply breathtaking. Every single guest couldn’t stop talking about the elegance and energy of the evening!',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
    location: 'Mayfair, London'
  }
];

export const initialTeam: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Julian Montgomery-Hayes',
    role: 'Founder & Principal Creative Director',
    bio: 'With over 16 years leading high-society productions across Europe and the Middle East, Julian combines architectural mastery with theatrical storytelling.',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
    email: 'julian@festiveevents.com',
    linkedin: 'https://linkedin.com',
    yearsExp: 16
  },
  {
    id: 'team-2',
    name: 'Elena Rostova',
    role: 'Head of Luxury Wedding & Floral Artistry',
    bio: 'Renowned for orchestrating jaw-dropping floral canopies and bespoke tablescapes featured in Vogue Living and Harper’s Bazaar.',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    email: 'elena@festiveevents.com',
    linkedin: 'https://linkedin.com',
    yearsExp: 12
  },
  {
    id: 'team-3',
    name: 'Harrison Sterling',
    role: 'Director of Technical Production & Stagecraft',
    bio: 'Former tour production supervisor for international philharmonics; specializes in structural engineering, acoustic balancing, and automated stage lighting.',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
    email: 'harrison@festiveevents.com',
    linkedin: 'https://linkedin.com',
    yearsExp: 14
  },
  {
    id: 'team-4',
    name: 'Chloe Devereaux',
    role: 'VIP Guest Relations & Hospitality Director',
    bio: 'Master of discrete luxury concierge services, protocol coordination for royal delegates, and private aircraft transfers.',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
    email: 'chloe@festiveevents.com',
    linkedin: 'https://linkedin.com',
    yearsExp: 10
  }
];

export const initialCompanySettings: CompanySettings = {
  companyName: 'Festive Luxe Events',
  tagline: 'Architects of Extraordinary Moments & Bespoke Celebrations',
  phone: '+1 (800) 845-9201',
  secondaryPhone: '+1 (212) 555-0198',
  email: 'concierge@festiveluxe.com',
  supportEmail: 'events@festiveluxe.com',
  address: '450 Park Avenue South, Suite 1800',
  cityStateZip: 'New York, NY 10016',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=450+Park+Avenue+South+New+York&t=&z=14&ie=UTF8&iwloc=&output=embed',
  mission: 'To orchestrate transcendental, emotionally stirring events where immaculate logistical discipline elevates sublime artistic vision.',
  vision: 'To remain the most trusted luxury event production house worldwide, creating memorable cultural moments for families, leaders, and artists.',
  history: 'Founded in 2012 by Julian Montgomery-Hayes, Festive Luxe began as an exclusive wedding styling atelier in Kensington before expanding into a global experiential production company operating across London, New York, Paris, and Dubai.',
  stats: {
    eventsProduced: 520,
    happyClientsPercent: 99.6,
    yearsExperience: 14,
    industryAwards: 42
  },
  socialLinks: {
    instagram: 'https://instagram.com/festiveluxe',
    facebook: 'https://facebook.com/festiveluxe',
    pinterest: 'https://pinterest.com/festiveluxe',
    linkedin: 'https://linkedin.com/company/festiveluxe'
  },
  businessHours: 'Monday – Friday: 9:00 AM – 7:00 PM EST (24/7 On-Call Concierge for active event weekends)'
};

export const initialMessages: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'Eleanor Vance',
    email: 'eleanor.vance@vancemedia.com',
    phone: '+1 (555) 234-8901',
    eventType: 'Weddings',
    eventDate: '2026-06-20',
    guestCount: 300,
    budget: '$150,000 - $250,000',
    subject: 'Destination Lake Como Wedding Inquiry',
    message: 'Hello Festive Luxe team, my fiancé and I are planning a 3-day wedding weekend on Lake Como for June 2026. We adore your aesthetic and would love to review your full-service design brochure and availability.',
    isRead: false,
    isStarred: true,
    replyStatus: 'pending',
    createdAt: '2026-10-30 14:22'
  },
  {
    id: 'msg-2',
    name: 'David Richardson',
    email: 'd.richardson@apexenergy.org',
    phone: '+1 (555) 876-4321',
    eventType: 'Corporate Events',
    eventDate: '2026-12-10',
    guestCount: 500,
    budget: '$200,000+',
    subject: 'Annual 2026 Leadership Gala & Awards',
    message: 'We are seeking an executive event planner for our global leadership conference in Manhattan. Need stagecraft, multi-screen projection, and seated dinner for 500 executives.',
    isRead: true,
    isStarred: false,
    replyStatus: 'in_progress',
    createdAt: '2026-10-28 09:15',
    replyNotes: 'Spoke with assistant on Oct 29. Sent presentation deck.'
  },
  {
    id: 'msg-3',
    name: 'Camilla Dupont',
    email: 'camilla@dupontatelier.fr',
    phone: '+33 6 12 34 56 78',
    eventType: 'Birthday Parties',
    eventDate: '2026-11-25',
    guestCount: 60,
    budget: '$50,000 - $100,000',
    subject: '40th Birthday Masquerade Ball',
    message: 'Planning a high-end black & gold masquerade party in a private venue. Looking for full floral design, customized cocktail lounge, and live swing band.',
    isRead: true,
    isStarred: true,
    replyStatus: 'replied',
    createdAt: '2026-10-25 18:40',
    replyNotes: 'Proposal draft sent with mood board.'
  }
];

export const initialAuditLogs: AuditLog[] = [
  {
    id: 'log-1',
    userEmail: 'admin@festiveevents.com',
    action: 'LOGIN',
    entity: 'Authentication',
    details: 'Administrator logged in from IP 192.168.1.1',
    createdAt: '2026-10-31 08:30'
  },
  {
    id: 'log-2',
    userEmail: 'admin@festiveevents.com',
    action: 'UPDATE',
    entity: 'Events',
    details: 'Updated guest count and gallery for Kensington Estate Royal Marquee Wedding',
    createdAt: '2026-10-30 16:15'
  },
  {
    id: 'log-3',
    userEmail: 'admin@festiveevents.com',
    action: 'CREATE',
    entity: 'Sliders',
    details: 'Added new homepage hero slider slide for Starlight Concert series',
    createdAt: '2026-10-29 11:05'
  }
];

export const initialAdminUser: User = {
  id: 'usr-admin-1',
  name: 'Julian Montgomery (Super Admin)',
  email: 'admin@festiveevents.com',
  role: 'super_admin',
  avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
  lastLogin: '2026-10-31 08:30'
};
