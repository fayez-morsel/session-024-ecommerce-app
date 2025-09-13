// src/components/Header.tsx
import React from 'react';
import { ShoppingCart, Filter } from 'lucide-react';

interface HeaderProps {
  onCartToggle: () => void;
  onFilterToggle: () => void;
  cartCount: number;
  resultsCount: number;
}

const Header: React.FC<HeaderProps> = ({ 
  onCartToggle, 
  onFilterToggle, 
  cartCount, 
  resultsCount 
}) => {
  return (
    <header className="bg-white border-b border-gray-200">
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-sm">Home</span>
        <span className="text-gray-400 text-sm"></span>
          <span className="text-gray-600 text-sm font-medium">Clothes</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-sm text-gray-600">{resultsCount} results for clothes</span>
          <button
            className="relative p-2 rounded-lg hover:bg-gray-100"
            onClick={onCartToggle}
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5 min-w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden">
        {/* Top row with results count and cart */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
          <h1 className="text-sm font-medium text-gray-900">
            {resultsCount} result{resultsCount !== 1 ? 's' : ''} for clothes
          </h1>
          <button
            className="relative p-2"
            onClick={onCartToggle}
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full px-1.5 min-w-4 h-4 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
        
        {/* Filter button row */}
        <div className="flex items-center justify-between px-4 py-3">
          <button
            className="flex items-center gap-2 text-blue-600 text-sm font-medium"
            onClick={onFilterToggle}
          >
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="text-blue-600 text-sm font-medium">
            Advanced
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;