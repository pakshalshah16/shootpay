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
        setError(data.error || 'Something went wrong. Try again.');
        return;
      }
      setUrl(data.url);
    } catch {
      setError('Network error. Check your connection and try again.');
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

  const smsBody = `Hi ${name}, here's your secure payment link for ${
    description || 'wedding photography'
  }: ${url}`;
  const smsHref = `sms:${phone}&body=${encodeURIComponent(smsBody)}`;

  return (
    <main className="min-h-screen bg-gray-50 flex justify-center px-4 py-8">
      <div className="w-full max-w-md">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            ShootPay
          </h1>
          <p className="mt-1 text-gray-500">
            Get paid before you leave the venue.
          </p>
        </header>

        {!url ? (
          /* Form */
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Amount owed
            </label>
            <div className="relative mb-4">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl text-gray-400">
                $
              </span>
              <input
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                inputMode="decimal"
                placeholder="0.00"
                className="w-full h-16 pl-9 pr-4 text-2xl font-semibold rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
              />
            </div>

            <label className="block text-sm font-medium text-gray-700 mb-1">
              Client name
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              type="text"
              placeholder="Sarah Chen"
              className="w-full h-12 px-4 mb-4 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
            />

            <label className="block text-sm font-medium text-gray-700 mb-1">
              Client mobile (for the text)
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              type="tel"
              placeholder="+1 555 123 4567"
              className="w-full h-12 px-4 mb-4 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
            />

            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description (optional)
            </label>
            <input
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              type="text"
              placeholder="Wedding photography — full day"
              className="w-full h-12 px-4 mb-5 rounded-xl border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 outline-none"
            />

            {error && (
              <p className="mb-4 text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
                {error}
              </p>
            )}

            <button
              onClick={createLink}
              disabled={!valid || loading}
              className="w-full h-14 rounded-xl bg-emerald-500 text-white text-lg font-semibold flex items-center justify-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed active:bg-emerald-600 transition"
            >
              {loading ? (
                <span className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>Create Pay Link →</>
              )}
            </button>
          </div>
        ) : (
          /* Result */
          <div className="bg-white rounded-2xl border border-gray-200 p-5 shadow-sm">
            <div className="text-center mb-5">
              <p className="text-sm text-gray-500">Payment link ready</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                ${formatAmount(amount)}
              </p>
              <p className="text-gray-500">for {name}</p>
            </div>

            {/* QR */}
            <div className="flex justify-center mb-5">
              <div className="p-3 bg-white rounded-xl border border-gray-200">
                <QRCodeCanvas value={url} size={180} />
              </div>
            </div>

            {/* Copyable link */}
            <div className="flex items-center gap-2 mb-4">
              <input
                readOnly
                value={url}
                className="flex-1 h-12 px-3 text-sm rounded-xl border border-gray-200 bg-gray-50 text-gray-700 truncate"
              />
              <button
                onClick={copyLink}
                className="h-12 px-4 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 active:bg-gray-100 whitespace-nowrap"
              >
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>

            {/* Text to client */}
            <a
              href={smsHref}
              className="w-full h-14 rounded-xl bg-emerald-500 text-white text-lg font-semibold flex items-center justify-center mb-3 active:bg-emerald-600 transition"
            >
              Text to client →
            </a>

            <button
              onClick={reset}
              className="w-full h-11 rounded-xl text-sm font-medium text-gray-500 active:bg-gray-100"
            >
              Start another
            </button>
          </div>
        )}

        <p className="text-center text-xs text-gray-400 mt-6">
          Secure card payments powered by Stripe.
        </p>
      </div>
    </main>
  );
}
