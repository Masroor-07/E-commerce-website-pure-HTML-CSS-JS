import { HeroSection } from '@/components/hero-section';
import { FeaturesSection } from '@/components/features-section';
import { ProductGrid } from '@/components/product-grid';
import { TestimonialsSection } from '@/components/testimonials-section';
import { mockProducts } from '@/lib/mock-data';

export default function Home() {
  const featuredProducts = mockProducts.slice(0, 6);

  return (
    <>
      <HeroSection />

      {/* Promotional Banners */}
      <section className="bg-background py-8 border-b border-border">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Repair Services */}
            <div className="bg-red-100 rounded-lg p-6 text-center">
              <h3 className="text-sm font-bold text-red-900 mb-1">REPAIR SERVICES</h3>
              <p className="text-xs text-red-700">Up to 70% off</p>
            </div>

            {/* 70% Off */}
            <div className="bg-pink-100 rounded-lg p-6 text-center">
              <h3 className="text-sm font-bold text-pink-900 mb-1">70% OFF</h3>
              <p className="text-xs text-pink-700">All t &amp; shirts online only</p>
            </div>

            {/* Buy 1 Get 1 */}
            <div className="bg-yellow-100 rounded-lg p-6 text-center">
              <h3 className="text-sm font-bold text-yellow-900 mb-1">BUY 1 GET 1</h3>
              <p className="text-xs text-yellow-700">Free for selected items</p>
            </div>

            {/* Seasonal Sale */}
            <div className="bg-blue-100 rounded-lg p-6 text-center">
              <h3 className="text-sm font-bold text-blue-900 mb-1">SEASONAL SALE</h3>
              <p className="text-xs text-blue-700">Winter collection</p>
            </div>
          </div>
        </div>
      </section>

      <FeaturesSection />

      {/* Featured Products */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Featured Products
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Check out our latest and greatest collection
            </p>
          </div>
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      <TestimonialsSection />

      {/* Newsletter Section */}
      <section className="section-padding bg-primary/5 border-t border-border">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-foreground mb-2 text-center">
              Subscribe to Our Newsletter
            </h2>
            <p className="text-muted-foreground text-center mb-6">
              Get the latest news and exclusive offers delivered to your inbox
            </p>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Your email address"
                className="input-field flex-1"
              />
              <button type="submit" className="btn-primary">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
