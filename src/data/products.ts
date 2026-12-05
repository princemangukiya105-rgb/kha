import { CategorySlug } from './categories';

export type WeightOption = '200g' | '400g' | '500g';

export interface ProductVariant {
  weight: WeightOption;
  price: number;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  variants: ProductVariant[];
  defaultWeight: WeightOption;
  image: string;
  gallery: string[];
  ingredientsPlaceholder: string[];
  storagePlaceholder: string;
  shelfLifePlaceholder: string;
  spiceLevel: 'Mild' | 'Medium' | 'Aromatic' | 'Savory';
  isBestseller?: boolean;
  tags: string[];
}

export const products: ProductItem[] = [
  {
    id: 'slk-jeera',
    slug: 'classic-jeera-khakhra',
    name: 'Classic Jeera Khakhra',
    category: 'jeera',
    categoryLabel: 'Jeera Khakhra',
    shortDescription:
      'Crisp whole-wheat discs infused with fragrant roasted cumin seeds for a light, timeless crunch.',
    fullDescription:
      'A quintessential Gujarati tea-time staple crafted for clean, earthy warmth. Illustrative demo description: slow-roasted cumin seeds are folded into whole-wheat dough and pressed thin until golden and crisp, pairing effortlessly with masala chai, curd, or mango pickle.',
    variants: [
      { weight: '200g', price: 120 },
      { weight: '400g', price: 230 },
      { weight: '500g', price: 280 },
    ],
    defaultWeight: '200g',
    image: '/images/product-jeera.jpg',
    gallery: ['/images/product-jeera.jpg', '/images/hero-khakhra.jpg', '/images/story-preparation.jpg'],
    ingredientsPlaceholder: [
      'Whole Wheat Flour (Sample Placeholder)',
      'Roasted Cumin Seeds / Jeera (Sample Placeholder)',
      'Edible Vegetable Oil / Ghee Option (Sample Placeholder)',
      'Iodized Salt (Sample Placeholder)',
    ],
    storagePlaceholder:
      'Placeholder instruction: Store in a cool, dry airtight container away from direct moisture to retain crispness.',
    shelfLifePlaceholder: 'Illustrative demo shelf life: Best enjoyed fresh within sample pack period.',
    spiceLevel: 'Mild',
    isBestseller: true,
    tags: ['Tea-Time', 'Classic', 'Cumin'],
  },
  {
    id: 'slk-methi',
    slug: 'methi-khakhra',
    name: 'Methi Khakhra',
    category: 'methi',
    categoryLabel: 'Methi Khakhra',
    shortDescription:
      'Aromatic dried fenugreek leaves balanced with gentle turmeric and warm home-style spices.',
    fullDescription:
      'Inspired by the beloved Gujarati methi thepla tradition, transformed into a light, travel-ready crisp. Illustrative demo description: kasuri methi, subtle turmeric, and balanced seasoning deliver an unmistakable comforting aroma in every bite.',
    variants: [
      { weight: '200g', price: 130 },
      { weight: '400g', price: 250 },
      { weight: '500g', price: 305 },
    ],
    defaultWeight: '200g',
    image: '/images/product-methi.jpg',
    gallery: ['/images/product-methi.jpg', '/images/collection-collage.jpg', '/images/hero-khakhra.jpg'],
    ingredientsPlaceholder: [
      'Whole Wheat Flour (Sample Placeholder)',
      'Dried Fenugreek Leaves / Kasuri Methi (Sample Placeholder)',
      'Turmeric & Subtle Spice Blend (Sample Placeholder)',
      'Edible Oil & Salt (Sample Placeholder)',
    ],
    storagePlaceholder:
      'Placeholder instruction: Reseal pouch tightly or transfer to an airtight jar after opening.',
    shelfLifePlaceholder: 'Illustrative demo shelf life: Best enjoyed fresh within sample pack period.',
    spiceLevel: 'Aromatic',
    isBestseller: true,
    tags: ['Fenugreek', 'Travel Snack', 'Bestseller'],
  },
  {
    id: 'slk-masala',
    slug: 'masala-khakhra',
    name: 'Masala Khakhra',
    category: 'masala',
    categoryLabel: 'Masala Khakhra',
    shortDescription:
      'Bold, comforting Indian spices roasted evenly into thin golden khakhra for flavour lovers.',
    fullDescription:
      'Designed for snack lovers who crave vibrant warmth without overwhelming heat. Illustrative demo description: a classic blend of Kashmiri chilli notes, coriander, turmeric, and toasted spices meets ultra-crisp whole-wheat texture.',
    variants: [
      { weight: '200g', price: 140 },
      { weight: '400g', price: 270 },
      { weight: '500g', price: 330 },
    ],
    defaultWeight: '200g',
    image: '/images/product-masala.jpg',
    gallery: ['/images/product-masala.jpg', '/images/collection-collage.jpg', '/images/story-preparation.jpg'],
    ingredientsPlaceholder: [
      'Whole Wheat Flour (Sample Placeholder)',
      'Red Chilli & Coriander Powder (Sample Placeholder)',
      'Turmeric & Roasted Spices (Sample Placeholder)',
      'Edible Oil & Salt (Sample Placeholder)',
    ],
    storagePlaceholder:
      'Placeholder instruction: Keep in an airtight jar at ambient room temperature away from humidity.',
    shelfLifePlaceholder: 'Illustrative demo shelf life: Best enjoyed fresh within sample pack period.',
    spiceLevel: 'Medium',
    isBestseller: true,
    tags: ['Spiced', 'Evening Chai', 'Bestseller'],
  },
  {
    id: 'slk-garlic',
    slug: 'garlic-khakhra',
    name: 'Garlic Khakhra',
    category: 'special',
    categoryLabel: 'Special Khakhra',
    shortDescription:
      'Rich roasted garlic aroma paired with subtle red chilli and savory Gujarati seasoning.',
    fullDescription:
      'Savory, aromatic, and deeply satisfying on its own or topped with chopped onions and sev. Illustrative demo description: toasted garlic notes infuse every crisp sheet with a warm, lingering finish.',
    variants: [
      { weight: '200g', price: 150 },
      { weight: '400g', price: 290 },
      { weight: '500g', price: 350 },
    ],
    defaultWeight: '200g',
    image: '/images/product-garlic.jpg',
    gallery: ['/images/product-garlic.jpg', '/images/hero-khakhra.jpg', '/images/collection-collage.jpg'],
    ingredientsPlaceholder: [
      'Whole Wheat Flour (Sample Placeholder)',
      'Roasted Garlic & Garlic Seasoning (Sample Placeholder)',
      'Red Chilli Flakes & Spices (Sample Placeholder)',
      'Edible Oil & Salt (Sample Placeholder)',
    ],
    storagePlaceholder:
      'Placeholder instruction: Store in a cool, dry place in an airtight container.',
    shelfLifePlaceholder: 'Illustrative demo shelf life: Best enjoyed fresh within sample pack period.',
    spiceLevel: 'Savory',
    isBestseller: true,
    tags: ['Savory', 'Garlic', 'Chaat Base'],
  },
  {
    id: 'slk-bajra',
    slug: 'bajra-khakhra',
    name: 'Bajra Khakhra',
    category: 'millet',
    categoryLabel: 'Millet Khakhra',
    shortDescription:
      'Earthy pearl millet flour finished with white sesame seeds for rustic, wholesome crunch.',
    fullDescription:
      'Celebrating traditional Kathiyawadi and Gujarati millet kitchens in a crisp modern format. Illustrative demo description: pearl millet (bajra) and toasted sesame seeds offer a hearty, nutty bite ideal for morning breakfasts or evening tea.',
    variants: [
      { weight: '200g', price: 160 },
      { weight: '400g', price: 305 },
      { weight: '500g', price: 375 },
    ],
    defaultWeight: '200g',
    image: '/images/product-bajra.jpg',
    gallery: ['/images/product-bajra.jpg', '/images/collection-collage.jpg', '/images/story-preparation.jpg'],
    ingredientsPlaceholder: [
      'Pearl Millet / Bajra Flour (Sample Placeholder)',
      'Whole Wheat Blend (Sample Placeholder)',
      'White Sesame Seeds & Cumin (Sample Placeholder)',
      'Edible Oil & Salt (Sample Placeholder)',
    ],
    storagePlaceholder:
      'Placeholder instruction: Keep sealed in a dry container; avoid exposure to damp air.',
    shelfLifePlaceholder: 'Illustrative demo shelf life: Best enjoyed fresh within sample pack period.',
    spiceLevel: 'Mild',
    isBestseller: true,
    tags: ['Millet', 'Wholesome', 'Sesame'],
  },
  {
    id: 'slk-multigrain',
    slug: 'special-multigrain-khakhra',
    name: 'Special Multigrain Khakhra',
    category: 'special',
    categoryLabel: 'Special Khakhra',
    shortDescription:
      'Hearty multi-flour blend speckled with roasted flax, sesame, and subtle spice notes.',
    fullDescription:
      'Crafted for mindful everyday snacking without compromising on authentic Gujarati crispness. Illustrative demo description: a thoughtful medley of grains and toasted seeds delivers layered texture and nutty richness.',
    variants: [
      { weight: '200g', price: 180 },
      { weight: '400g', price: 345 },
      { weight: '500g', price: 420 },
    ],
    defaultWeight: '200g',
    image: '/images/product-multigrain.jpg',
    gallery: ['/images/product-multigrain.jpg', '/images/hero-khakhra.jpg', '/images/collection-collage.jpg'],
    ingredientsPlaceholder: [
      'Multigrain Flour Blend (Wheat, Bajra, Jowar, Oats - Sample Placeholder)',
      'Flaxseeds & Sesame Seeds (Sample Placeholder)',
      'Mild Carom & Cumin Notes (Sample Placeholder)',
      'Edible Oil & Salt (Sample Placeholder)',
    ],
    storagePlaceholder:
      'Placeholder instruction: Store in an airtight container in a cool, dry pantry.',
    shelfLifePlaceholder: 'Illustrative demo shelf life: Best enjoyed fresh within sample pack period.',
    spiceLevel: 'Aromatic',
    isBestseller: true,
    tags: ['Multigrain', 'Seeds', 'Mindful Snacking'],
  },
  {
    id: 'slk-sada-regular',
    slug: 'classic-sada-regular-khakhra',
    name: 'Classic Sada Regular Khakhra',
    category: 'regular',
    categoryLabel: 'Regular Khakhra',
    shortDescription:
      'Pure, lightly salted whole-wheat khakhra — clean, crisp, and endlessly versatile.',
    fullDescription:
      'The purest expression of traditional khakhra. Illustrative demo description: thin, evenly blistered whole-wheat sheets seasoned gently with salt, ready to pair with ghee, chhundo, buttermilk, or evening chai.',
    variants: [
      { weight: '200g', price: 110 },
      { weight: '400g', price: 210 },
      { weight: '500g', price: 255 },
    ],
    defaultWeight: '200g',
    image: '/images/product-regular.jpg',
    gallery: ['/images/product-regular.jpg', '/images/story-preparation.jpg', '/images/hero-khakhra.jpg'],
    ingredientsPlaceholder: [
      'Whole Wheat Flour (Sample Placeholder)',
      'Edible Oil / Ghee Option (Sample Placeholder)',
      'Salt (Sample Placeholder)',
    ],
    storagePlaceholder:
      'Placeholder instruction: Seal tightly after opening to keep crisp.',
    shelfLifePlaceholder: 'Illustrative demo shelf life: Best enjoyed fresh within sample pack period.',
    spiceLevel: 'Mild',
    tags: ['Plain', 'Everyday', 'Family Favourite'],
  },
  {
    id: 'slk-kothmir-mirchi',
    slug: 'kothmir-mirchi-special-khakhra',
    name: 'Kothmir Mirchi Special Khakhra',
    category: 'special',
    categoryLabel: 'Special Khakhra',
    shortDescription:
      'Fresh coriander herb aroma balanced with bright green chilli warmth and sesame.',
    fullDescription:
      'Vibrant, herby, and unmistakably festive. Illustrative demo description: fragrant coriander leaf notes meet gentle green chilli zing and toasted sesame seeds for a lively afternoon crunch.',
    variants: [
      { weight: '200g', price: 165 },
      { weight: '400g', price: 315 },
      { weight: '500g', price: 385 },
    ],
    defaultWeight: '200g',
    image: '/images/product-special.jpg',
    gallery: ['/images/product-special.jpg', '/images/collection-collage.jpg', '/images/hero-khakhra.jpg'],
    ingredientsPlaceholder: [
      'Whole Wheat Flour (Sample Placeholder)',
      'Coriander Leaves / Kothmir (Sample Placeholder)',
      'Green Chilli & Sesame Seeds (Sample Placeholder)',
      'Edible Oil & Salt (Sample Placeholder)',
    ],
    storagePlaceholder:
      'Placeholder instruction: Keep in a dry, airtight container away from sunlight.',
    shelfLifePlaceholder: 'Illustrative demo shelf life: Best enjoyed fresh within sample pack period.',
    spiceLevel: 'Medium',
    tags: ['Herb', 'Green Chilli', 'Special Edition'],
  },
];

export function getProductBySlug(slug: string): ProductItem | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductPrice(product: ProductItem, weight: WeightOption): number {
  const found = product.variants.find((v) => v.weight === weight);
  return found ? found.price : product.variants[0].price;
}
