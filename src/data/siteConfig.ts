export interface NavLinkItem {
  label: string;
  to: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  quote: string;
  favouriteFlavour: string;
}

export const siteConfig = {
  brandName: 'Shubh Live Khakhra Studio',
  shortName: 'Shubh Live',
  tagline: 'Traditional Gujarati Snacks • Modern Shopping Experience',
  announcementText: 'Authentic Indian Snacks | Discover Your Favourite Crunch',
  demoBannerText:
    'Interactive Client Demo Storefront — All products, prices, testimonials, and payment steps shown are illustrative demo content.',

  // Replace with client's actual WhatsApp number (with country code, digits only) once confirmed
  whatsappNumberPlaceholder: '919999999999',
  whatsappDisplayPlaceholder: '+91 99999 99999 (Demo Placeholder)',

  instagramUrl: 'https://www.instagram.com/shubhlivekhakhrastudio/',
  instagramHandle: '@shubhlivekhakhrastudio',

  contactPlaceholders: {
    email: 'hello@shubhlivekhakhra-demo.example',
    phone: '+91 99999 99999 (Placeholder)',
    addressLine1: 'Studio Address Placeholder, Navrangpura Area',
    addressLine2: 'Ahmedabad, Gujarat — 380009 (Demo Location)',
    hours: 'Mon – Sat, 10:00 AM – 7:00 PM IST (Placeholder Hours)',
  },

  shipping: {
    sampleFlatRate: 50,
    freeShippingThreshold: 499,
    currencySymbol: '₹',
  },

  navLinks: [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
    { label: 'Our Story', to: '/our-story' },
    { label: 'Bulk Orders', to: '/bulk-orders' },
    { label: 'Contact', to: '/contact' },
  ] as NavLinkItem[],

  // Clearly marked illustrative demo testimonials (not real customer reviews)
  demoTestimonials: [
    {
      id: 'demo-t1',
      name: 'Aarav Patel (Sample Persona)',
      location: 'Ahmedabad, Gujarat',
      quote:
        'Demo review example: Imagine pairing crisp roasted Jeera Khakhra with evening masala chai — light, aromatic, and thoughtfully packed for daily snacking.',
      favouriteFlavour: 'Classic Jeera Khakhra',
    },
    {
      id: 'demo-t2',
      name: 'Meera Shah (Sample Persona)',
      location: 'Mumbai, Maharashtra',
      quote:
        'Demo review example: Having travel-friendly vacuum-sealed packs of Methi and Bajra khakhra makes traditional Gujarati flavours effortless to enjoy anywhere.',
      favouriteFlavour: 'Methi Khakhra',
    },
    {
      id: 'demo-t3',
      name: 'Rohan Desai (Sample Persona)',
      location: 'Bengaluru, Karnataka',
      quote:
        'Demo review example: Curated festive hampers featuring assorted millet and masala khakhra are an ideal thoughtful gifting option for family gatherings.',
      favouriteFlavour: 'Special Multigrain Khakhra',
    },
  ] as TestimonialItem[],
};
