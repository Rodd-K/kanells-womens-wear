'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import products from '../utils/products';
import ProductCard from '../components/ProductCard';
import { CartProvider } from '../components/cart/CartContext';

export default function Home() {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    setFeatured(products.slice(0, 6));
  }, []);

  return (
    <CartProvider>
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary to-pink-500 text-white">
        <div className="container py-16 relative z-10">
          <h1 className="text-3xl sm:text-5xl font-bold leading-tight">
            Fresh drops for your closet
          </h1>
          <p className="mt-3 text-lg sm:text-xl max-w-2xl">
            Dresses, heels, sneakers & essentials — curated for you.
          </p>
          <div className="mt-6 flex gap-4">
            <Link href="/products" className="bg-white text-pink-600 font-semibold px-5 py-3 rounded-xl shadow hover:opacity-90">
              Shop All
            </Link>
            <a href="#featured" className="border border-white px-5 py-3 rounded-xl font-medium hover:bg-white/10">Featured</a>
          </div>
        </div>
        <Image
          src="https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1600&auto=format&fit=crop"
          alt="Fashion hero"
          fill
          className="object-cover opacity-30"
          priority
        />
      </section>

      <section id="featured" className="mt-12">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-semibold">Featured</h2>
          <Link href="/products" className="text-sm underline">View all</Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featured.map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </CartProvider>
  );
}
