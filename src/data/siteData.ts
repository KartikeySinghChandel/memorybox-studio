export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  couple?: string;
  location?: string;
  objectPosition?: string;
  aspect?: 'portrait' | 'landscape' | 'square';
}

export interface PillarItem {
  numeral: string;
  title: string;
  body: string;
}

export interface TestimonialItem {
  id: string;
  headline: string;
  quote: string;
  couple: string;
  event: string;
  location: string;
  image: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export const BRAND = {
  name: 'MEMORY BOX',
  subName: 'The Wedding Studio',
  fullTitle: 'MemoryBox Studio',
  founder: 'Shubham Solanki',
  tagline: 'A World of Wonder in Every Frame',
  logo: '/images/logo-transparent.png',
  email: 'Contact@memoryboxindia.in',
  phones: ['+91 89622 92176', '+91 88395 61156'],
  primaryPhoneTel: 'tel:+918962292176',
  address: 'Doulatganj, Laskar, Gwalior, Madhya Pradesh, India, 474001',
  instagram: 'https://www.instagram.com/memorybox_theweddingstudio/',
  instagramHandle: '@memorybox_theweddingstudio',
  youtube: 'https://www.youtube.com/@memorybox_theweddingstudio',
  facebook: 'https://www.facebook.com/people/Memorybox/100064318200944/?sk=reels_tab',
  website: 'https://memoryboxindia.in/',
  destinations: ['Gwalior', 'Delhi', 'Kashmir', 'Manali', 'Rishikesh', 'Bhopal'],
  stats: [
    { value: 250, suffix: '+', label: 'Weddings Captured' },
    { value: 8, suffix: '+', label: 'Years of Storytelling' },
    { value: 100, suffix: '+', label: 'Five-Star Reviews' },
  ],
};

export const HERO_MEDIA = {
  primary: '/images/hero-1.jpg',
  secondary: '/images/hero-2.jpg',
  posterAlt: 'MemoryBox Studio — luxury Indian wedding couple portrait',
};

export const WEDDING_GALLERY: GalleryPhoto[] = [
  {
    id: 'wed-1',
    src: '/images/hero-1.jpg',
    alt: 'Candid evening portrait of bride and groom smiling in warm light',
    caption: 'A quiet, joyful embrace amid the glow of the celebration',
    couple: 'Aditya & Meera',
    location: 'Gwalior',
    objectPosition: '50% 22%',
    aspect: 'portrait',
  },
  {
    id: 'wed-2',
    src: '/images/shot-10.avif',
    alt: 'Editorial wedding ceremony frame captured by MemoryBox Studio',
    caption: 'Timeless rituals framed with natural light and quiet grace',
    couple: 'Kunal & Pihu',
    location: 'Bhopal',
    objectPosition: '50% 20%',
    aspect: 'portrait',
  },
  {
    id: 'wed-3',
    src: '/images/shot-40.jpg',
    alt: 'Wedding couple portrait celebrating together',
    caption: 'Genuine emotion, laughter, and heritage woven into one frame',
    couple: 'Aryan & Siya',
    location: 'Delhi',
    objectPosition: '50% 25%',
    aspect: 'landscape',
  },
  {
    id: 'wed-4',
    src: '/images/shot-13.avif',
    alt: 'Bride and groom editorial wedding portrait',
    caption: 'Soft, light-filled portraiture crafted to endure for generations',
    couple: 'Raj & Kavya',
    location: 'Gwalior',
    objectPosition: '50% 18%',
    aspect: 'portrait',
  },
  {
    id: 'wed-5',
    src: '/images/shot-15.avif',
    alt: 'Grand wedding celebration portrait',
    caption: 'Every glance, every blessing, preserved exactly as it felt',
    couple: 'Siddharth & Isha',
    location: 'Rishikesh',
    objectPosition: '50% 22%',
    aspect: 'portrait',
  },
  {
    id: 'wed-6',
    src: '/images/shot-16.avif',
    alt: 'Royal wedding ceremony detail',
    caption: 'Intimate storytelling across vibrant Indian wedding traditions',
    couple: 'Rohan & Ananya',
    location: 'Udaipur',
    objectPosition: '50% 20%',
    aspect: 'landscape',
  },
];

export const PREWEDDING_GALLERY: GalleryPhoto[] = [
  {
    id: 'pre-1',
    src: '/images/hero-2.jpg',
    alt: 'Romantic pre-wedding couple session captured in golden tones',
    caption: 'Unscripted chemistry, airy compositions, and golden-hour calm',
    couple: 'Kunal & Pihu',
    location: 'Kashmir',
    objectPosition: '50% 22%',
    aspect: 'portrait',
  },
  {
    id: 'pre-2',
    src: '/images/shot-23.avif',
    alt: 'Editorial pre-wedding portrait in scenic location',
    caption: 'Intimate pre-wedding frames designed like pages from a magazine',
    couple: 'Aditya & Meera',
    location: 'Manali',
    objectPosition: '50% 20%',
    aspect: 'portrait',
  },
  {
    id: 'pre-3',
    src: '/images/shot-26.avif',
    alt: 'Pre-wedding couple walk and candid laugh',
    caption: 'Movement, warmth, and the quiet anticipation before the vows',
    couple: 'Aryan & Siya',
    location: 'Rishikesh',
    objectPosition: '50% 25%',
    aspect: 'landscape',
  },
  {
    id: 'pre-4',
    src: '/images/shot-33.avif',
    alt: 'Destination pre-wedding storytelling frame',
    caption: 'Poetic destination pre-wedding sessions across India',
    couple: 'Siddharth & Isha',
    location: 'Delhi',
    objectPosition: '50% 20%',
    aspect: 'portrait',
  },
  {
    id: 'pre-5',
    src: '/images/shot-shu.avif',
    alt: 'Signature couple portrait by Shubham Solanki',
    caption: 'Signature light-and-airy couple portraiture by Shubham Solanki',
    couple: 'Raj & Kavya',
    location: 'Gwalior',
    objectPosition: '50% 18%',
    aspect: 'portrait',
  },
  {
    id: 'pre-6',
    src: '/images/shot-14.avif',
    alt: 'Fine art engagement and pre-wedding moment',
    caption: 'Every story begins softly — crafted with patience and heart',
    couple: 'Dev & Tara',
    location: 'Bhopal',
    objectPosition: '50% 22%',
    aspect: 'landscape',
  },
];

export const CRAFT_PILLARS: PillarItem[] = [
  {
    numeral: 'I',
    title: 'Wedding Photography',
    body: 'From the intimacy of the haldi and mehendi to the grandeur of the pheras and reception, we honour every ritual with timeless, light-filled compositions that preserve genuine emotion.',
  },
  {
    numeral: 'II',
    title: 'Pre-Wedding & Films',
    body: 'Across Kashmir, Manali, Rishikesh, Delhi, and Gwalior, we direct relaxed pre-wedding shoots and cinematic wedding films that feel natural, poetic, and unmistakably yours.',
  },
  {
    numeral: 'III',
    title: 'Heirloom Keepsakes',
    body: 'Your memories deserve more than a screen. We craft bespoke photo albums, curated print collections, and custom memory boxes designed to be treasured for generations.',
  },
];

export const SERVICES_PILLARS: PillarItem[] = [
  {
    numeral: 'I',
    title: 'Full Wedding Coverage',
    body: 'Customizable multi-day coverage featuring candid photographers, traditional portrait artists, and drone-assisted cinematic filmmakers tailored to your celebration itinerary.',
  },
  {
    numeral: 'II',
    title: 'Pre-Wedding & Proposals',
    body: 'From surprise proposal planning to editorial destination pre-wedding sessions, we guide locations, outfits, and timing so you feel effortless in front of the lens.',
  },
  {
    numeral: 'III',
    title: 'Engagements & Family Stories',
    body: 'Intimate engagements, milestone celebrations, maternity portraits, and family gatherings — captured with the same warmth, artistry, and care as our grand weddings.',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    headline: 'Every photo looks like it is straight out of a magazine.',
    quote:
      'Working with Shubham and the MemoryBox Studio team was an unforgettable experience. They were deeply attentive to every ritual and family detail, coaching us gently so our portraits felt natural and effortless. Every single frame looks timeless and breathtaking — truly the finest wedding photographs we could have dreamed of.',
    couple: 'Aditya & Meera',
    event: 'Royal Wedding · Gwalior',
    location: 'Gwalior, M.P.',
    image: '/images/r1.jpg',
  },
  {
    id: 't2',
    headline: 'They made us feel completely at ease from the first frame.',
    quote:
      'If you are wondering who to trust with your wedding memories, look no further than MemoryBox Studio. We were nervous in front of the camera during our pre-wedding shoot, yet Shubham made us laugh and feel effortless within minutes. Receiving our teaser shots so quickly left our entire family speechless.',
    couple: 'Kunal & Pihu',
    event: 'Pre-Wedding & Wedding',
    location: 'Bhopal & Kashmir',
    image: '/images/r2.jpg',
  },
  {
    id: 't3',
    headline: 'Warm, flexible, and extraordinary behind the lens.',
    quote:
      'Even when the celebration schedule shifted unexpectedly, the MemoryBox team stayed calm, organized, and creative throughout. They gently gathered our families for portraits without ever rushing the joy of the moment. Their eye for light and candid emotion gave us heirlooms we will cherish forever.',
    couple: 'Aryan & Siya',
    event: 'Destination Wedding',
    location: 'Delhi & Rishikesh',
    image: '/images/r3.jpg',
  },
];

export const FAQS: FaqItem[] = [
  {
    q: 'How can we reserve MemoryBox Studio for our wedding?',
    a: 'Simply share your event dates, venue, and celebration details using the inquiry form below. Once we confirm availability, we will walk you through our customizable photography and film packages. A booking agreement and retainer confirm your dates exclusively for your wedding.',
  },
  {
    q: 'Do you travel for destination weddings and pre-wedding shoots?',
    a: 'Yes. While we are based in Doulatganj, Gwalior (Madhya Pradesh), we have captured over 250+ celebrations across Delhi, Kashmir, Manali, Rishikesh, Bhopal, and destinations across India. Travel and stay arrangements are seamlessly included in our custom destination quotes.',
  },
  {
    q: 'How many photos will we receive, and what is the delivery timeline?',
    a: 'We prioritize artistic quality over sheer quantity. Typically you receive 60–90 curated, high-resolution, colour-graded images per hour of coverage. You will receive your first teaser gallery within 5 days to share with family and friends, and your complete private online gallery within 4–8 weeks.',
  },
  {
    q: 'Do we receive watermark-free images and album options?',
    a: 'Every photograph delivered in your final gallery is high-resolution and completely watermark-free, ready for personal printing and sharing. We also craft bespoke, hand-designed heirloom wedding albums and custom MemoryBox keepsakes.',
  },
  {
    q: 'Can we request raw or unedited photos?',
    a: 'Because meticulous curation and colour grading are central to the MemoryBox signature aesthetic, we carefully remove duplicates, test shots, and unflattering blinks — and polish every selected frame by hand. For this reason, we deliver finished, colour-graded photographs rather than raw files.',
  },
  {
    q: 'How far in advance should we book our wedding date?',
    a: 'Peak Indian wedding dates between October and March fill quickly. We recommend reaching out 4–9 months in advance to ensure availability for both your wedding ceremonies and your pre-wedding shoot.',
  },
];
