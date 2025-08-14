import './globals.css';
import Header from '../components/Header';

export const metadata = {
  title: "Women's Shop",
  description: "Trendy women's clothes and shoes",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container py-8">{children}</main>
        <footer className="border-t mt-12">
          <div className="container py-6 text-sm text-gray-500 flex flex-col sm:flex-row items-center justify-between">
            <p>© {new Date().getFullYear()} Women&apos;s Shop</p>
            <p>
              Built with Next.js & Tailwind.{' '}
              <a className="underline" href="https://stripe.com" target="_blank">Stripe</a> ready.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
