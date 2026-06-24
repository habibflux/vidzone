import React from 'react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="bg-dark-2 border-b border-dark-4 px-4 py-2.5">
      <div className="max-w-7xl mx-auto">
        <div className="relative">
          <svg
            className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Search by title or category…"
            className="w-full bg-dark-3 border border-dark-4 focus:border-primary/50 focus:ring-1 focus:ring-primary/20 rounded-xl pl-10 pr-10 py-2.5 text-sm text-text-main placeholder-muted outline-none transition-all duration-150"
          />
          {value && (
            <button
              onClick={() => onChange('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted hover:text-text-main transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
