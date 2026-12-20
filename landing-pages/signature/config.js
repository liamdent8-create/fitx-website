/* FIT X Signature: everything you might change lives here.
   Prices are the base numbers. Upfront prices, savings and girl maths are worked out
   from them, so change a price once and the whole page follows.
   Anything still in {{CURLY BRACES}} shows on the page in yellow until you fill it in. */
window.PAGE_CONFIG = {
  page: 'signature',

  analytics: { metaPixelId: '{{META_PIXEL_ID}}', ga4Id: '{{GA4_ID}}' },

  // The "Lock it all in" section, the Lock In badge and the Lock In timeline step
  // show until doors close: Sat 9 Jan 2027, 12pm Brisbane time.
  deadline: '2027-01-09T12:00:00+10:00',
  earlyBirdOpen: true,

  prices: {
    signatureStudio: 120,
    signatureOnline: 80,
    premium: 75,
    nutrition: 60, // nutrition coaching on its own, for girl maths
    strong: 45,
    fuel: 60,
    lockInEntry: 249,
    earlyBirdEntry: 199,
    prepayWeeks: 8,
    prepayDiscount: 0.1,
    minTermWeeks: 12,
  },

  dates: {
    doorsClose: 'Sat 9 Jan, 12pm',
    lockInStarts: 'Mon 11 Jan',
  },

  packages: {
    signature: 'FIT X Signature',
    signatureOnline: 'FIT X Signature Online',
    premium: 'FIT X Premium',
    strong: 'FIT X Strong',
    fuel: 'FIT X Fuel',
  },

  links: {
    signatureStudio: 'https://go.mindbodyonline.com/book/app/pricing/bus_11kZh4WVKUToDUy62z/cntr_11kZh4WVKUToCyTtEP?mbo_src=contracts-page',
    onlineApply: 'https://form.jotform.com/263527753948068',
    signaturePrepay: 'https://square.link/u/1fUYj2Cx',
    signatureOnlinePrepay: 'https://square.link/u/BtfhfBee',
    signatureOnlineWeekly: 'https://square.link/u/jDQ6LgKf',
    igDm: 'https://ig.me/m/fitx.studio.au',
    terms: '../lockin/terms/',
    privacy: '../privacy/',
    instagramStudio: 'https://www.instagram.com/fitx.studio.au/',
    instagramBrand: 'https://www.instagram.com/fitx.au/',
  },

  text: {
    lozAnswer: 'We have created a recipe book with your meals already tracked to remove the guesswork and help educate you with your tracking.',
    cancellationNotice: "Cancellation requires 4 weeks' notice.",
    replyTime: 'an hour',
  },

  // Recipe peek: photos, calories and protein per serve from the FIT X recipe book (draft 17).
  // To add one: { name: 'Carbonara', cal: 660, protein: '70g', src: '../assets/photos/recipes/carbonara.webp' }
  recipes: [
    { name: 'Butter Chicken', cal: 538, protein: '37g', src: '../assets/photos/recipes/butter-chicken.webp' },
    { name: 'Hot Honey Beef Bowls', cal: 558, protein: '48g', src: '../assets/photos/recipes/hot-honey-beef-bowls.webp' },
    { name: 'Big Mac Burger Bowl', cal: 531, protein: '45g', src: '../assets/photos/recipes/big-mac-burger-bowl.webp' },
    { name: 'Vodka Pasta', cal: 472, protein: '46g', src: '../assets/photos/recipes/vodka-pasta.webp' },
    { name: 'Tuscan Chicken Orzo', cal: 619, protein: '62g', src: '../assets/photos/recipes/tuscan-chicken-orzo.webp' },
    { name: 'Mongolian Beef Stir Fry', cal: 540, protein: '27g', src: '../assets/photos/recipes/mongolian-beef-stir-fry.webp' },
    { name: 'Lamb Gyros', cal: 493, protein: '32g', src: '../assets/photos/recipes/lamb-gyros.webp' },
    { name: 'Caesar Bagel', cal: 500, protein: '36g', src: '../assets/photos/recipes/caesar-bagel.webp' },
    { name: 'Salmon & Rice Bowl', cal: 597, protein: '35g', src: '../assets/photos/recipes/salmon-rice-bowl.webp' },
    { name: 'M&M Protein Bar', cal: 333, protein: '18g', src: '../assets/photos/recipes/mm-protein-bar.webp' },
  ],
};
