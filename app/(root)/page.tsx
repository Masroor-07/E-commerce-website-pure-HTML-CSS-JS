import { HeroSection } from '@/components/hero-section';
import { FeaturesSection } from '@/components/features-section';
import { ProductGrid } from '@/components/product-grid';
import { TestimonialsSection } from '@/components/testimonials-section';
import { mockProducts } from '@/lib/mock-data';

export default function Home() {
  const featuredProducts = mockProducts.slice(0, 8);

  return (
    <>
      <HeroSection />
      <FeaturesSection />

      {/* Featured Products */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="text-secondary font-semibold mb-2">Premium Collection</p>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Featured Products
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Discover our handpicked selection of best-selling products with exclusive deals.
            </p>
          </div>
          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      <TestimonialsSection />

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary/20 to-accent/20 border-t border-border">
        <div className="container-custom">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              Ready to Shop?
            </h2>
            <p className="text-muted-foreground mb-8">
              Browse our complete collection of products and find exactly what you&apos;re looking for.
            </p>
            <a href="/shop" className="btn-primary inline-flex">
              Explore All Products
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
