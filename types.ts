
export type Category = "Men's Watches" | "Women's Watches" | "Accessories & Gifts" | "Personalized";

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: Category;
  image: string;
  thumbnails: string[];
  features: string[];
  isNew?: boolean;
  isBestSeller?: boolean;
  badgeText?: string;
}

export interface CartItem extends Product {
  quantity: number;
  engraving?: string;
}

export interface Review {
  id: string;
  user: string;
  rating: number;
  comment: string;
  date: string;
}
