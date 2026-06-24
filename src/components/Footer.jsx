import React from 'react';
import { SITE_CONFIG } from '../data/postsData';

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-dark-4 bg-dark-2">
      <div className="max-w-7xl mx-auto px-4 py-6 text-center">
        <div className="flex items-center justify-center gap-2 mb-2">
          <div className="w-5 h-5 bg-primary rounded flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
          <span className="font-display font-bold text-text-main text-sm">{SITE_CONFIG.name}</span>
        </div>
        <p className="text-muted text-xs mb-1">
          © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
        </p>
        <p className="text-muted/60 text-xs leading-relaxed max-w-md mx-auto">
          Disclaimer: This website is intended for adults aged 18 and above. All content is for entertainment purposes only. We do not own or host any media files.
        </p>
      </div>
    </footer>
  );
}
