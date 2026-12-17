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
    signatureStudio: '{{SIGNATURE_STUDIO_URL}}',
    onlineApply: '{{ONLINE_APPLY_URL}}',
    signaturePrepay: '{{SIGNATURE_PREPAY_URL}}',
    igDm: '{{IG_DM_URL}}',
    terms: '{{TERMS_URL}}',
    privacy: '{{PRIVACY_URL}}',
    instagramStudio: 'https://www.instagram.com/fitx.studio.au/',
    instagramBrand: 'https://www.instagram.com/fitx.au/',
  },

  text: {
    lozAnswer: 'We have created a recipe book with your meals already tracked to remove the guesswork and help educate you with your tracking.',
    cancellationNotice: "Cancellation requires 4 weeks' notice.",
    replyTime: 'an hour',
  },

  // Recipe peek: add real photos from the recipe book here, e.g. { name: 'Butter Chicken', src: '../assets/photos/recipe-butter-chicken.webp' }
  recipes: [
    { name: 'Butter Chicken' }, { name: 'Hot Honey Beef Bowls' }, { name: 'Big Mac Burger Bowl' }, { name: 'Vodka Pasta' },
    { name: 'Tuscan Chicken Orzo' }, { name: 'Mongolian Beef Stir Fry' }, { name: 'Lamb Gyros' }, { name: 'Caesar Bagel' },
    { name: 'Salmon & Rice Bowl' }, { name: 'M&M Protein Bar' },
  ],
};
