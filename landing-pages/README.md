# FIT X landing pages

Three standalone campaign pages, plain HTML, CSS and a little JavaScript. They are separate from the Astro site, so they can be hosted anywhere. **None of them are live yet.**

| Folder | Page | Colours |
|---|---|---|
| `lockin/` | The 8-Week Lock In | cherry red |
| `signature/` | FIT X Signature | pink, red, cream |
| `online/` | FIT X Online Coaching | black, white, neon blue (plus a cherry Lock In band) |

Shared files: `base.css` (layout and components), `shared.js` (prices, toggles, countdown, router, slider, sticky bar and tracking) and `assets/` (the official logo files and the real FIT X photos).

## Changing things

Everything you might change is in each page's **`config.js`**: prices, dates, links, package names and small bits of text.

- Change a weekly price once, and the page works out the upfront price, the totals and the savings itself.
- `earlyBirdOpen: false` hides every $199 and shows "Early bird closed. Entry is $249".
- `deadline` is when doors close. After it, the countdown, the early bird and the Lock In sections hide, and the Lock In buttons switch to the waitlist.
- `bonusDeadline` (online page) hides the Bonuses section.
- Anything still written as `{{LIKE_THIS}}` shows on the page in yellow until it's filled in.

## Previewing

Open a page through any local web server (for example `python3 -m http.server` in this folder). You can add these to the address:

- `?earlybird=closed` shows the page with the early bird turned off.
- `?now=2027-01-11T09:00` shows the page as it will look at that date and time.
- `?debug` logs tracking events in the browser console.

## Tracking

Meta Pixel and GA4 load once the real IDs replace `{{META_PIXEL_ID}}` and `{{GA4_ID}}` in config.js. Every button sends one click event, named page_section_button (for example `lockin_router_member_add_lock_in`).
