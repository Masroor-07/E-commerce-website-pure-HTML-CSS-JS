import { Truck, RefreshCw, Headphones, Lock } from 'lucide-react';

const features = [
  {
    id: 1,
    title: 'Free Shipping',
    description: 'On orders over $50 worldwide',
    icon: Truck,
  },
  {
    id: 2,
    title: '30-Day Returns',
    description: 'Hassle-free return policy',
    icon: RefreshCw,
  },
  {
    id: 3,
    title: '24/7 Support',
    description: 'Dedicated customer service team',
    icon: Headphones,
  },
  {
    id: 4,
    title: 'Secure Payment',
    description: 'SSL encrypted transactions',
    icon: Lock,
  },
];

export function FeaturesSection() {
  return (
    <section className="section-padding bg-card border-b border-border">
      <div className="container-custom">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div key={feature.id} className="flex flex-col items-center text-center p-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <IconComponent className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
