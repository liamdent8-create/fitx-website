# Putting the campaign pages on fitxstudio.com.au

For Liam. About 15 minutes of clicking. Free.

The goal: **fitxstudio.com.au/lockin**, **/signature** and **/online** show the new campaign pages, and every other page of fitxstudio.com.au keeps showing the current Square site, exactly as it does today. Email is not touched.

How it works: the web address moves from Square to Netlify. Netlify serves the three campaign pages itself and passes every other address through to the Square site behind the scenes (its own address is `fit-x-studio-108881.square.site`). This is set in `landing-pages/_redirects`.

## 1. Netlify (done 17 Dec)

Claude created the Netlify project **fitx-pages** with Liam's access token and uploaded the pages. Test address: `https://fitx-pages.netlify.app`. To upload changes later, ask Claude (it zips `landing-pages/` and sends it to Netlify), or drag the `landing-pages` folder onto the project's **Deploys** page in Netlify.

New Netlify accounts switch on **Netlify login protection**, which hides the site behind a Netlify sign-in. It has to be off for the public: **fitx-pages → Project configuration → Access & security → Visitor access → Netlify login protection → Disable**.

## 2. Connect fitxstudio.com.au (only after Claude and Lauren say go)

The button links on the pages need to be filled in first, or visitors will see empty buttons.

1. In Netlify: **Domain management → Add a domain →** `fitxstudio.com.au`. Netlify adds `www.fitxstudio.com.au` too. When it offers Netlify DNS, **skip it** (keep DNS at Register.com).
2. Sign in at register.com → the domain → DNS settings. Change only two records:
   - `fitxstudio.com.au` (shown as `@` or blank) **A record**: `199.34.228.165` → the IP Netlify shows (usually `75.2.60.5`)
   - `www` **CNAME**: `fitxstudio.com.au` → `fitx-pages.netlify.app`
3. **Leave every MX and TXT record exactly as it is** (that's Lauren's Google email).
4. Within about an hour: Netlify shows green ticks and turns on HTTPS by itself.

## Undo

Put the A record back to `199.34.228.165` and the www CNAME back to `fitxstudio.com.au`. The Square site is back exactly as before.

## Later

When the new main site is ready, the same Netlify project can switch to the full site (see `/GO-LIVE.md`), and the campaign pages come with it.
