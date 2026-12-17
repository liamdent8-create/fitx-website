# Putting the campaign pages on fitxstudio.com.au

For Liam. About 15 minutes of clicking. Free.

The goal: **fitxstudio.com.au/lockin**, **/signature** and **/online** show the new campaign pages, and every other page of fitxstudio.com.au keeps showing the current Square site, exactly as it does today. Email is not touched.

How it works: the web address moves from Square to Netlify. Netlify serves the three campaign pages itself and passes every other address through to the Square site behind the scenes (its own address is `fit-x-studio-108881.square.site`). This is set in `landing-pages/_redirects`.

## 1. Netlify (5 minutes)

1. Sign in at netlify.com (or sign up free with GitHub, using the account that owns `liamdent8-create/fitx-website`).
2. **Add new project → Import an existing project → GitHub →** `fitx-website`.
3. Settings: **Base directory** `landing-pages` · **Build command** leave empty · **Publish directory** `landing-pages`. Click **Deploy**.
4. **Project configuration → Change project name →** `fitx-pages`. The test address is now `https://fitx-pages.netlify.app`.
5. Tell Claude. Claude checks the test address: the campaign pages load, and the home page, timetable and shop pages pass through to Square correctly. **Nothing changes on the real address yet.**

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
