'use client';
import Image from 'next/image';
import { useCart } from './cart/CartContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <div className="border rounded-2xl overflow-hidden flex flex-col">
      <div className="relative aspect-[4/5]">
        <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width:768px) 50vw, 25vw"/>
      </div>
      <div className="p-3 flex flex-col gap-2">
        <div className="font-medium line-clamp-1">{product.name}</div>
        <div className="text-sm text-gray-500">{product.category}</div>
        <div className="mt-auto flex items-center justify-between">
          <div className="font-semibold">${product.price.toFixed(2)}</div>
          <button
            onClick={() => addToCart(product)}
            className="text-sm bg-primary text-white px-3 py-1.5 rounded-xl"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
