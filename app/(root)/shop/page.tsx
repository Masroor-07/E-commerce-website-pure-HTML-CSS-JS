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

    switch (sortBy) {
      case 'price-low':
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
      default:
        break;
    }

    return filtered;
  }, [selectedCategory, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      {/* Promotional Banner */}
      <div className="bg-gradient-to-r from-green-100 to-teal-100 py-4 text-center">
        <p className="text-green-800 font-semibold">
          #stayhome Collection - Get up to 70% OFF - Save 17% with coupon &quot;STAY&quot;
        </p>
      </div>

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
              All Products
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
            <div className="bg-muted rounded-lg p-4">
              <h3 className="font-bold text-foreground mb-4">Categories</h3>
              <div className="space-y-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`block w-full text-left px-4 py-2 rounded transition-colors ${
                      selectedCategory === category
                        ? 'bg-primary text-primary-foreground font-semibold'
                        : 'text-foreground hover:bg-border'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Mobile Filter Button */}
          <div className="lg:hidden mb-4 w-full">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-primary w-full flex items-center justify-center gap-2"
            >
              <Filter className="h-4 w-4" />
              Filters
            </button>

            {showFilters && (
              <div className="mt-4 bg-muted rounded-lg p-4">
                <h3 className="font-bold text-foreground mb-4">Categories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => {
                        setSelectedCategory(category);
                        setShowFilters(false);
                      }}
                      className={`block w-full text-left px-4 py-2 rounded transition-colors ${
                        selectedCategory === category
                          ? 'bg-primary text-primary-foreground font-semibold'
                          : 'text-foreground hover:bg-border'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <ProductGrid products={filteredProducts} />
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No products found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
