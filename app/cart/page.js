'use client';
import { useCart } from '../../components/cart/CartContext';
import Link from 'next/link';
import getStripe from '../../utils/getStripe';

export default function CartPage() {
  const { items, removeFromCart, total } = useCart();

  const handleCheckout = async () => {
    if (items.length === 0) return;
    const stripe = await getStripe();
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items }),
    });
    if (!res.ok) {
      alert('Checkout failed. Configure Stripe keys in env vars.');
      return;
    }
    const data = await res.json();
    const { error } = await stripe.redirectToCheckout({ sessionId: data.id });
    if (error) alert(error.message);
  };

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-6">Your Cart</h1>
      {items.length === 0 ? (
        <div className="text-gray-600">
          Your cart is empty. <Link href="/products" className="underline">Continue shopping</Link>
        </div>
      ) : (
        <div className="grid gap-4">
          {items.map(item => (
            <div key={item.id} className="flex items-center justify-between border rounded-xl p-4">
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-lg"/>
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-gray-500">Qty: {item.qty}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="font-semibold">${(item.price * item.qty).toFixed(2)}</div>
                <button onClick={() => removeFromCart(item.id)} className="text-sm underline">Remove</button>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between border-t pt-4">
            <div className="text-lg font-semibold">Total</div>
            <div className="text-lg font-semibold">${total.toFixed(2)}</div>
          </div>
          <div className="flex justify-end">
            <button onClick={handleCheckout} className="bg-primary text-white px-5 py-3 rounded-xl">
              Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
