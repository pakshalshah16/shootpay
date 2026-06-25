# ShootPay

**Get paid before you leave the venue.**

A mobile-first web app for a wedding photographer (Matt) who needs to get paid the moment a shoot ends. Matt enters an amount + the client's name and phone, taps one button, and gets a Stripe Checkout payment link he can text to the client immediately — complete with a scannable QR code.

Built for a 60-minute hackathon: **one screen + one API route.** No database, no auth.

## Flow

1. Matt enters amount, client name, phone, optional description
2. Tap **Create Pay Link** → `/api/checkout` creates a Stripe Checkout Session
3. Result shows a copyable link, a QR code, and a **Text to client** button (native `sms:`)
4. Client pays by card → lands on `/success` showing the amount

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS (mobile-first)
- Stripe (`stripe` npm package, test mode)
- `qrcode.react` for the live-scannable QR
- Deploys to Vercel as-is

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Environment variables

Set these in **Vercel → Settings → Environment Variables** (or a local `.env.local`):

| Variable | Value | Notes |
|---|---|---|
| `STRIPE_SECRET_KEY` | `sk_test_...` | Your Stripe **test** secret key |
| `MOCK_PAYMENTS` | `true` | Demo without Stripe; remove or set `false` for real checkout |

With `MOCK_PAYMENTS=true` (or no `STRIPE_SECRET_KEY` set), the app skips Stripe entirely and returns a link straight to `/success?amount=...&mock=1`. The full flow still demos even with no internet/Stripe dependency.

## Stripe test card

`4242 4242 4242 4242`, any future expiry, any CVC, any ZIP.

## Demo note

This demo relies on the redirect to `/success` to show "paid." A production app would confirm payment via the `checkout.session.completed` webhook, because a user can close the tab before the redirect fires.
