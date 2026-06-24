import React from 'react';

export default function AccessDenied() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark p-4">
      <div className="text-center max-w-sm">
        <div className="w-20 h-20 bg-dark-3 border border-dark-4 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-text-main mb-2 font-display">Access Denied</h2>
        <p className="text-text-sub text-sm leading-relaxed">
          You must be 18 or older to access this website. Please close this tab.
        </p>
      </div>
    </div>
  );
}
