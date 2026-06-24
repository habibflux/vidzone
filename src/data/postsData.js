// ============================================================
// postsData.js
// নতুন post যোগ করতে POSTS array-এর শেষে নতুন object add করুন।
// প্রতিটা post-এ নিচের fields গুলো থাকতে হবে:
//
//   id          — unique string, e.g. "post-37" (প্রতিটা আলাদা হতে হবে)
//   title       — post এর নাম/শিরোনাম
//   category    — নিচের CATEGORIES list থেকে একটা বেছে নিন
//   image       — portrait thumbnail image URL (ratio 3:4 ভালো দেখায়)
//   videoUrl    — embed URL হলে player-এ চলবে, direct link হলে Watch Now button দেখাবে
//   views       — fake view count string, e.g. "125k" বা "1.2M"
//   description — post এর ছোট বর্ণনা
//
// CPA link পরিবর্তন করতে: src/data/config.js ফাইল দেখুন
// ============================================================

export const SITE_CONFIG = {
  name: 'VidZone',
  tagline: 'Stream Without Limits',
};

// Navigation category list — এখানে category add/remove করুন
export const CATEGORIES = ['Desi', 'Bangla', 'Web Series', 'Short Film', 'Exclusive'];

// ============================================================
// POSTS — নতুন post যোগ করুন এখানে
// ============================================================
const RAW_POSTS = [
  {
    id: 'post-1',
    title: 'Desi Dreams Episode 1',
    category: 'Desi',
    image: 'https://picsum.photos/seed/p1/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '125k',
    description: 'Desi Dreams-এর প্রথম এপিসোড — গ্রামীণ জীবনের এক অসাধারণ গল্প।',
  },
  {
    id: 'post-2',
    title: 'Bangla Night Stories',
    category: 'Bangla',
    image: 'https://picsum.photos/seed/p2/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '89k',
    description: 'রাতের অন্ধকারে লুকিয়ে থাকা রহস্যময় গল্পের সংকলন।',
  },
  {
    id: 'post-3',
    title: 'Village Romance Part 3',
    category: 'Short Film',
    image: 'https://picsum.photos/seed/p3/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '312k',
    description: 'গ্রামের প্রেমের গল্পের তৃতীয় পর্ব। আবেগ, ভালোবাসা আর ত্যাগের এক অনন্য উপাখ্যান।',
  },
  {
    id: 'post-4',
    title: 'City Lights Web Series S01E01',
    category: 'Web Series',
    image: 'https://picsum.photos/seed/p4/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '478k',
    description: 'শহরের আলোয় ঘেরা এক জটিল জীবনের গল্প। Season 1, Episode 1।',
  },
  {
    id: 'post-5',
    title: 'Exclusive Premiere Tonight',
    category: 'Exclusive',
    image: 'https://picsum.photos/seed/p5/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '221k',
    description: 'আজ রাতের exclusive premiere। শুধুমাত্র VidZone-এ।',
  },
  {
    id: 'post-6',
    title: 'Desi Summer Collection',
    category: 'Desi',
    image: 'https://picsum.photos/seed/p6/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '67k',
    description: 'গরমের দিনের দেশি কালেকশন — মনোরম পরিবেশে অসাধারণ গল্প।',
  },
  {
    id: 'post-7',
    title: 'Midnight Tales Volume 2',
    category: 'Bangla',
    image: 'https://picsum.photos/seed/p7/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '143k',
    description: 'মধ্যরাতের গল্পের দ্বিতীয় সংকলন। রহস্য আর রোমাঞ্চে ভরপুর।',
  },
  {
    id: 'post-8',
    title: 'Desi Romance Anthology',
    category: 'Desi',
    image: 'https://picsum.photos/seed/p8/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '198k',
    description: 'দেশি রোমান্সের সেরা সংকলন। প্রেম, বিরহ আর মিলনের এক অপূর্ব মিশ্রণ।',
  },
  {
    id: 'post-9',
    title: 'Bangla Thriller Series Ep 1',
    category: 'Bangla',
    image: 'https://picsum.photos/seed/p9/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '356k',
    description: 'রোমাঞ্চকর বাংলা থ্রিলার সিরিজের প্রথম পর্ব। শেষ পর্যন্ত দেখুন।',
  },
  {
    id: 'post-10',
    title: 'Short Film Festival Picks',
    category: 'Short Film',
    image: 'https://picsum.photos/seed/p10/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '42k',
    description: 'শর্ট ফিল্ম ফেস্টিভালের সেরা বাছাই করা চলচ্চিত্র।',
  },
  {
    id: 'post-11',
    title: 'Exclusive Web Series Ep 5',
    category: 'Exclusive',
    image: 'https://picsum.photos/seed/p11/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '289k',
    description: 'Exclusive web series-এর পঞ্চম এপিসোড। শুধুমাত্র member-দের জন্য।',
  },
  {
    id: 'post-12',
    title: 'Rural Life Chronicles',
    category: 'Short Film',
    image: 'https://picsum.photos/seed/p12/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '76k',
    description: 'গ্রামীণ জীবনের এক সত্যিকারের দলিল। মাটির গন্ধমাখা এক অসাধারণ উপস্থাপনা।',
  },
  {
    id: 'post-13',
    title: 'Urban Stories S02E03',
    category: 'Web Series',
    image: 'https://picsum.photos/seed/p13/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '412k',
    description: 'Urban Stories Season 2, Episode 3। শহুরে জীবনের জটিল আখ্যান।',
  },
  {
    id: 'post-14',
    title: 'Festival Special Edition',
    category: 'Desi',
    image: 'https://picsum.photos/seed/p14/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '163k',
    description: 'উৎসবের বিশেষ সংস্করণ। উৎসবের আনন্দকে দ্বিগুণ করুন।',
  },
  {
    id: 'post-15',
    title: 'Weekend Binge Collection',
    category: 'Exclusive',
    image: 'https://picsum.photos/seed/p15/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '94k',
    description: 'সপ্তাহান্তের জন্য পারফেক্ট binge-watching কালেকশন।',
  },
  {
    id: 'post-16',
    title: 'Classic Bangla Tales',
    category: 'Bangla',
    image: 'https://picsum.photos/seed/p16/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '231k',
    description: 'ক্লাসিক বাংলা গল্পের এক অনন্য পরিবেশনা।',
  },
  {
    id: 'post-17',
    title: 'New Bangla Release 2024',
    category: 'Bangla',
    image: 'https://picsum.photos/seed/p17/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '187k',
    description: '২০২৪ সালের নতুন বাংলা রিলিজ। এখনই দেখুন।',
  },
  {
    id: 'post-18',
    title: "Director's Cut Special",
    category: 'Exclusive',
    image: 'https://picsum.photos/seed/p18/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '58k',
    description: "পরিচালকের নিজস্ব কাটের বিশেষ সংস্করণ। অদেখা দৃশ্যসহ।",
  },
  {
    id: 'post-19',
    title: 'Desi Chronicles Chapter 4',
    category: 'Desi',
    image: 'https://picsum.photos/seed/p19/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '334k',
    description: 'Desi Chronicles-এর চতুর্থ অধ্যায়। গল্প আরও গভীর হয়।',
  },
  {
    id: 'post-20',
    title: 'Award Winner Short Film',
    category: 'Short Film',
    image: 'https://picsum.photos/seed/p20/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '119k',
    description: 'পুরস্কারজয়ী শর্ট ফিল্ম। সমালোচকদের প্রশংসিত অনন্য নির্মাণ।',
  },
  {
    id: 'post-21',
    title: 'Premiere Week Episode 7',
    category: 'Web Series',
    image: 'https://picsum.photos/seed/p21/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '267k',
    description: 'Premiere Week-এর সপ্তম এপিসোড। সবচেয়ে উত্তেজনাপূর্ণ পর্ব।',
  },
  {
    id: 'post-22',
    title: 'Hidden Gem Desi Film',
    category: 'Desi',
    image: 'https://picsum.photos/seed/p22/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '31k',
    description: 'লুকিয়ে থাকা এক অসাধারণ দেশি ফিল্ম। দেখলে মুগ্ধ হবেন।',
  },
  {
    id: 'post-23',
    title: 'Bangla Web Drama S1 Finale',
    category: 'Bangla',
    image: 'https://picsum.photos/seed/p23/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '493k',
    description: 'বাংলা ওয়েব ড্রামার প্রথম সিজনের চূড়ান্ত পর্ব। মিস করবেন না।',
  },
  {
    id: 'post-24',
    title: 'Exclusive Members Special',
    category: 'Exclusive',
    image: 'https://picsum.photos/seed/p24/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '145k',
    description: 'শুধুমাত্র exclusive members-দের জন্য বিশেষ কন্টেন্ট।',
  },
  {
    id: 'post-25',
    title: 'Viral Short Film 2024',
    category: 'Short Film',
    image: 'https://picsum.photos/seed/p25/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '1.2M',
    description: '২০২৪ সালের সবচেয়ে ভাইরাল শর্ট ফিল্ম। ইতিমধ্যে লক্ষাধিক দর্শক দেখেছেন।',
  },
  {
    id: 'post-26',
    title: 'Web Series Season 3 Trailer',
    category: 'Web Series',
    image: 'https://picsum.photos/seed/p26/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '378k',
    description: 'বহুল প্রতীক্ষিত Season 3-এর official trailer। এখনই দেখুন।',
  },
  {
    id: 'post-27',
    title: 'Desi Fan Favorites Vol 2',
    category: 'Desi',
    image: 'https://picsum.photos/seed/p27/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '203k',
    description: 'দর্শকদের সবচেয়ে প্রিয় দেশি কন্টেন্টের দ্বিতীয় সংকলন।',
  },
  {
    id: 'post-28',
    title: 'Bangla Drama Special Cut',
    category: 'Bangla',
    image: 'https://picsum.photos/seed/p28/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '156k',
    description: 'বাংলা ড্রামার বিশেষ সংস্করণ। অতিরিক্ত দৃশ্যসহ সম্পূর্ণ নতুন অভিজ্ঞতা।',
  },
  {
    id: 'post-29',
    title: 'Short Film Fest Winner',
    category: 'Short Film',
    image: 'https://picsum.photos/seed/p29/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '88k',
    description: 'আন্তর্জাতিক শর্ট ফিল্ম উৎসবের বিজয়ী চলচ্চিত্র।',
  },
  {
    id: 'post-30',
    title: 'Exclusive Night Stream',
    category: 'Exclusive',
    image: 'https://picsum.photos/seed/p30/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '72k',
    description: 'রাতের exclusive live stream-এর রেকর্ডিং।',
  },
  {
    id: 'post-31',
    title: 'Desi Classics Remastered',
    category: 'Desi',
    image: 'https://picsum.photos/seed/p31/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '441k',
    description: 'ক্লাসিক দেশি কন্টেন্ট নতুনভাবে remaster করা হয়েছে। HD quality-তে উপভোগ করুন।',
  },
  {
    id: 'post-32',
    title: 'Bangla Thriller Ep 2',
    category: 'Bangla',
    image: 'https://picsum.photos/seed/p32/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '299k',
    description: 'বাংলা থ্রিলার সিরিজের দ্বিতীয় পর্ব। রহস্য আরও ঘনীভূত হয়।',
  },
  {
    id: 'post-33',
    title: 'Web Series Crossover Event',
    category: 'Web Series',
    image: 'https://picsum.photos/seed/p33/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '512k',
    description: 'একাধিক জনপ্রিয় সিরিজের crossover বিশেষ পর্ব।',
  },
  {
    id: 'post-34',
    title: 'Behind The Scenes Short',
    category: 'Short Film',
    image: 'https://picsum.photos/seed/p34/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '37k',
    description: 'পর্দার পেছনের গল্প। নির্মাণের অজানা মুহূর্তগুলো।',
  },
  {
    id: 'post-35',
    title: 'VidZone Exclusive Drop',
    category: 'Exclusive',
    image: 'https://picsum.photos/seed/p35/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '167k',
    description: 'VidZone-এর নিজস্ব exclusive content drop। শুধুমাত্র এখানেই পাবেন।',
  },
  {
    id: 'post-36',
    title: 'Desi Road Trip Series',
    category: 'Desi',
    image: 'https://picsum.photos/seed/p36/400/533',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    views: '256k',
    description: 'দেশজুড়ে এক অবিস্মরণীয় road trip-এর গল্প।',
  },

  // ============================================================
  // নতুন post যোগ করুন এখানে — নিচের format অনুসরণ করুন:
  //
  // {
  //   id: 'post-37',                              ← unique id (শেষেরটার পর +1)
  //   title: 'আপনার post এর শিরোনাম',
  //   category: 'Desi',                           ← CATEGORIES থেকে একটা
  //   image: 'https://your-image-url.com/img.jpg',
  //   videoUrl: 'https://www.youtube.com/embed/VIDEO_ID_HERE',
  //   views: '50k',                               ← যেকোনো string
  //   description: 'আপনার post এর বর্ণনা।',
  // },
  // ============================================================
];

// Array reverse — শেষে add করা post সবার উপরে দেখাবে
export const POSTS = [...RAW_POSTS].reverse();
