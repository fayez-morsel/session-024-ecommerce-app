// src/components/ProductCard.tsx
import React from "react";
import { Heart, Star } from "lucide-react";
import type { Product } from "../types";

interface Props {
  product: Product;
  toggleFavorite: (id: number) => void;
  addToCart: (product: Product) => void;
  listView?: boolean;
}

const ProductCard: React.FC<Props> = ({ 
  product, 
  toggleFavorite, 
  addToCart, 
}) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 sm:h-56 object-cover"
        />
        <button
          onClick={() => toggleFavorite(product.id)}
          className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm hover:shadow-md"
        >
          <Heart
            className={`w-4 h-4 ${
              product.isFavorite ? "fill-red-500 text-red-500" : "text-gray-400"
            }`}
          />
        </button>
        <div className="absolute bottom-3 left-3">
          <span className="bg-teal-400 text-white px-2 py-1 rounded text-xs font-medium">
            On sale
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-sm font-medium text-gray-900 mb-1">{product.name}</h3>
        <p className="text-xs text-gray-500 mb-2">{product.brand}</p>
        
        <div className="flex items-center gap-2 mb-2">
          <span className="text-blue-600 font-semibold text-sm">${product.price.toFixed(2)}</span>
          {product.originalPrice && (
            <span className="text-gray-400 text-xs line-through">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>
        
        <div className="flex items-center gap-1 mb-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`w-3 h-3 ${
                star <= (product.rating || 0) ? "text-yellow-400 fill-current" : "text-gray-300"
              }`}
            />
          ))}
          <span className="text-xs text-gray-500 ml-1">{product.rating}</span>
        </div>
        
        <p className="text-xs text-gray-500 mb-3">{product.itemsLeft} items left</p>
        
        <button
          onClick={() => addToCart(product)}
          className="w-full px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
        >
          Add to cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;