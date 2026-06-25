import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

export async function POST(req: NextRequest) {
  try {
    const { amount, name, description } = await req.json();

    const cents = Math.round(Number(amount) * 100);
    if (!cents || cents < 50) {
      return NextResponse.json({ error: 'Enter a valid amount' }, { status: 400 });
    }

    const origin = req.headers.get('origin') ?? '';

    // DEMO SAFETY NET — skip Stripe entirely if MOCK_PAYMENTS is on
    // or if no Stripe key is configured.
    if (process.env.MOCK_PAYMENTS === 'true' || !process.env.STRIPE_SECRET_KEY) {
      const url = `${origin}/success?amount=${amount}&mock=1`;
      return NextResponse.json({ url });
    }

    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'cad',
            product_data: {
              name: description || `Photography invoice for ${name}`,
            },
            unit_amount: cents,
          },
          quantity: 1,
        },
      ],
      success_url: `${origin}/success?amount=${amount}`,
      cancel_url: `${origin}/`,
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Could not create payment link' },
      { status: 500 }
    );
  }
}
