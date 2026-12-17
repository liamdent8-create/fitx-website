/* FIT X Online Coaching: everything you might change lives here.
   Prices are the base numbers. Upfront prices and savings are worked out from them.
   Anything still in {{CURLY BRACES}} shows on the page in yellow until you fill it in. */
window.PAGE_CONFIG = {
  page: 'online',

  analytics: { metaPixelId: '{{META_PIXEL_ID}}', ga4Id: '{{GA4_ID}}' },

  // The Lock In band and Lock In lines show until doors close: Sun 10 Jan 2027, 8pm Brisbane time.
  deadline: '2027-01-10T20:00:00+10:00',
  earlyBirdOpen: true,

  // The Bonuses section hides after this moment. Use the format 2026-12-31T23:59:00+10:00
  bonusDeadline: '{{BONUS_DEADLINE}}',

  prices: {
    signatureOnline: 80,
    strong: 45,
    fuel: 60,
    lockInEntry: 249,
    earlyBirdEntry: 199,
    earlyBirdSpots: 15,
    prepayWeeks: 8,
    prepayDiscount: 0.1,
    minTermWeeks: 12,
  },

  dates: {
    doorsClose: 'Sun 10 Jan',
    lockInStarts: 'Mon 11 Jan',
  },

  packages: {
    signatureOnline: 'FIT X Signature Online',
    strong: 'FIT X Strong',
    fuel: 'FIT X Fuel',
  },

  links: {
    onlineApply: '{{ONLINE_APPLY_URL}}',
    signatureOnlinePrepay: '{{SIGNATURE_ONLINE_PREPAY_URL}}',
    lockIn: '../lockin/index.html', // change to /lockin once the pages are hosted
    igDm: '{{IG_DM_URL}}',
    terms: '{{TERMS_URL}}',
    privacy: '{{PRIVACY_URL}}',
    instagramStudio: 'https://www.instagram.com/fitx.studio.au/',
    instagramBrand: 'https://www.instagram.com/fitx.au/',
  },

  text: {
    setupTime: '{{SETUP_TIME}}',
    newBlockEvery: '{{NEW_BLOCK_EVERY_X_WEEKS}}',
    minTermStrongFuel: '{{MIN_TERM_STRONG_FUEL}}',
    cancellationNotice: '{{CANCELLATION_NOTICE}}',
    replyTime: '{{REPLY_TIME}}',
  },

  // Results slider: any number of slides. Only real results with consent, no before/after photos.
  // A result card: { name: 'Sam', quote: '…', result: '…', photo: '../assets/photos/….webp', alt: '…' }
  // A screenshot:  { screenshot: '../assets/photos/….webp', alt: 'Check-in message from …' }
  slides: [
    { placeholder: '{{RESULT_SLIDE_1}}' }, { placeholder: '{{RESULT_SLIDE_2}}' }, { placeholder: '{{RESULT_SLIDE_3}}' },
    { placeholder: '{{RESULT_SLIDE_4}}' }, { placeholder: '{{RESULT_SLIDE_5}}' }, { placeholder: '{{RESULT_SLIDE_6}}' },
  ],
};
