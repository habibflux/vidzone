// ============================================================
// videoHelper.js — Video URL type detection
// ============================================================

/**
 * URL দেখে ঠিক করে কোন type:
 * 'iframe'  → embed করা যাবে
 * 'direct'  → external link, নতুন tab-এ open হবে
 */
export function detectVideoType(url) {
  if (!url) return 'direct';

  const embedPatterns = [
    /youtube\.com\/embed\//i,
    /youtu\.be\//i,
    /streamtape\.com\/(e|v)\//i,
    /streamwish\.com\/e\//i,
    /streamwish\.to\/e\//i,
    /doodstream\.com\/e\//i,
    /dood\.watch\/e\//i,
    /dood\.la\/e\//i,
    /mega\.nz\/embed\//i,
    /drive\.google\.com\/file\//i,
    /ok\.ru\/videoembed\//i,
    /dailymotion\.com\/embed\//i,
    /vimeo\.com\/video\//i,
    /filemoon\.sx\/e\//i,
    /mixdrop\.co\/e\//i,
  ];

  for (const pattern of embedPatterns) {
    if (pattern.test(url)) return 'iframe';
  }

  return 'direct';
}

export const IFRAME_ALLOW =
  'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
