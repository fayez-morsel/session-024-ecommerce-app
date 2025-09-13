// src/types.ts
export interface Product {
  id: number;
  name: string;
  brand: string;
  size: string;
  color: string;
  price: number;
  originalPrice?: number;
  itemsLeft: number;
  isFavorite: boolean;
  image: string;
  dateAdded: Date;
  rating?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ColorOption {
  name: string;
  class: string;
}

export interface FilterSections {
  brand: boolean;
  price: boolean;
  size: boolean;
  color: boolean;
}

export interface Brand {
  name: string;
  logo: string;
  count: number;
}