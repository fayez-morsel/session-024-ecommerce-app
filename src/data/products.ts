// src/data.ts
import type { Product, Brand, ColorOption } from '../types';

export const products: Product[] = [
  {
    id: 1,
    name: "Shirt Soft Cotton",
    brand: "Nike",
    size: "M",
    color: "white",
    price: 60.00,
    originalPrice: 80.00,
    itemsLeft: 12,
    isFavorite: false,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop",
    dateAdded: new Date('2024-01-15'),
    rating: 4.5
  },
  {
    id: 2,
    name: "Zip Up Mock Shirt",
    brand: "Adidas",
    size: "L", 
    color: "gray",
    price: 80.00,
    itemsLeft: 8,
    isFavorite: false,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=400&h=400&fit=crop",
    dateAdded: new Date('2024-01-10'),
    rating: 4.2
  },
  {
    id: 3,
    name: "Classic Long Sleeve",
    brand: "Under Armour",
    size: "XL",
    color: "gray",
    price: 55.00,
    itemsLeft: 25,
    isFavorite: false,
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=400&fit=crop",
    dateAdded: new Date('2024-01-20'),
    rating: 4.8
  },
  {
    id: 4,
    name: "Shirt Soft Cotton",
    brand: "New Balance",
    size: "M",
    color: "beige",
    price: 45.00,
    itemsLeft: 5,
    isFavorite: false,
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=400&fit=crop",
    dateAdded: new Date('2024-01-08'),
    rating: 4.0
  },
  {
    id: 5,
    name: "Shirt Soft Cotton",
    brand: "Puma",
    size: "S",
    color: "gray",
    price: 42.00,
    itemsLeft: 15,
    isFavorite: false,
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1?w=400&h=400&fit=crop",
    dateAdded: new Date('2024-01-12'),
    rating: 4.3
  },
  {
    id: 6,
    name: "Shirt Soft Cotton",
    brand: "Uniqlo",
    size: "L",
    color: "beige",
    price: 38.00,
    itemsLeft: 40,
    isFavorite: false,
    image: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop",
    dateAdded: new Date('2024-01-18'),
    rating: 4.1
  }
];

export const brands: Brand[] = [
  { name: "Nike", logo: "https://logos-world.net/wp-content/uploads/2020/04/Nike-Logo.png", count: 16 },
  { name: "Adidas", logo: "https://logos-world.net/wp-content/uploads/2020/04/Adidas-Logo.png", count: 12 },
  { name: "New Balance", logo: "../logos/nb.png", count: 6 },
  { name: "Puma", logo: "https://logos-world.net/wp-content/uploads/2020/04/Puma-Logo.png", count: 4 },
  { name: "Uniqlo", logo: "../logos/one.png", count: 3 }
];

export const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

export const colors: ColorOption[] = [
  { name: "black", class: "bg-black" },
  { name: "white", class: "bg-white border border-gray-300" },
  { name: "red", class: "bg-red-500" },
  { name: "blue", class: "bg-blue-500" },
  { name: "green", class: "bg-green-500" },
  { name: "yellow", class: "bg-yellow-500" },
  { name: "purple", class: "bg-purple-500" },
  { name: "pink", class: "bg-pink-500" },
  { name: "gray", class: "bg-gray-500" },
  { name: "beige", class: "bg-yellow-100" }
];