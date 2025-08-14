'use client';
import products from '../../utils/products';
import ProductCard from '../../components/ProductCard';
import { CartProvider } from '../../components/cart/CartContext';
import { useState } from 'react';

export default function ProductsPage() {
  const [query, setQuery] = useState('');
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <CartProvider>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold">All Products</h1>
        <input
          className="border rounded-xl px-4 py-2 w-64"
          placeholder="Search dresses, shoes..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </CartProvider>
  );
}
