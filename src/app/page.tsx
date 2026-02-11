'use client';

import Image from 'next/image';
import Link from 'next/link';

// TypeScript interfaces for type safety
interface Post {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
  href: string;
}

interface Category {
  name: string;
  count: number;
  icon: string;
}

// Data arrays for the blog posts and categories
const featuredPosts: Post[] = [
  {
    id: 1,
    title: 'Paris Food Scene: A Culinary Journey',
    excerpt: 'Discover the finest dining experiences and hidden gems in the City of Light.',
    category: 'Destinations',
    date: 'Feb 9, 2026',
    image: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80',
    href: '/post/paris-food-scene'
  },
  {
    id: 2,
    title: 'Authentic Italian Cuisine: From Rome to Tuscany',
    excerpt: 'Experience the flavors of Italy through traditional recipes and local traditions.',
    category: 'Food',
    date: 'Feb 8, 2026',
    image: 'https://images.unsplash.com/photo-1546241072-48010ad2862c?w=800&q=80',
    href: '/post/italian-cuisine'
  },
  {
    id: 3,
    title: 'Swiss Mountain Retreats: Charm & Tradition',
    excerpt: 'Explore picturesque villages and discover the authentic Swiss dining culture.',
    category: 'Travel',
    date: 'Feb 7, 2026',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&q=80',
    href: '/post/swiss-retreats'
  }
];

const categories: Category[] = [
  { name: 'Destinations', count: 12, icon: '✈️' },
  { name: 'Food', count: 24, icon: '🍴' },
  { name: 'Travel', count: 18, icon: '🏔️' },
  { name: 'Reviews', count: 9, icon: '⭐' },
  { name: 'Tips', count: 15, icon: '💡' },
  { name: 'Culture', count: 11, icon: '🏛️' }
];

const posts: Post[] = [
  {
    id: 4,
    title: 'Tokyo Street Food Guide',
    excerpt: 'Navigate the vibrant food markets and discover the best street food spots in Tokyo.',
    category: 'Food',
    date: 'Feb 6, 2026',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80',
    href: '/post/tokyo-street-food'
  },
  {
    id: 5,
    title: 'Hidden Beaches of Thailand',
    excerpt: 'Escape the crowds and discover pristine beaches that only locals know about.',
    category: 'Travel',
    date: 'Feb 5, 2026',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
    href: '/post/thai-beaches'
  },
  {
    id: 6,
    title: 'Michelin-Starred Experiences',
    excerpt: 'A comprehensive guide to the world’s most prestigious restaurants and culinary experiences.',
    category: 'Reviews',
    date: 'Feb 4, 2026',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
    href: '/post/michelin-stars'
  },
  {
    id: 7,
    title: 'Cooking Italian Like a Local',
    excerpt: 'Learn authentic recipes and techniques passed down through generations of Italian families.',
    category: 'Food',
    date: 'Feb 3, 2026',
    image: 'https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=800&q=80',
    href: '/post/italian-cooking'
  },
  {
    id: 8,
    title: 'The Best of Vietnam’s Street Food',
    excerpt: 'From pho to banh mi: your complete guide to Vietnamese street food culture.',
    category: 'Food',
    date: 'Feb 2, 2026',
    image: 'https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=800&q=80',
    href: '/post/vietnam-street-food'
  },
  {
    id: 9,
    title: 'Alpine Adventures: Swiss Alps',
    excerpt: 'Hiking, dining, and exploring the majestic mountains of Switzerland.',
    category: 'Travel',
    date: 'Feb 1, 2026',
    image: 'https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?w=800&q=80',
    href: '/post/swiss-retreats'
  }
];

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-zinc-950/90 backdrop-blur-md shadow-sm py-3 border-b border-zinc-800">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight text-white">
            <span className="text-2xl">🍽️</span>
            <span>xxxpats</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            {['Destinations', 'Food', 'Travel', 'Reviews', 'Tips'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
          <button className="p-2 rounded-full bg-zinc-800 text-white hover:bg-zinc-700 transition-colors">
            🌙
          </button>
        </div>
      </nav>

      {/* Hero Section with Background Image */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-zinc-950/70"></div>
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-500/20 text-amber-400 text-sm font-medium">
            <span>✨</span>
            <span>Discover Extraordinary Dining & Destinations</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight text-white">
            Culinary Journeys<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
              Travel Adventures
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto mb-10">
            Explore the world’s finest restaurants, hidden culinary gems, and breathtaking destinations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#featured" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-amber-500 text-white font-medium hover:bg-amber-600 transition-all hover:scale-105">
              Explore Now<span>→</span>
            </a>
            <a href="#categories" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-zinc-600 text-white font-medium hover:bg-zinc-800/50 transition-all hover:scale-105">
              Browse Topics
            </a>
          </div>
        </div>
      </section>

      {/* Featured Section */}
      <section id="featured" className="py-24 bg-zinc-50 dark:bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="mb-4 inline-block px-4 py-1 rounded-full bg-zinc-200 dark:bg-zinc-800 text-sm text-zinc-600 dark:text-zinc-400 font-medium">
              Featured Adventures
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
              Curated Experiences
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Handpicked destinations and dining experiences that define culinary excellence
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPosts.map((post) => (
              <article
                key={post.id}
                className="group bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[4/3]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-medium">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">{post.date}</p>
                  <h3 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 line-clamp-2">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section id="categories" className="py-24 bg-zinc-100 dark:bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="mb-4 inline-block px-4 py-1 rounded-full bg-zinc-200 dark:bg-zinc-800 text-sm text-zinc-600 dark:text-zinc-400 font-medium">
              Explore Topics
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
              Browse Categories
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Find inspiration across diverse culinary and travel categories
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <a
                key={category.name}
                href={`#${category.name.toLowerCase()}`}
                className="group bg-white dark:bg-zinc-900 rounded-xl p-6 text-center border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer"
              >
                <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {category.icon}
                </div>
                <h3 className="font-semibold mb-2 text-zinc-900 dark:text-white">
                  {category.name}
                </h3>
                <p className="text-sm text-zinc-500 dark:text-zinc-400">{category.count} posts</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Posts Section */}
      <section id="posts" className="py-24 bg-zinc-50 dark:bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="mb-4 inline-block px-4 py-1 rounded-full bg-zinc-200 dark:bg-zinc-800 text-sm text-zinc-600 dark:text-zinc-400 font-medium">
              Latest Stories
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
              Latest Articles
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
              Fresh insights from destinations around the world
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <article
                key={post.id}
                className="group bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
              >
                <div className="relative overflow-hidden aspect-[16/10]">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-white/90 dark:bg-zinc-950/90 text-zinc-900 dark:text-white text-xs font-medium backdrop-blur-sm">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-3">{post.date}</p>
                  <h3 className="text-xl font-semibold mb-3 text-zinc-900 dark:text-white">
                    {post.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 line-clamp-2">{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 bg-zinc-950 text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6 text-5xl">📬</div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Join Our Newsletter
            </h2>
            <p className="text-zinc-400 mb-10 max-w-xl mx-auto">
              Get the latest restaurant reviews, travel guides, and culinary tips delivered to your inbox.
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full bg-zinc-800 border border-zinc-700 text-white placeholder-zinc-500 focus:outline-none focus:border-amber-500 transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-4 rounded-full bg-amber-500 text-white font-medium hover:bg-amber-600 transition-all hover:scale-105"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-zinc-950 border-t border-zinc-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <Link href="/" className="flex items-center gap-2 text-xl font-bold">
              <span className="text-2xl">🍽️</span>
              <span className="text-white">xxxpats</span>
            </Link>
            <div className="flex items-center gap-6">
              {['Instagram', 'Twitter', 'Facebook', 'Pinterest'].map((social) => (
                <a
                  key={social}
                  href={`#${social.toLowerCase()}`}
                  className="text-zinc-500 hover:text-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-zinc-900 text-center text-sm text-zinc-500">
            © 2026 xxxpats. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}
