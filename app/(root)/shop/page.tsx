'use client';

import { useState, useMemo } from 'react';
import { ProductGrid } from '@/components/product-grid';
import { mockProducts, categories } from '@/lib/mock-data';
import { Filter } from 'lucide-react';

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Products');
  const [sortBy, setSortBy] = useState('newest');
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let filtered = mockProducts;

    if (selectedCategory !== 'All Products') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        // Keep original order (newest first)
        break;
    }

    return filtered;
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="container-custom pt-6 pb-4">
        <nav className="text-sm text-muted-foreground">
          <a href="/" className="hover:text-primary transition-colors">
            Home
          </a>
          <span className="mx-2">/</span>
          <span className="text-foreground">Shop</span>
        </nav>
      </div>

      {/* Shop Header */}
      <div className="container-custom pb-8 border-b border-border">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Our Products
            </h1>
            <p className="text-muted-foreground">
              Showing {filteredProducts.length} products
            </p>
          </div>

          {/* Sort Dropdown */}
          <div className="w-full sm:w-auto">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field"
            >
              <option value="newest">Sort: Newest</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="hidden lg:block w-48">
            <div className="card-base p-6">
              <h3 className="font-bold text-foreground mb-4">Categories</h3>
              <div className="space-y-3">
                {categories.map((category) => (
                  <label key={category} className="flex items-center space-x-3">
                    <input
                      type="radio"
                      name="category"
                      value={category}
                      checked={selectedCategory === category}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="cursor-pointer"
                    />
                    <span className="text-sm text-foreground hover:text-primary transition-colors cursor-pointer">
                      {category}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </aside>

          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="lg:hidden flex items-center space-x-2 mb-6 btn-outline"
          >
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </button>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filters */}
            {showFilters && (
              <div className="lg:hidden card-base p-6 mb-6">
                <h3 className="font-bold text-foreground mb-4">Categories</h3>
                <div className="space-y-3">
                  {categories.map((category) => (
                    <label key={category} className="flex items-center space-x-3">
                      <input
                        type="radio"
                        name="category"
                        value={category}
                        checked={selectedCategory === category}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="cursor-pointer"
                      />
                      <span className="text-sm text-foreground hover:text-primary transition-colors cursor-pointer">
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            )}

            <ProductGrid products={filteredProducts} />
          </div>
        </div>
      </div>
    </div>
  );
}
