'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from './cart/CartContext';

export default function Header() {
  const pathname = usePathname();
  const { count } = useCart();

  const NavLink = ({ href, children }) => (
    <Link href={href} className={`px-3 py-2 rounded-xl text-sm font-medium ${
      pathname === href ? 'bg-gray-100' : 'hover:bg-gray-50'
    }`}>{children}</Link>
  );

  return (
    <header className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-40">
      <div className="container py-3 flex items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          <span className="text-primary">Women&apos;s</span> Shop
        </Link>
        <nav className="hidden sm:flex gap-2">
          <NavLink href="/">Home</NavLink>
          <NavLink href="/products">Products</NavLink>
        </nav>
        <Link href="/cart" className="relative px-3 py-2 rounded-xl hover:bg-gray-50">
          🛒
          {count > 0 && (
            <span className="absolute -top-1 -right-1 text-xs bg-primary text-white w-5 h-5 grid place-items-center rounded-full">{count}</span>
          )}
        </Link>
      </div>
    </header>
  );
}
