import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Classic Chocolate Croissant',
    category: 'Pastry',
    price: 25000,
    description: 'Buttery, flaky pastry filled with premium dark chocolate. A timeless classic made with traditional French techniques.',
    image: 'https://picsum.photos/seed/croissant/600/600',
  },
  {
    id: '2',
    name: 'Artisan Sourdough',
    category: 'White Bread',
    price: 45000,
    description: 'Naturally leavened bread with a crisp crust and airy interior. Fermented for 24 hours for deep flavor.',
    image: 'https://picsum.photos/seed/sourdough/600/600',
  },
  {
    id: '3',
    name: 'Japanese Milk Bread',
    category: 'White Bread',
    price: 35000,
    description: 'Incredibly soft and fluffy white bread made with the Tangzhong method. Perfect for toast or sandwiches.',
    image: 'https://picsum.photos/seed/milkbread/600/600',
  },
  {
    id: '4',
    name: 'Red Velvet Dream Cake',
    category: 'Birthday Cake',
    price: 350000,
    description: 'Velvety red cocoa sponge layered with smooth cream cheese frosting. Elegant and delicious for any celebration.',
    image: 'https://picsum.photos/seed/redvelvet/600/600',
  },
  {
    id: '5',
    name: 'Cinnamon Swirl Roll',
    category: 'Sweet Bread',
    price: 22000,
    description: 'Soft dough swirled with aromatic cinnamon and brown sugar, topped with a light vanilla glaze.',
    image: 'https://picsum.photos/seed/cinnamon/600/600',
  },
  {
    id: '6',
    name: 'Almond Croissant',
    category: 'Pastry',
    price: 28000,
    description: 'Our signature croissant soaked in syrup, filled with almond cream, and topped with toasted flaked almonds.',
    image: 'https://picsum.photos/seed/almond/600/600',
  },
  {
    id: '7',
    name: 'Whole Wheat Honey Loaf',
    category: 'White Bread',
    price: 38000,
    description: 'Nutritious whole wheat bread sweetened with a touch of local honey. Healthy and flavorful.',
    image: 'https://picsum.photos/seed/wheat/600/600',
  },
  {
    id: '8',
    name: 'Strawberry Shortcake',
    category: 'Birthday Cake',
    price: 320000,
    description: 'Light sponge cake with fresh strawberries and whipped cream. A refreshing classic.',
    image: 'https://picsum.photos/seed/strawberry/600/600',
  },
];

export const CATEGORIES: string[] = ['All', 'Sweet Bread', 'White Bread', 'Birthday Cake', 'Pastry'];
