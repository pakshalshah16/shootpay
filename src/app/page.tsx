'use client';

import { useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';

function formatAmount(value: string) {
  const n = Number(value);
  if (!n || Number.isNaN(n)) return '0.00';
  return n.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export default function Home() {
  const [amount, setAmount] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [description, setDescription] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [url, setUrl] = useState('');
  const [copied, setCopied] = useState(false);

  const valid = Number(amount) > 0 && name.trim().length > 0;

  async function createLink() {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, name, description }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'That didn\u2019t go through. Check the amount and try again.');
        return;
      }
      setUrl(data.url);
    } catch {
      setError('That didn\u2019t go through. Check the amount and try again.');
    } finally {
      setLoading(false);
    }
  }

  function copyLink() {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function reset() {
    setAmount('');
    setName('');
    setPhone('');
    setDescription('');
    setUrl('');
    setError('');
    setCopied(false);
  }

  const smsBody = `Hi ${name} \u2014 here's your secure link to pay for your wedding photos: ${url}`;
  const smsHref = `sms:${phone}&body=${encodeURIComponent(smsBody)}`;

  const labelCls =
    'block text-xs tracking-wider uppercase text-muted mb-2';
  const inputCls =
    'w-full h-[52px] px-4 rounded-xl border border-blush bg-card text-ink placeholder:text-muted/50 focus:border-clay focus:ring-2 focus:ring-clay/15 outline-none transition';

  return (
    <main className="min-h-screen bg-paper flex justify-center px-5 py-10">
      <div className="w-full max-w-md">
        {/* Header */}
        <header className="text-center mb-9">
          <h1 className="font-display text-4xl font-semibold text-ink tracking-tight">
            ShootPay
          </h1>
          <p className="mt-1.5 text-sm text-muted">
            Get paid before you leave the venue.
          </p>
        </header>

        {!url ? (
          /* Form */
          <div className="bg-card rounded-2xl border border-blush p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)]">
            {/* Hero amount */}
            <div className="mb-8">
              <label className={`${labelCls} text-center`}>Amount owed</label>
              <div className="flex items-center justify-center gap-1">
                <span className="font-display text-4xl text-muted leading-none pb-2">
                  $
                </span>
                <input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  inputMode="decimal"
                  placeholder="0"
                  aria-label="Amount owed"
                  className="font-display text-6xl font-semibold text-ink text-center bg-transparent outline-none w-full max-w-[240px] placeholder:text-blush"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className={labelCls}>Client name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                type="text"
                placeholder="Sarah Chen"
                className={inputCls}
              />
            </div>

            <div className="mb-4">
              <label className={labelCls}>Client mobile</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                type="tel"
                placeholder="+1 555 123 4567"
                className={inputCls}
              />
            </div>

            <div className="mb-6">
              <label className={labelCls}>Description (optional)</label>
              <input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                type="text"
                placeholder="Wedding photography — full day"
                className={`${inputCls} h-12 text-sm`}
              />
            </div>

            {error && (
              <p className="mb-4 text-sm text-clay bg-clay/5 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              onClick={createLink}
              disabled={!valid || loading}
              className="w-full h-14 rounded-2xl bg-clay text-white text-base font-medium flex items-center justify-center gap-2 transition active:scale-[0.98] disabled:bg-clay/40 disabled:active:scale-100"
            >
              {loading ? (
                <>
                  <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Creating…
                </>
              ) : (
                <>Create pay link</>
              )}
            </button>

            {!valid && !loading && (
              <p className="mt-3 text-center text-xs text-muted">
                Enter an amount to create the link.
              </p>
            )}
          </div>
        ) : (
          /* Result */
          <div className="bg-card rounded-2xl border border-blush p-6 shadow-[0_1px_3px_rgba(28,25,23,0.04)] animate-rise">
            <div className="text-center mb-6">
              <p className="text-xs tracking-wider uppercase text-muted">
                Ready to send
              </p>
              <p className="font-display text-5xl font-semibold text-ink mt-2">
                ${formatAmount(amount)}
              </p>
              <p className="text-sm text-muted mt-1">for {name}</p>
            </div>

            {/* QR — framed like a print */}
            <div className="flex justify-center mb-6">
              <div className="p-4 bg-card rounded-2xl border border-blush">
                <QRCodeCanvas value={url} size={172} fgColor="#1c1917" />
              </div>
            </div>

            {/* Copyable link */}
            <div className="mb-3">
              <input
                readOnly
                value={url}
                aria-label="Payment link"
                className="w-full h-12 px-3 mb-2 text-sm rounded-xl border border-blush bg-paper text-muted truncate"
              />
            </div>

            {/* Text to client */}
            <a
              href={smsHref}
              className="w-full h-14 rounded-2xl bg-clay text-white text-base font-medium flex items-center justify-center mb-3 transition active:scale-[0.98]"
            >
              Text to client
            </a>

            <button
              onClick={copyLink}
              className="w-full h-12 rounded-xl border border-blush text-sm font-medium text-ink transition active:scale-[0.98] mb-1"
            >
              {copied ? <span className="text-sage">Copied ✓</span> : 'Copy link'}
            </button>

            <button
              onClick={reset}
              className="w-full h-11 rounded-xl text-sm font-medium text-muted transition active:scale-[0.98]"
            >
              Start another
            </button>
          </div>
        )}

        <p className="text-center text-xs text-muted/70 mt-7">
          Secure card payments powered by Stripe.
        </p>
      </div>
    </main>
  );
}
