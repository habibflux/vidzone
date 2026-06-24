import React, { useState } from 'react';
import { CATEGORIES, SITE_CONFIG } from '../data/postsData';

export default function Navbar({ activeCategory, onCategoryChange, onLogoClick, onPremiumClick, currentView }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleCategory = (cat) => {
    onCategoryChange(cat);
    setMenuOpen(false);
  };

  const handlePremium = () => {
    onPremiumClick();
    setMenuOpen(false);
  };

  const handleHome = () => {
    onLogoClick();
    setMenuOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-dark-2/95 backdrop-blur-md border-b border-dark-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <button
            onClick={handleHome}
            className="flex items-center gap-2 group"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center group-hover:bg-primary-dark transition-colors">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="font-display font-bold text-lg text-text-main tracking-tight">
              {SITE_CONFIG.name}
            </span>
          </button>

          {/* Desktop nav */}
          <div className="hidden sm:flex items-center gap-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                  activeCategory === cat && currentView === 'home'
                    ? 'bg-primary text-white'
                    : 'text-text-sub hover:text-text-main hover:bg-dark-4'
                }`}
              >
                {cat}
              </button>
            ))}
            <div className="w-px h-5 bg-dark-4 mx-1" />
            <button
              onClick={handlePremium}
              className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-150 flex items-center gap-1 ${
                currentView === 'premium'
                  ? 'bg-amber-500 text-black'
                  : 'text-amber-400 hover:bg-amber-500/10 border border-amber-500/30 hover:border-amber-500/60'
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Premium
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="sm:hidden p-2 rounded-lg text-text-sub hover:text-text-main hover:bg-dark-4 transition-colors"
          >
            {menuOpen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="sm:hidden pb-3 border-t border-dark-4 pt-2">
            <div className="grid grid-cols-3 gap-1.5 mb-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategory(cat)}
                  className={`py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    activeCategory === cat && currentView === 'home'
                      ? 'bg-primary text-white'
                      : 'text-text-sub bg-dark-4 hover:text-text-main'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <button
              onClick={handlePremium}
              className={`w-full py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${
                currentView === 'premium'
                  ? 'bg-amber-500 text-black'
                  : 'text-amber-400 bg-amber-500/10 border border-amber-500/30'
              }`}
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              Premium
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
