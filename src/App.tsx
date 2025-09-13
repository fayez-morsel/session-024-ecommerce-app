// src/App.tsx
import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import FilterSidebar from './components/FilterSidebar';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import { products, brands, sizes, colors } from './data/products';
import type { Product, CartItem, FilterSections } from './types';
import './App.css';

const App: React.FC = () => {
  const [productList, setProductList] = useState<Product[]>(products);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 200 });
  const [searchText, setSearchText] = useState("");
  const [sortBy, setSortBy] = useState("recently-added");
  const [showCart, setShowCart] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [filterSections, setFilterSections] = useState<FilterSections>({
    brand: true,
    price: true,
    size: true,
    color: true,
  });

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const toggleColor = (color: string) => {
    setSelectedColors(prev =>
      prev.includes(color) ? prev.filter(c => c !== color) : [...prev, color]
    );
  };

  const toggleFilterSection = (section: keyof FilterSections) => {
    setFilterSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const toggleFavorite = (id: number) => {
    setProductList(prev =>
      prev.map(product =>
        product.id === id ? { ...product, isFavorite: !product.isFavorite } : product
      )
    );
  };

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.product.id === product.id);
      if (existingItem) {
        return prev.map(item =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (productId: number) => {
    setCartItems(prev => {
      const existingItem = prev.find(item => item.product.id === productId);
      if (existingItem && existingItem.quantity > 1) {
        return prev.map(item =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      } else {
        return prev.filter(item => item.product.id !== productId);
      }
    });
  };

  const clearAllFilters = () => {
    setSelectedBrands([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange({ min: 0, max: 200 });
    setSearchText("");
  };

  const filteredProducts = useMemo(() => {
    let filtered = productList;

    // Filter by brands
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(product => selectedBrands.includes(product.brand));
    }

    // Filter by sizes
    if (selectedSizes.length > 0) {
      filtered = filtered.filter(product => selectedSizes.includes(product.size));
    }

    // Filter by colors
    if (selectedColors.length > 0) {
      filtered = filtered.filter(product => selectedColors.includes(product.color));
    }

    // Filter by price range
    filtered = filtered.filter(product => 
      product.price >= priceRange.min && product.price <= priceRange.max
    );

    // Filter by search text
    if (searchText) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchText.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchText.toLowerCase())
      );
    }

    // Sort products
    switch (sortBy) {
      case "recently-added":
        filtered.sort((a, b) => b.dateAdded.getTime() - a.dateAdded.getTime());
        break;
      case "price-asc":
        filtered.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        filtered.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        filtered.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }

    return filtered;
  }, [productList, selectedBrands, selectedSizes, selectedColors, priceRange, searchText, sortBy]);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header
        onCartToggle={() => setShowCart(true)}
        onFilterToggle={() => setShowMobileFilters(true)}
        cartCount={cartCount}
        resultsCount={filteredProducts.length}
      />

      <div className="flex">
        {/* Desktop Sidebar */}
        <div className="hidden md:block w-80 flex-shrink-0">
          <FilterSidebar
            brands={brands}
            sizes={sizes}
            colors={colors}
            selectedBrands={selectedBrands}
            selectedSizes={selectedSizes}
            selectedColors={selectedColors}
            priceRange={priceRange}
            searchText={searchText}
            filterSections={filterSections}
            toggleBrand={toggleBrand}
            toggleSize={toggleSize}
            toggleColor={toggleColor}
            toggleFilterSection={toggleFilterSection}
            setPriceRange={setPriceRange}
            setSearchText={setSearchText}
            clearAllFilters={clearAllFilters}
          />
        </div>

        {/* Mobile Filter Overlay */}
        {showMobileFilters && (
          <div className="fixed inset-0 z-40 md:hidden">
            <div className="absolute inset-0  bg-opacity-50" onClick={() => setShowMobileFilters(false)} />
            <div className="relative max-w-xs w-full bg-white h-full">
              <FilterSidebar
                brands={brands}
                sizes={sizes}
                colors={colors}
                selectedBrands={selectedBrands}
                selectedSizes={selectedSizes}
                selectedColors={selectedColors}
                priceRange={priceRange}
                searchText={searchText}
                filterSections={filterSections}
                toggleBrand={toggleBrand}
                toggleSize={toggleSize}
                toggleColor={toggleColor}
                toggleFilterSection={toggleFilterSection}
                setPriceRange={setPriceRange}
                setSearchText={setSearchText}
                clearAllFilters={clearAllFilters}
                isMobile={true}
                closeMobile={() => setShowMobileFilters(false)}
              />
            </div>
          </div>
        )}

        {/* Main Content */}
        <div className="flex-1 p-3 md:p-6">
          {/* Desktop Sort */}
          <div className="hidden md:flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-gray-300 rounded px-3 py-1 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="recently-added">Sort by: Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="name-desc">Name: Z to A</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500">No products found matching your criteria.</p>
              <button
                onClick={clearAllFilters}
                className="mt-4 text-blue-600 hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  toggleFavorite={toggleFavorite}
                  addToCart={addToCart}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Cart Sidebar */}
      <CartSidebar
        open={showCart}
        items={cartItems}
        toggleFavorite={toggleFavorite}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        onClose={() => setShowCart(false)}
      />
    </div>
  );
};

export default App;