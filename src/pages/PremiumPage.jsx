import React from 'react';
import Footer from '../components/Footer';

// ============================================================
// PremiumPage.jsx — Customize TITLE and DESCRIPTION below
// ============================================================
const PREMIUM_TITLE = 'Unlock Premium Access';
const PREMIUM_DESCRIPTION = `Get unlimited access to our full library of exclusive content. 
Premium members enjoy ad-free streaming, early access to new releases, 
HD quality playback, and unlimited downloads — all in one place.`;

const FEATURES = [
  { icon: '🎬', label: 'Unlimited HD Streaming' },
  { icon: '🚫', label: 'Zero Ads Experience' },
  { icon: '⚡', label: 'Early Access Releases' },
  { icon: '📥', label: 'Offline Downloads' },
  { icon: '🔒', label: 'Exclusive Members Content' },
  { icon: '📱', label: 'All Devices Supported' },
];

export default function PremiumPage() {
  return (
    <div className="min-h-screen bg-dark">
      <div className="max-w-2xl mx-auto px-4 py-12">
        {/* Hero badge */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-full px-4 py-1.5 mb-6">
            <svg className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            <span className="text-amber-400 text-sm font-semibold">Premium Membership</span>
          </div>

          {/* ---- CUSTOM TITLE — edit PREMIUM_TITLE above ---- */}
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-text-main leading-tight mb-4">
            {PREMIUM_TITLE}
          </h1>

          {/* ---- CUSTOM DESCRIPTION — edit PREMIUM_DESCRIPTION above ---- */}
          <p className="text-text-sub text-base leading-relaxed max-w-md mx-auto whitespace-pre-line">
            {PREMIUM_DESCRIPTION}
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-10">
          {FEATURES.map((f) => (
            <div key={f.label} className="bg-dark-3 border border-dark-4 rounded-xl p-4 text-center hover:border-amber-500/30 transition-colors">
              <div className="text-2xl mb-2">{f.icon}</div>
              <p className="text-text-sub text-xs font-medium leading-tight">{f.label}</p>
            </div>
          ))}
        </div>

        {/* CTA placeholder */}
        <div className="bg-gradient-to-br from-amber-500/10 to-primary/10 border border-amber-500/20 rounded-2xl p-8 text-center">
          <p className="text-muted text-sm mb-2 uppercase tracking-widest font-medium">Starting at</p>
          <div className="flex items-baseline justify-center gap-1 mb-1">
            <span className="text-4xl font-display font-bold text-text-main">৳299</span>
            <span className="text-text-sub text-sm">/month</span>
          </div>
          <p className="text-muted text-xs mb-6">Cancel anytime. No contracts.</p>

          {/* Replace with your payment/CTA link */}
          <button className="w-full bg-amber-500 hover:bg-amber-400 active:scale-95 text-black font-bold py-4 rounded-xl transition-all text-base shadow-lg shadow-amber-500/20">
            Get Premium Now
          </button>

          <p className="text-muted/60 text-xs mt-3">
            Secure payment · Instant activation · 24/7 support
          </p>
        </div>
      </div>

      <Footer />
    </div>
  );
}
