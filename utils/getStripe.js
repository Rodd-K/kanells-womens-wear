import { loadStripe } from '@stripe/stripe-js';

let stripePromise;
const getStripe = () => {
  if (!stripePromise) {
    const pk = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY;
    if (!pk) console.warn('NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY missing — checkout will not work');
    stripePromise = loadStripe(pk || 'pk_test_12345');
  }
  return stripePromise;
};
export default getStripe;
