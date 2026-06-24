import React, { useState, useEffect } from 'react';
import AdBanner from './AdBanner';
import { detectVideoType, IFRAME_ALLOW } from '../utils/videoHelper';
import { CPA_LINK } from '../data/config';

// localStorage key — শুধু এই একটা key-এ সব data থাকবে
const LS_KEY = 'vz_cpa';

// CPA clicked post গুলোর id পড়া
function getCpaClicked() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

// একটা post কে clicked mark করা
function markCpaClicked(postId) {
  try {
    const data = getCpaClicked();
    data[postId] = 1;
    // সর্বোচ্চ ৫০টা entry রাখব, বেশি হলে পুরনোটা সরাব
    const keys = Object.keys(data);
    if (keys.length > 50) {
      delete data[keys[0]];
    }
    localStorage.setItem(LS_KEY, JSON.stringify(data));
  } catch {}
}

// একটা post এর entry মুছে দেওয়া (2nd click এর পরে)
function clearCpaClicked(postId) {
  try {
    const data = getCpaClicked();
    delete data[postId];
    localStorage.setItem(LS_KEY, JSON.stringify(data));
  } catch {}
}

// কোনো post CPA clicked কিনা চেক
function isCpaClicked(postId) {
  return !!getCpaClicked()[postId];
}

export default function PostDetail({ post, onBack }) {
  const [copied, setCopied] = useState(false);
  // এই post-এর জন্য CPA আগে click হয়েছে কিনা
  const [cpaClicked, setCpaClicked] = useState(() => isCpaClicked(post.id));

  const videoType = detectVideoType(post.videoUrl);

  // post বদলালে state reset
  useEffect(() => {
    setCpaClicked(isCpaClicked(post.id));
  }, [post.id]);

  const handleShare = async () => {
    const url = `${window.location.origin}?post=${post.id}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: post.title, url });
      } else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {}
    }
  };

  const handleWatchClick = () => {
    if (!cpaClicked) {
      // ── 1ST CLICK: CPA link খুলবে, source link না ──
      if (CPA_LINK) {
        window.open(CPA_LINK, '_blank');
      }
      // এই post-এর জন্য clicked mark করো
      markCpaClicked(post.id);
      setCpaClicked(true);
    } else {
      // ── 2ND CLICK: source link খুলবে, CPA না ──
      if (post.videoUrl) {
        window.open(post.videoUrl, '_blank');
      }
      // entry clear করো — পরের বার আবার 1st click থেকে শুরু হবে
      clearCpaClicked(post.id);
      setCpaClicked(false);
    }
  };

  // button-এর label ও style — state অনুযায়ী বদলাবে
  const btnLabel = cpaClicked ? 'Watch Now' : 'Watch Now';
  const btnHint = cpaClicked
    ? 'ভিডিও দেখতে আবার ক্লিক করুন'
    : 'ভিডিওটি দেখতে বাটনে ক্লিক করুন। Back করলে এই পেজে ফিরে আসবেন।';
  const thumbHint = cpaClicked ? 'আবার ক্লিক করুন' : 'ক্লিক করে দেখুন';

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Back */}
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-text-sub hover:text-text-main mb-5 transition-colors group"
      >
        <svg className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        <span className="text-sm font-medium">Back</span>
      </button>

      {/* Portrait hero image */}
      <div className="relative w-full rounded-2xl overflow-hidden mb-4" style={{ paddingBottom: '133.33%' }}>
        <img
          src={post.image}
          alt={post.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <span className="bg-primary text-white text-xs font-bold uppercase tracking-wider px-2 py-1 rounded-md mb-2 inline-block">
            {post.category}
          </span>
          <h1 className="text-white text-xl font-bold font-display leading-tight">{post.title}</h1>
          <div className="flex items-center gap-1.5 mt-1.5 text-white/70">
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span className="text-sm">{post.views} views</span>
          </div>
        </div>
      </div>

      {/* Ad */}
      <AdBanner className="mb-4" />

      {/* Video section */}
      {post.videoUrl ? (
        videoType === 'iframe' ? (
          /* Embed player */
          <div
            className="relative w-full bg-black rounded-2xl overflow-hidden mb-4"
            style={{ paddingBottom: '56.25%' }}
          >
            <iframe
              src={post.videoUrl}
              title={post.title}
              className="absolute inset-0 w-full h-full"
              frameBorder="0"
              allow={IFRAME_ALLOW}
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              scrolling="no"
            />
          </div>
        ) : (
          /* Direct link — 2-step click */
          <div className="mb-4 rounded-2xl overflow-hidden border border-dark-4">

            {/* Clickable thumbnail */}
            <div
              className="relative w-full cursor-pointer group"
              style={{ paddingBottom: '56.25%' }}
              onClick={handleWatchClick}
            >
              <img
                src={post.image}
                alt={post.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-black/50 group-hover:bg-black/35 transition-colors" />

              <div className="absolute inset-0 flex items-center justify-center">
                <div className={`w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all duration-200 group-hover:scale-110 ${
                  cpaClicked
                    ? 'bg-green-500/90 group-hover:bg-green-500 shadow-green-500/40'
                    : 'bg-primary/90 group-hover:bg-primary shadow-primary/40'
                }`}>
                  {cpaClicked ? (
                    /* checkmark — ready to play */
                    <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    /* play icon */
                    <svg className="w-9 h-9 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  )}
                </div>
              </div>

              <div className="absolute bottom-3 left-0 right-0 flex justify-center">
                <span className="bg-black/70 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  {thumbHint}
                </span>
              </div>
            </div>

            {/* Button area */}
            <div className="bg-dark-3 p-4 text-center">
              <p className="text-text-sub text-xs mb-3 transition-all">{btnHint}</p>
              <button
                onClick={handleWatchClick}
                className={`inline-flex items-center gap-2.5 font-bold px-8 py-3.5 rounded-xl transition-all duration-150 text-sm w-full justify-center active:scale-95 ${
                  cpaClicked
                    ? 'bg-green-600 hover:bg-green-500 text-white shadow-lg shadow-green-600/30'
                    : 'bg-primary hover:bg-primary-dark text-white shadow-lg shadow-primary/30'
                }`}
              >
                {cpaClicked ? (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    Watch Now — Click Again
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    {btnLabel}
                    <svg className="w-4 h-4 opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </>
                )}
              </button>
            </div>
          </div>
        )
      ) : (
        <div className="mb-4 bg-dark-3 border border-dark-4 rounded-2xl p-6 text-center">
          <p className="text-muted text-sm">ভিডিও লিঙ্ক পাওয়া যায়নি।</p>
        </div>
      )}

      {/* Description + Share */}
      <div className="bg-dark-3 border border-dark-4 rounded-2xl p-4 mb-4">
        {post.description && (
          <p className="text-text-sub text-sm leading-relaxed mb-4">{post.description}</p>
        )}
        <button
          onClick={handleShare}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all duration-150 ${
            copied
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-primary/10 text-primary border border-primary/30 hover:bg-primary hover:text-white hover:border-primary'
          }`}
        >
          {copied ? (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Link Copied!
            </>
          ) : (
            <>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
              Share this post
            </>
          )}
        </button>
      </div>
    </div>
  );
}
