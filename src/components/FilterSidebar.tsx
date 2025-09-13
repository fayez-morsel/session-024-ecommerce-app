// src/components/FilterSidebar.tsx
import React, { useMemo } from "react";
import { ChevronDown, ChevronUp, Search, X } from "lucide-react";
import type { ColorOption, FilterSections, Brand } from "../types";

interface Props {
  brands: Brand[];
  sizes: string[];
  colors: ColorOption[];
  selectedBrands: string[];
  selectedSizes: string[];
  selectedColors: string[];
  priceRange: { min: number; max: number };
  searchText: string;
  filterSections: FilterSections;
  toggleBrand: (brand: string) => void;
  toggleSize: (size: string) => void;
  toggleColor: (color: string) => void;
  toggleFilterSection: (section: keyof FilterSections) => void;
  setPriceRange: (range: { min: number; max: number }) => void;
  setSearchText: (text: string) => void;
  clearAllFilters: () => void;
  isMobile?: boolean;
  closeMobile?: () => void;
}

const MIN_POSSIBLE = 0;
const MAX_POSSIBLE = 300;

const FilterSidebar: React.FC<Props> = ({
  brands,
  sizes,
  colors,
  selectedBrands,
  selectedSizes,
  selectedColors,
  priceRange,
  searchText,
  filterSections,
  toggleBrand,
  toggleSize,
  toggleColor,
  toggleFilterSection,
  setPriceRange,
  setSearchText,
  isMobile = false,
  closeMobile,
}) => {
  const { minPercent, maxPercent } = useMemo(() => {
    const minPercent = ((priceRange.min - MIN_POSSIBLE) / (MAX_POSSIBLE - MIN_POSSIBLE)) * 100;
    const maxPercent = ((priceRange.max - MIN_POSSIBLE) / (MAX_POSSIBLE - MIN_POSSIBLE)) * 100;
    return { minPercent, maxPercent };
  }, [priceRange.min, priceRange.max]);

  const handleMinChange = (value: number) => {
    const newMin = Math.max(MIN_POSSIBLE, Math.min(value, priceRange.max - 1));
    setPriceRange({ min: newMin, max: priceRange.max });
  };

  const handleMaxChange = (value: number) => {
    const newMax = Math.min(MAX_POSSIBLE, Math.max(value, priceRange.min + 1));
    setPriceRange({ min: priceRange.min, max: newMax });
  };

  return (
    <div className={`bg-white ${isMobile ? "h-full overflow-y-auto" : "border-r border-gray-200"}`}>
      {isMobile && (
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Filter</h2>
          <button onClick={closeMobile} aria-label="Close filters">
            <X className="w-6 h-6" />
          </button>
        </div>
      )}

      <div className="p-4 space-y-6">
        {/* Brand Filter */}
        <div>
          <button
            className="flex items-center justify-between w-full mb-3 text-left"
            onClick={() => toggleFilterSection("brand")}
            aria-expanded={filterSections.brand}
          >
            <h3 className="font-medium text-gray-900">Brand</h3>
            {filterSections.brand ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {filterSections.brand && (
            <div className="space-y-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search brand..."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                />
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto">
                {brands
                  .filter((b) => b.name.toLowerCase().includes(searchText.toLowerCase()))
                  .map((brand) => (
                    <label
                      key={brand.name}
                      className="flex items-center gap-3 text-sm cursor-pointer hover:bg-gray-50 rounded px-2 py-2"
                    >
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.name)}
                        onChange={() => toggleBrand(brand.name)}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                      <img src={brand.logo} alt={brand.name} className="w-5 h-5 object-contain" />
                      <span className="flex-1">{brand.name}</span>
                      <span className="text-gray-400 text-xs">({brand.count})</span>
                    </label>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Price Filter - FIXED */}
        <div>
          <button
            className="flex items-center justify-between w-full mb-3 text-left"
            onClick={() => toggleFilterSection("price")}
          >
            <h3 className="font-medium text-gray-900">Price</h3>
            <ChevronDown className="w-4 h-4" />
          </button>

          {filterSections.price && (
            <div className="space-y-4">
              {/* Visual Track */}
              <div className="relative h-2 bg-gray-200 rounded-full">
                <div
                  className="absolute h-2 bg-cyan-500 rounded-full"
                  style={{
                    left: `${minPercent}%`,
                    right: `${100 - maxPercent}%`,
                  }}
                />
              </div>
              
              {/* Dual Range Sliders */}
              <div className="relative -mt-2">
                {/* Min Slider */}
                <input
                  type="range"
                  min={MIN_POSSIBLE}
                  max={MAX_POSSIBLE}
                  value={priceRange.min}
                  onChange={(e) => handleMinChange(parseInt(e.target.value))}
                  className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb"
                  style={{ zIndex: priceRange.min > (MAX_POSSIBLE - MIN_POSSIBLE) / 2 ? 25 : 20 }}
                />
                
                {/* Max Slider */}
                <input
                  type="range"
                  min={MIN_POSSIBLE}
                  max={MAX_POSSIBLE}
                  value={priceRange.max}
                  onChange={(e) => handleMaxChange(parseInt(e.target.value))}
                  className="absolute w-full h-2 bg-transparent appearance-none cursor-pointer slider-thumb"
                  style={{ zIndex: priceRange.max <= (MAX_POSSIBLE - MIN_POSSIBLE) / 2 ? 25 : 20 }}
                />
              </div>

              {/* Price Display */}
              <div className="flex items-center justify-between text-sm text-gray-600 mt-4">
                <span>${priceRange.min}</span>
                <span>-</span>
                <span>${priceRange.max}</span>
              </div>

              {/* Number Inputs */}
              <div className="flex items-center gap-2 mt-3">
                <input
                  type="number"
                  min={MIN_POSSIBLE}
                  max={priceRange.max - 1}
                  value={priceRange.min}
                  onChange={(e) => handleMinChange(parseInt(e.target.value) || MIN_POSSIBLE)}
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm text-center"
                  placeholder="Min"
                />
                <span className="text-gray-400 text-sm">to</span>
                <input
                  type="number"
                  min={priceRange.min + 1}
                  max={MAX_POSSIBLE}
                  value={priceRange.max}
                  onChange={(e) => handleMaxChange(parseInt(e.target.value) || MAX_POSSIBLE)}
                  className="w-20 px-2 py-1 border border-gray-300 rounded text-sm text-center"
                  placeholder="Max"
                />
              </div>
            </div>
          )}
        </div>

        {/* Size Filter */}
        <div>
          <button
            className="flex items-center justify-between w-full mb-3 text-left"
            onClick={() => toggleFilterSection("size")}
          >
            <h3 className="font-medium text-gray-900">Size</h3>
            <ChevronDown className="w-4 h-4" />
          </button>

          {filterSections.size && (
            <div className="grid grid-cols-3 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => toggleSize(size)}
                  className={`px-3 py-2 border rounded text-sm text-center ${
                    selectedSizes.includes(size)
                      ? "bg-blue-600 text-white border-blue-600"
                      : "border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Color Filter */}
        <div>
          <button
            className="flex items-center justify-between w-full mb-3 text-left"
            onClick={() => toggleFilterSection("color")}
          >
            <h3 className="font-medium text-gray-900">Color</h3>
            <ChevronDown className="w-4 h-4" />
          </button>

          {filterSections.color && (
            <div className="grid grid-cols-5 gap-2">
              {colors.map((c) => (
                <button
                  key={c.name}
                  onClick={() => toggleColor(c.name)}
                  className={`w-8 h-8 rounded-full border-2 ${
                    selectedColors.includes(c.name)
                      ? "ring-2 ring-blue-600 ring-offset-1"
                      : "border-gray-300"
                  } ${c.class}`}
                  title={c.name}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FilterSidebar;