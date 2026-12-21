/* FIT X Online Coaching: everything you might change lives here.
   Prices are the base numbers. Upfront prices and savings are worked out from them.
   Anything still in {{CURLY BRACES}} shows on the page in yellow until you fill it in. */
window.PAGE_CONFIG = {
  page: 'online',

  analytics: { metaPixelId: '{{META_PIXEL_ID}}', ga4Id: '{{GA4_ID}}' },

  // The Lock In band shows until doors close: Sat 9 Jan 2027, 12pm Brisbane time.
  deadline: '2027-01-09T12:00:00+10:00',
  earlyBirdOpen: true,

  // The Bonuses section hides after this moment. Use the format 2026-12-31T23:59:00+10:00
  bonusDeadline: '2027-01-01T00:00:00+10:00',

  prices: {
    signatureOnline: 80,
    strong: 45,
    fuel: 60,
    lockInEntry: 249,
    earlyBirdEntry: 199,
    earlyBirdSpots: 15,
    prepayWeeks: 8,
    prepayDiscount: 0.1,
    minTermWeeks: 8,
  },

  dates: {
    doorsClose: 'Sat 9 Jan, 12pm',
    lockInStarts: 'Mon 11 Jan',
  },

  packages: {
    signatureOnline: 'FIT X Signature Online',
    strong: 'FIT X Strong',
    fuel: 'FIT X Fuel',
  },

  links: {
    onlineApply: 'https://form.jotform.com/263527753948068',
    signatureOnlinePrepay: 'https://square.link/u/BtfhfBee',
    signatureOnlineWeekly: 'https://square.link/u/jDQ6LgKf', // first week's payment
    lockIn: '../lockin/index.html', // works on the preview and on fitxstudio.com.au
    igDm: 'https://ig.me/m/fitx.au',
    terms: '../lockin/terms/',
    privacy: '../privacy/',
    instagramStudio: 'https://www.instagram.com/fitx.studio.au/',
    instagramBrand: 'https://www.instagram.com/fitx.au/',
  },

  text: {
    setupTime: 'New clients start every Monday.',
    newBlockStrong: 'A new training block every 6 weeks',
    newBlockSignature: 'A new training block every 4 weeks',
    minTerm: '8 week minimum on Signature Online, 12 weeks on Strong and Fuel',
    cancellationNotice: "Cancellation requires 4 weeks' notice.",
    replyTime: 'an hour',
  },

  // Results slider: any number of slides. Only real results with consent, no before/after photos.
  // A quote card:  { name: 'Client of Coach Loz', quote: '…' } (add result: '…' for a headline, photo + alt for a photo)
  // A screenshot:  { screenshot: '../assets/photos/….webp', alt: 'Check-in message from …' }
  slides: [
    { name: 'Client of Coach Loz', quote: "Loz is truly one of the best coaches I've ever worked with. She is so knowledgeable, truly personalised her programmes for your goals (and if you put in the work you GET the results you want!) and has the most amazing energy. With Loz I've achieved more than I ever thought possible with strength, physique and mindset / confidence." },
    { name: 'Client of Coach Loz', quote: "Choosing Lauren as my personal trainer was the best decision I ever made. She goes above and beyond to tailor workouts to your specific goals and abilities. Her personalised approach, deep knowledge, and unwavering support have made a huge difference in my fitness journey. She pushes me to reach my full potential while making sure I stay motivated and confident along the way. She genuinely cares about her clients' success, and it shows in every session." },
    { name: 'FIT X Studio member', quote: "Thoroughly enjoyed my first class today. I felt very welcomed and supported for someone who is a little bit older. It was amazing, thank you." },
  ],
};
