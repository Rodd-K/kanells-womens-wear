# Women's Shop — Next.js + Tailwind + Stripe (Checkout)

A minimal eCommerce template for women's clothes & shoes. Deploys easily to Vercel.

## Quickstart

```bash
npm install
npm run dev
```

## Stripe (optional but recommended)
Create a Stripe account and set env vars (in Vercel project settings → Environment Variables):

- `STRIPE_SECRET_KEY` — your **restricted** or **secret** key (starts with `sk_...`)
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` — your publishable key (starts with `pk_...`)
- `NEXT_PUBLIC_SITE_URL` — your deployed site URL like `https://your-shop.vercel.app`

Locally, create a `.env.local` file with the same values.

## Deploy to Vercel
1. Push to GitHub
2. Import in Vercel → New Project → Deploy
3. Add env vars in Vercel's project settings
4. Redeploy (if needed)

## Notes
- Products are defined in `utils/products.js`
- Cart is persisted in browser `localStorage`
- Checkout uses Stripe Checkout sessions via `/api/checkout`
