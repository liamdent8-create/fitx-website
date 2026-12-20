/* The 8 Week Lock In: everything you might change lives here.
   Prices are the base numbers. Upfront prices, totals and savings are worked out
   from them (10% off the first 8 weeks), so change a price once and the page follows.
   Anything still in {{CURLY BRACES}} shows on the page in yellow until you fill it in. */
window.PAGE_CONFIG = {
  page: 'lockin',

  analytics: { metaPixelId: '{{META_PIXEL_ID}}', ga4Id: '{{GA4_ID}}' },

  // Early bird: true shows "$199 entry · Limited to the first 15 · Then $249".
  // false shows "Early bird closed. Entry is $249" and hides every $199 mention.
  earlyBirdOpen: true,

  // Doors close Sat 9 Jan 2027, 12pm Brisbane time (UTC+10, no daylight saving).
  // After this the countdown hides, the early bird closes and the buttons switch to the waitlist.
  deadline: '2027-01-09T12:00:00+10:00',

  prices: {
    signatureStudio: 120,
    signatureOnline: 80,
    premium: 75,
    strong: 45,
    lockInEntry: 249,
    earlyBirdEntry: 199,
    earlyBirdSpots: 15,
    prepayWeeks: 8,
    prepayDiscount: 0.1,
    minTermWeeks: 12,
  },

  dates: {
    doorsClose: 'Sat 9 Jan, 12pm',
    doorsCloseLong: 'Saturday 9 January, 12pm',
    starts: 'Mon 11 Jan',
    ends: 'Sun 7 Mar',
  },

  packages: {
    lockIn: 'The 8 Week Lock In',
    signature: 'FIT X Signature',
    signatureOnline: 'FIT X Signature Online',
    premium: 'FIT X Premium',
    strong: 'FIT X Strong',
  },

  links: {
    studioJoin: '{{STUDIO_JOIN_URL}}',
    signaturePrepay: 'https://square.link/u/1fUYj2Cx',
    signatureOnlinePrepay: 'https://square.link/u/BtfhfBee',
    onlineApply: '{{ONLINE_APPLY_URL}}',
    signatureStudio: 'https://go.mindbodyonline.com/book/app/pricing/bus_11kZh4WVKUToDUy62z/cntr_11kZh4WVKUToCyTtEP?mbo_src=contracts-page', // Signature in studio, weekly (Mindbody contract)
    signatureOnlineWeekly: 'https://square.link/u/jDQ6LgKf', // Signature Online, first week's payment
    challengeFee: 'https://square.link/u/e8gZpJ9G', // early bird $199. Swap for the $249 link when the early bird closes
    waitlist: '{{WAITLIST_URL}}',
    enquiryForm: 'https://form.jotform.com/263527753948068', // Jotform enquiry form
    igDm: 'https://ig.me/m/fitx.studio.au',
    terms: '{{TERMS_URL}}',
    privacy: '../privacy/',
    instagramStudio: 'https://www.instagram.com/fitx.studio.au/',
    instagramBrand: 'https://www.instagram.com/fitx.au/',
  },

  text: {
    scanLocation: 'Earlville',
    minTermOtherPlans: 'Premium 3 months. Strength, Pilates and Open Gym 6 months. Online plans 12 weeks',
    minAge: '16',
    replyTime: 'an hour',
  },

  // Hero headline, 3 short lines. To swap, copy one of the alternatives into headline.
  hero: {
    headline: ['TURN UP.', 'LOCK IN.', 'WIN.'],
    alternatives: [
      ["THE FITTEST WON'T WIN.", 'THE ONE WHO TURNS UP WILL.'],
      ["YOU DON'T HAVE TO BE", 'THE FITTEST', 'TO WIN.'],
      ['8 WEEKS.', '3 WINNERS.', 'LOCK IN.'],
    ],
  },

  // Prize cards: one prize per row, value on the right. Use a number for a value, or text for a placeholder.
  // "Pack valued at" is added up from the numbers below, so it stays right when you change an item.
  prizes: [
    {
      name: 'MOST LOCKED IN',
      who: 'Top of the leaderboard at the end of the 8 weeks. Classes, workouts, habits, steps and challenges all count.',
      cash: '$1,000',
      items: [
        ['Cash', 1000], ['3 months free training in the studio', 900], ['Pair of New Balance shoes', 220], ['ASN bundle', 200],
        ['FIT X apparel voucher', 200], ['10 meals from Macro Fuelled Cairns', 150], ["Annee's voucher", 100], ['Physio starter pack', 100],
        ['Maple Movement pack', 66], ['Deluxe hair treatment at Fallon Studio', 60], ['Fyne Line Studio voucher', 50],
      ],
    },
    {
      name: 'BIGGEST TRANSFORMATION',
      who: 'Your goal, your transformation: muscle, strength or fat loss.',
      cash: '$800',
      items: [
        ['Cash', 800], ['30 minute photoshoot with Orange Media', 350], ['1 month free training, studio or online', 300],
        ['FIT X apparel voucher', 150], ['ASN bundle', 150], ['Physio starter pack', 100], ['Maple Movement pack', 66],
        ['Deluxe hair treatment at Fallon Studio', 60], ['Fyne Line Studio voucher', 50], ["Muddy's voucher", 50],
      ],
    },
    {
      name: 'MOST IMPROVED',
      who: 'The biggest shift, in your head or your body.',
      cash: '$600',
      items: [
        ['Cash', 600], ['ASN bundle', 200], ['Physio starter pack', 100], ['Maple Movement pack', 66], ['Deluxe hair treatment at Fallon Studio', 60],
        ['Yeti water bottle', 60], ['Fyne Line Studio voucher', 50], ['FIT X apparel voucher', 50], ['Move by Lauren dance class', 25],
      ],
    },
  ],
};
