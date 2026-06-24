import React, { useEffect, useRef } from 'react';
import { ADS_CONFIG } from '../data/config';

// প্রতিটা AdBanner instance-এর জন্য unique key
let adCounter = 0;

export default function AdBanner({ className = '' }) {
  const containerRef = useRef(null);
  const instanceId = useRef(++adCounter);

  useEffect(() => {
    if (!ADS_CONFIG.enabled || !containerRef.current) return;

    const container = containerRef.current;

    // পুরনো content clear
    container.innerHTML = '';

    // iframe wrapper — ad script isolated environment-এ চলবে
    const iframe = document.createElement('iframe');
    iframe.style.width = '100%';
    iframe.style.minHeight = '90px';
    iframe.style.border = 'none';
    iframe.style.overflow = 'hidden';
    iframe.scrolling = 'no';
    iframe.id = `ad-frame-${instanceId.current}`;

    container.appendChild(iframe);

    // iframe-এর ভেতরে ad code inject
    const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { background: transparent; overflow: hidden; }
          </style>
        </head>
        <body>
          ${ADS_CONFIG.rawCode}
        </body>
      </html>
    `);
    iframeDoc.close();

    // iframe height auto-adjust
    const adjust = () => {
      try {
        const h = iframeDoc.body.scrollHeight;
        if (h > 10) iframe.style.minHeight = h + 'px';
      } catch {}
    };
    const timer = setInterval(adjust, 500);
    return () => clearInterval(timer);
  }, []);

  if (!ADS_CONFIG.enabled) return null;

  return (
    <div
      ref={containerRef}
      className={`w-full min-h-[90px] overflow-hidden ${className}`}
    />
  );
}
