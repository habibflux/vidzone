import React from 'react';

export default function AgeGate({ onVerified, onDenied }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark/95 backdrop-blur-sm p-4">
      {/* Subtle grid bg */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: 'linear-gradient(rgba(232,25,44,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(232,25,44,0.3) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative bg-dark-3 border border-dark-4 rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl">
        {/* Logo mark */}
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/30">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        <div className="inline-block bg-primary/10 border border-primary/20 rounded-full px-3 py-1 mb-4">
          <span className="text-primary text-xs font-semibold tracking-widest uppercase">Age Verification</span>
        </div>

        <h2 className="text-2xl font-bold font-display text-text-main mb-2">
          Are you 18 or older?
        </h2>
        <p className="text-text-sub text-sm mb-8 leading-relaxed">
          This website contains adult content. You must be 18 years or older to enter.
          By clicking <span className="text-text-main font-medium">"Yes, I'm 18+"</span>, you confirm your age.
        </p>

        <div className="flex flex-col gap-3">
          {/* YES — visually dominant */}
          <button
            onClick={onVerified}
            className="w-full bg-primary hover:bg-primary-dark active:scale-95 text-white font-bold text-base py-4 rounded-xl transition-all duration-150 shadow-lg shadow-primary/30 hover:shadow-primary/50"
          >
            ✓ Yes, I'm 18+
          </button>

          {/* NO — muted, de-emphasized */}
          <button
            onClick={onDenied}
            className="w-full bg-transparent hover:bg-dark-4 text-muted hover:text-text-sub font-medium text-sm py-3 rounded-xl border border-dark-4 hover:border-muted/30 transition-all duration-150"
          >
            No, I'm under 18
          </button>
        </div>

        <p className="text-muted text-xs mt-5 leading-relaxed">
          By entering, you agree to our Terms of Service and confirm you are of legal age in your jurisdiction.
        </p>
      </div>
    </div>
  );
}
