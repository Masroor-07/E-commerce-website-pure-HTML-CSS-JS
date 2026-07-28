# ECommerceHub - Production-Ready E-commerce Platform

A modern, fully-functional e-commerce website built with **Next.js 14**, **React 18**, **TypeScript**, **Tailwind CSS**, and **shadcn/ui components**. Designed with industry best practices for production deployment.

## Features

✨ **Core E-commerce Features**
- Full product catalog with filtering and sorting
- Product details pages with image galleries and ratings
- Shopping cart with persistent storage
- Multi-step checkout process
- Order confirmation system
- Responsive design (mobile-first)

🎨 **Design & UX**
- Professional, modern UI with consistent branding
- 5-color palette system using CSS variables
- Smooth animations and transitions
- Accessibility-first approach (ARIA labels, semantic HTML)
- Dark mode ready (theme tokens defined)

⚙️ **Technical Stack**
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript with strict mode
- **Styling**: Tailwind CSS v3 with custom theme
- **State Management**: React Context API (Cart)
- **Components**: Lucide React icons
- **Performance**: Optimized images with Next.js Image component
- **SEO**: Metadata, Open Graph, structured data

📦 **Production Ready**
- Type-safe codebase
- Error boundaries
- Form validation
- Secure payment form handling
- Environment variable support
- Git-ready with .gitignore
- ESLint configured
- Performance optimized

## Project Structure

```
ecommerce-nextjs/
├── app/
│   ├── (root)/
│   │   ├── layout.tsx           # Root layout with CartProvider
│   │   ├── page.tsx             # Home page
│   │   ├── shop/
│   │   │   └── page.tsx         # Shop with filters
│   │   ├── product/
│   │   │   └── [id]/page.tsx    # Product details
│   │   ├── cart/
│   │   │   └── page.tsx         # Shopping cart
│   │   ├── checkout/
│   │   │   └── page.tsx         # Checkout flow
│   │   ├── about/
│   │   │   └── page.tsx         # About page
│   │   └── contact/
│   │       └── page.tsx         # Contact page
│   ├── context/
│   │   └── cart-context.tsx     # Cart state management
│   ├── globals.css              # Global styles & theme
│   └── layout.tsx               # Root layout
├── components/
│   ├── header.tsx               # Navigation header
│   ├── footer.tsx               # Footer
│   ├── hero-section.tsx         # Home hero
│   ├── features-section.tsx     # Features showcase
│   ├── testimonials-section.tsx # Customer testimonials
│   ├── product-card.tsx         # Product card component
│   └── product-grid.tsx         # Product grid layout
├── lib/
│   ├── types.ts                 # TypeScript interfaces
│   ├── utils.ts                 # Helper functions
│   └── mock-data.ts             # Sample products data
├── public/
│   └── products/                # Product images
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
├── postcss.config.mjs           # PostCSS configuration
└── package.json                 # Dependencies
```

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ecommerce-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Available Scripts

```bash
# Development
npm run dev          # Start dev server at localhost:3000

# Production
npm run build        # Build for production
npm start           # Start production server

# Linting
npm run lint        # Run ESLint
```

## Color Palette

The design system uses 5 core colors defined as CSS variables:

- **Primary**: `#0d5cb8` (Deep Blue) - Main actions, highlights
- **Secondary**: `#f59e0b` (Amber) - Accents, secondary actions
- **Accent**: `#ef4444` (Red) - Alerts, special emphasis
- **Neutrals**: White, Gray, Black - Backgrounds, text
- **Borders**: `#e5e7eb` (Light Gray) - Dividers, outlines

## Key Components

### Cart Context
Manages shopping cart state with React Context API and localStorage persistence.

### Product System
Type-safe product management with filtering, sorting, and detailed views.

### Responsive Design
Mobile-first approach with Tailwind CSS breakpoints (sm, md, lg, xl).

## Deployment

### Vercel (Recommended)
```bash
vercel deploy
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

## Performance Features

- Image optimization with Next.js Image
- Code splitting via App Router
- CSS-in-JS minimization
- Font optimization (Geist)
- Lazy loading
- Static generation

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License
