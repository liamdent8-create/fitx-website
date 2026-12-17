/* The 8-Week Lock In: everything you might change lives here.
   Prices are the base numbers. Upfront prices, totals and savings are worked out
   from them (10% off the first 8 weeks), so change a price once and the page follows.
   Anything still in {{CURLY BRACES}} shows on the page in yellow until you fill it in. */
window.PAGE_CONFIG = {
  page: 'lockin',

  analytics: { metaPixelId: '{{META_PIXEL_ID}}', ga4Id: '{{GA4_ID}}' },

  // Early bird: true shows "$199 entry · Limited to the first 15 · Then $249".
  // false shows "Early bird closed. Entry is $249" and hides every $199 mention.
  earlyBirdOpen: true,

  // Doors close Sun 10 Jan 2027, 8pm Brisbane time (UTC+10, no daylight saving).
  // After this the countdown hides and the buttons switch to the waitlist.
  deadline: '2027-01-10T20:00:00+10:00',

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
    doorsClose: 'Sun 10 Jan, 8pm',
    doorsCloseLong: 'Sunday 10 January, 8pm',
    starts: 'Mon 11 Jan',
    ends: 'Sun 7 Mar',
    week0: '{{WEEK0_DATES}}',
    block2: '{{BLOCK2_DATE}}',
    finale: '{{FINALE_DATE}}',
  },

  packages: {
    lockIn: 'The 8-Week Lock In',
    signature: 'FIT X Signature',
    signatureOnline: 'FIT X Signature Online',
    premium: 'FIT X Premium',
    strong: 'FIT X Strong',
  },

  links: {
    studioJoin: '{{STUDIO_JOIN_URL}}',
    signaturePrepay: '{{SIGNATURE_PREPAY_URL}}',
    signatureOnlinePrepay: '{{SIGNATURE_ONLINE_PREPAY_URL}}',
    onlineApply: '{{ONLINE_APPLY_URL}}',
    signatureUpgrade: '{{SIGNATURE_UPGRADE_URL}}',
    signatureOnlineUpgrade: '{{SIGNATURE_ONLINE_UPGRADE_URL}}',
    challengeFee: '{{CHALLENGE_FEE_URL}}',
    waitlist: '{{WAITLIST_URL}}',
    igDm: '{{IG_DM_URL}}',
    terms: '{{TERMS_URL}}',
    privacy: '{{PRIVACY_URL}}',
    instagramStudio: 'https://www.instagram.com/fitx.studio.au/',
    instagramBrand: 'https://www.instagram.com/fitx.au/',
  },

  text: {
    scanLocation: '{{SCAN_LOCATION}}',
    minTermOtherPlans: '{{MIN_TERM_OTHER_PLANS}}',
    minAge: '{{MIN_AGE}}',
    replyTime: '{{REPLY_TIME}}',
    points: { workout: '{{PTS}}', steps: '{{PTS}}', habits: '{{PTS}}', challenge: '{{PTS}}' },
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
  prizes: [
    {
      name: 'MOST LOCKED IN',
      who: 'Top of the leaderboard at the end of the 8 weeks. Classes, workouts, habits, steps and challenges all count.',
      cash: '$1,000',
      packValue: 'Pack valued at $2,796',
      items: [
        ['Cash', 1000], ['3 months free in-studio training', 900], ['New Balance pair', 220], ['ASN bundle', 200],
        ['FIT X apparel voucher', 200], ["Annee's voucher", 100], ['Maple Movement pack', 66], ['Deluxe hair treatment', 60],
        ['Fyne Line Studio voucher', 50], ['10 meals from Macro Fuelled Cairns', '{{VALUE}}'], ['Physio starter pack', '{{VALUE}}'],
      ],
    },
    {
      name: 'BIGGEST TRANSFORMATION',
      who: 'Your goal, your transformation: muscle, toning, strength or fat loss.',
      cash: '$800',
      packValue: 'Pack valued at $1,976',
      items: [
        ['Cash', 800], ['30-min photoshoot with Orange Media', 350], ['1 month free training, studio or online', 300],
        ['FIT X apparel voucher', 150], ['ASN bundle', 150], ['Maple Movement pack', 66], ['Deluxe hair treatment', 60],
        ['Fyne Line Studio voucher', 50], ["Muddy's voucher", 50], ['Physio starter pack', '{{VALUE}}'],
      ],
    },
    {
      name: 'MOST IMPROVED',
      who: 'The biggest shift, in your head or your body.',
      cash: '$600',
      packValue: 'Pack valued at $1,100 {{CONFIRM: items add to $1,111}}',
      items: [
        ['Cash', 600], ['ASN bundle', 200], ['Maple Movement pack', 66], ['Deluxe hair treatment', 60], ['Yeti bottle', 60],
        ['Fyne Line Studio voucher', 50], ['FIT X apparel voucher', 50], ['Move by Lauren dance class', 25], ['Physio starter pack', '{{VALUE}}'],
      ],
    },
  ],
};
