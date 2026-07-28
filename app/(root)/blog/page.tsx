'use client';

import { Calendar, User } from 'lucide-react';
import Link from 'next/link';

export default function BlogPage() {
  const blogs = [
    {
      id: 1,
      title: 'Trendy Fashion Tips for Summer',
      author: 'Fashion Expert',
      date: 'July 15, 2024',
      excerpt: 'Discover the hottest fashion trends and tips for staying stylish this summer season.',
      category: 'Fashion',
      image: '👗',
    },
    {
      id: 2,
      title: 'How to Care for Your Clothing',
      author: 'Style Guru',
      date: 'July 10, 2024',
      excerpt: 'Learn the best practices for maintaining and caring for your favorite clothes.',
      category: 'Care Tips',
      image: '🧥',
    },
    {
      id: 3,
      title: 'Sustainable Fashion Movement',
      author: 'Green Living',
      date: 'July 5, 2024',
      excerpt: 'Join the sustainable fashion movement and make eco-friendly clothing choices.',
      category: 'Sustainability',
      image: '🌱',
    },
    {
      id: 4,
      title: 'Casual Wear for Every Occasion',
      author: 'Fashion Stylist',
      date: 'June 28, 2024',
      excerpt: 'Explore versatile casual wear options that work for any occasion.',
      category: 'Style Guide',
      image: '👕',
    },
  ];

  return (
    <>
      {/* Page Header */}
      <section className="bg-gradient-to-r from-blue-50 to-purple-50 py-12">
        <div className="container-custom">
          <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Fashion Blog
          </h1>
          <p className="text-lg text-muted-foreground">
            Stay updated with the latest fashion trends, tips, and insights
          </p>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogs.map((blog) => (
              <article
                key={blog.id}
                className="card-base overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="w-full h-48 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-5xl">
                  {blog.image}
                </div>

                <div className="p-6">
                  <div className="mb-3">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-sm font-semibold rounded">
                      {blog.category}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-foreground mb-3 line-clamp-2">
                    {blog.title}
                  </h3>

                  <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                    {blog.excerpt}
                  </p>

                  <div className="flex items-center justify-between text-sm text-muted-foreground border-t pt-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{blog.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{blog.author}</span>
                    </div>
                  </div>

                  <Link
                    href="#"
                    className="text-primary font-semibold mt-4 block hover:text-primary/80"
                  >
                    Read More →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
