// ================================================================
// config.js — সব global settings এক জায়গায়
// শুধু এই ফাইল edit করলেই সব জায়গায় change হয়ে যাবে
// ================================================================


// ----------------------------------------------------------------
// ১. CPA LINK
//    এখানে আপনার CPA link দিন।
//    সব direct-link post-এর Watch Now button এই link খুলবে।
// ----------------------------------------------------------------
export const CPA_LINK = 'https://your-cpa-link.com/xyz';


// ----------------------------------------------------------------
// ২. ADS CODE
//    আপনার ad network থেকে যে code পাবেন সেটা
//    rawCode এর ভেতরে backtick (`) এর মধ্যে paste করুন।
//
//    উদাহরণ — আপনার আগের ad code ছিল:
//
//    <ins style="width:0px;height:0px" data-width="0" data-height="0"
//         class="m5370b36bf7" data-domain="//data527.click"
//         data-affquery="/250109b4d625/5370b36bf7/?placementName=default">
//      <script src="//data527.click/js/responsive.js" async></script>
//    </ins>
//
//    এই পুরো code টা নিচে rawCode এর backtick-এর মধ্যে paste করুন।
//    enabled: false করলে ad সব জায়গা থেকে বন্ধ হবে।
// ----------------------------------------------------------------
export const ADS_CONFIG = {
  enabled: true,

  rawCode: `
    <ins style="width:0px;height:0px" data-width="0" data-height="0"
         class="m5370b36bf7" data-domain="//data527.click"
         data-affquery="/250109b4d625/5370b36bf7/?placementName=default">
      <script src="//data527.click/js/responsive.js" async><\/script>
    </ins>
  `,
};

// ----------------------------------------------------------------
// Ad কোথায় দেখায়:
//   ১. Home page — search bar-এর নিচে, post grid-এর উপরে
//   ২. Post detail — thumbnail-এর নিচে, video-এর উপরে
//
// নতুন ad network হলে শুধু rawCode-এর ভেতরের code পালটান।
// ----------------------------------------------------------------
