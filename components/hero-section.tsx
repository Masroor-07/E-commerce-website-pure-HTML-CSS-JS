import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="relative w-full bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 py-16 sm:py-24 lg:py-32 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -ml-32 -mb-32" />

      <div className="container-custom relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
          <p className="text-sm sm:text-base font-semibold text-secondary mb-4">
            Welcome to the Future of Shopping
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Discover Premium Products
            </span>{' '}
            at Unbeatable Prices
          </h1>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
            Shop smart with our curated collection of high-quality products. From tech gadgets to home essentials, find everything you need in one place.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/shop" className="btn-primary flex items-center justify-center space-x-2">
              <span>Start Shopping</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="#featured" className="btn-outline flex items-center justify-center space-x-2">
              <span>View Deals</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
