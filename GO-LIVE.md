# Going live on fitxstudio.com.au

The whole new site (Home, the $89 trial page, classes, timetable, FAQ, privacy, terms, plus /lockin, /signature and /online) is one Netlify project called **fitx-pages**.

**Test address (now):** https://fitx-pages.netlify.app
It's hidden from Google until launch (a `noindex` header in `public/_headers`).

## Where things are today (checked 21 Oct 2026, rechecked 20 Dec 2026)

| Record | Current value | What it does |
|---|---|---|
| Nameservers | `dns240.a.register.com`, `dns135.b.register.com`, `dns214.c.register.com`, `dns176.d.register.com` | DNS is managed at **Register.com** |
| `fitxstudio.com.au` A | `199.34.228.165` | The current Square Online site |
| `www` CNAME | `fitxstudio.com.au` | www follows the main address |
| `go.fitxstudio.com.au` A | `199.34.228.191` | A separate Square address. **Leave it alone.** |
| TXT | `google-site-verification=…` | Google verification. **Leave it alone.** |
| MX (5 records) | `aspmx.l.google.com` + `alt1`–`alt4` | **Lauren's Google Workspace email. Do not touch these.** |

## Who does what

| Step | Who | Time |
|---|---|---|
| 1. Lauren says the site is ready (see "Before you switch") | Lauren | |
| 2. Add fitxstudio.com.au to the Netlify project | Claude | Done 20 Dec (www as alias). Pre-launch noindex removed and live build deployed |
| 3. Change two records at Register.com | Liam | Done 20 Dec. Padlock issued, https forced, www redirects to fitxstudio.com.au |
| 4. Disconnect the domain in Square | Lauren or Liam | 2 min |
| 5. Remove the pre-launch `noindex`, redeploy, check every page, email test | Claude + Lauren | Done 21 Dec except the email test |

## Before you switch

1. Lauren has gone through the test address and is happy with it.
2. The $89 trial is in the contract and fee schedule (OPEN-ITEMS #1).
3. The yellow boxes are dealt with, or Lauren agrees they can stay hidden for launch (the live build hides them).
4. The landing page buttons have their real links (landing-pages/GO-LIVE.md).

## 3. Register.com (Liam)

1. Sign in at register.com → your domain → **DNS / Advanced technical settings** (the name varies).
2. Edit the **A record** for `fitxstudio.com.au` (shown as `@` or blank): change `199.34.228.165` to **`75.2.60.5`** (Netlify).
3. Edit the **www CNAME**: change `fitxstudio.com.au` to **`fitx-pages.netlify.app`**.
4. **Leave every MX record and any TXT records (Google verification, SPF) exactly as they are.**
5. Save. Usually shows within an hour (can take up to 48).

Claude confirms the Netlify IP when doing step 2, in case Netlify shows a different one.

## 4. Square (no edits needed before the switch)

Square doesn't need any changes for the new site to work. Straight after the switch:

1. Square Dashboard → **Online → Website → Domains** → **disconnect** `fitxstudio.com.au`.
   Why: while the domain is connected, Square sends every visitor of its own address (`fit-x-studio-108881.square.site`) to fitxstudio.com.au. Once disconnected, the Square shop still works at that address if you want to keep it.
2. If nothing is still sold through the Square shop, unpublish the Square site. Cancel any paid Square Online plan only after the new site has been working for a few days.

The old Square addresses (/memberships, /class-options-and-timetable, /other-services, /shop/…) already redirect to the matching new pages (`public/_redirects`).

## 5. Finish (Claude)

1. Delete the pre-launch block in `public/_headers` and the three blocks in `landing-pages/_headers`, rebuild with `CONTEXT=production` (hides the yellow boxes), redeploy.
2. Check https://fitxstudio.com.au and www both load with the padlock, every page returns 200, old Square links redirect.
3. Lauren sends a test email to `lauren@fitxstudio.com.au` to confirm email still works.

## How Claude deploys

`HIDE_TODOS=1 npm run build` (or `CONTEXT=production`), zip `dist/`, POST it to the Netlify deploys API for site `e0c4b5f8-80e2-49e8-a865-5ca5c69178fb`. The build copies the landing pages into `dist/` (`scripts/add-landing-pages.mjs`).

## If something goes wrong

Put the A record back to `199.34.228.165` and the www CNAME back to `fitxstudio.com.au`, and reconnect the domain in Square. The old Square site comes straight back. Email is never affected as long as the MX records weren't changed.
