import { Award, Users, Zap } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="section-padding bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="container-custom text-center max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-6">
            About ECommerceHub
          </h1>
          <p className="text-lg text-muted-foreground">
            We&apos;re on a mission to make shopping better by offering premium
            products, exceptional service, and unbeatable prices.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-4">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                ECommerceHub was founded with a simple vision: to create an online
                shopping experience that&apos;s reliable, affordable, and enjoyable.
              </p>
              <p className="text-muted-foreground mb-4 leading-relaxed">
                What started as a small project has grown into a thriving marketplace
                serving thousands of satisfied customers worldwide.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Today, we continue to innovate and expand our product offerings while
                maintaining our commitment to quality and customer satisfaction.
              </p>
            </div>
            <div className="bg-gradient-to-br from-primary/20 to-accent/20 h-96 rounded-lg flex items-center justify-center">
              <span className="text-6xl">🚀</span>
            </div>
          </div>

          {/* Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-base p-8 text-center">
              <Award className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Quality First</h3>
              <p className="text-muted-foreground">
                We partner with trusted brands to ensure every product meets our high
                quality standards.
              </p>
            </div>

            <div className="card-base p-8 text-center">
              <Users className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">
                Customer Focused
              </h3>
              <p className="text-muted-foreground">
                Your satisfaction is our priority. Our 24/7 support team is always
                ready to help.
              </p>
            </div>

            <div className="card-base p-8 text-center">
              <Zap className="h-12 w-12 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold text-foreground mb-2">Innovation</h3>
              <p className="text-muted-foreground">
                We continuously improve our platform to provide the best shopping
                experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-card border-t border-b border-border">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50K+</div>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">10K+</div>
              <p className="text-muted-foreground">Products Available</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <p className="text-muted-foreground">Brand Partners</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <p className="text-muted-foreground">Customer Support</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Ready to Shop?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start exploring our collection of premium products today.
          </p>
          <a href="/shop" className="btn-primary">
            Shop Now
          </a>
        </div>
      </section>
    </div>
  );
}
