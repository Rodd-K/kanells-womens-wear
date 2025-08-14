import Stripe from 'stripe';

export async function POST(request) {
  try {
    const { items } = await request.json();

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: items.map(i => ({
        price_data: {
          currency: 'usd',
          product_data: { name: i.name, images: [i.image] },
          unit_amount: Math.round(i.price * 100),
        },
        quantity: i.qty,
      })),
      success_url: `${baseUrl}/success`,
      cancel_url: `${baseUrl}/cart`,
    });

    return new Response(JSON.stringify({ id: session.id }), { status: 200 });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: 'Stripe not configured or request invalid.' }), { status: 400 });
  }
}

export const dynamic = 'force-dynamic';
