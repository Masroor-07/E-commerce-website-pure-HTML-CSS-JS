import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative w-full bg-gradient-to-r from-orange-50 to-pink-50 py-12 sm:py-16 lg:py-20 overflow-hidden">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left side - Text */}
          <div className="flex flex-col justify-center">
            <p className="text-sm font-bold text-primary mb-2 tracking-widest">
              SUMMER COLLECTION
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
              Super value deals
            </h1>
            <p className="text-foreground/70 mb-6 text-lg">
              Save more with coupons &amp; up to 70% off!
            </p>
            <div>
              <Link href="/shop" className="btn-primary inline-flex">
                Shop Now
              </Link>
            </div>
          </div>

          {/* Right side - Image placeholder */}
          <div className="flex justify-center">
            <div className="relative w-full h-96 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg flex items-center justify-center overflow-hidden">
              <div className="text-center text-muted-foreground">
                <div className="text-6xl mb-2">👔</div>
                <p className="font-semibold">Premium Fashion Collection</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
