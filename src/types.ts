export interface Product {
  id: string;
  name: string;
  category: 'Sweet Bread' | 'White Bread' | 'Birthday Cake' | 'Pastry';
  price: number;
  description: string;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Category = Product['category'] | 'All';
