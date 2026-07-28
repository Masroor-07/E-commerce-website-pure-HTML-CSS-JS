import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const interSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'ECommerceHub - Shop Smart, Live Better',
  description:
    'Discover premium products at unbeatable prices. Your one-stop online shopping destination for quality items and exclusive deals.',
  keywords: ['ecommerce', 'shopping', 'products', 'online store'],
  authors: [{ name: 'ECommerceHub' }],
  creator: 'ECommerceHub',
  icons: {
    icon: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ecommercehub.com',
    siteName: 'ECommerceHub',
    title: 'ECommerceHub - Shop Smart, Live Better',
    description: 'Your premium online shopping destination',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: '#0d5cb8',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${interSans.variable} ${jetbrainsMono.variable} bg-background`}
      suppressHydrationWarning
    >
      <head />
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
