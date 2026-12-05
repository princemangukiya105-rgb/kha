export type CategorySlug =
  | 'regular'
  | 'masala'
  | 'methi'
  | 'jeera'
  | 'millet'
  | 'special';

export interface CategoryItem {
  id: CategorySlug;
  name: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
}

export const categories: CategoryItem[] = [
  {
    id: 'regular',
    name: 'Regular Khakhra',
    shortDescription: 'Timeless whole-wheat crispness for everyday chai and light meals.',
    image: '/images/product-regular.jpg',
    imageAlt: 'Classic Regular Wheat Khakhra stacked on a stoneware plate',
  },
  {
    id: 'masala',
    name: 'Masala Khakhra',
    shortDescription: 'Balanced Indian spice blends roasted into every crunchy bite.',
    image: '/images/product-masala.jpg',
    imageAlt: 'Spiced Masala Khakhra dusted with Indian aromatics',
  },
  {
    id: 'methi',
    name: 'Methi Khakhra',
    shortDescription: 'Aromatic fenugreek leaves folded into warm golden wheat crisps.',
    image: '/images/product-methi.jpg',
    imageAlt: 'Methi Khakhra speckled with dried fenugreek leaves',
  },
  {
    id: 'jeera',
    name: 'Jeera Khakhra',
    shortDescription: 'Fragrant roasted cumin seeds paired with delicate flaky texture.',
    image: '/images/product-jeera.jpg',
    imageAlt: 'Classic Jeera Khakhra with roasted cumin seeds',
  },
  {
    id: 'millet',
    name: 'Millet Khakhra',
    shortDescription: 'Nutty bajra and jowar flours crafted for wholesome snacking.',
    image: '/images/product-bajra.jpg',
    imageAlt: 'Bajra Millet Khakhra topped with white sesame seeds',
  },
  {
    id: 'special',
    name: 'Special Khakhra',
    shortDescription: 'Signature regional combinations, garlic infusions, and multigrain blends.',
    image: '/images/product-multigrain.jpg',
    imageAlt: 'Special Multigrain Khakhra platter with roasted seeds',
  },
];
