# Putting the campaign pages live

> **Update 17 Dec:** the landing pages are now part of the whole new site, built and deployed together (see GO-LIVE.md in the main folder). Once fitxstudio.com.au points at Netlify they live at fitxstudio.com.au/lockin/, /signature/ and /online/. Options A and B below are no longer needed.

The Lock In, Signature and Online pages are on Netlify (project **fitx-pages**, set up 17 Dec):

- https://fitx-pages.netlify.app/lockin/
- https://fitx-pages.netlify.app/signature/
- https://fitx-pages.netlify.app/online/

Anything else on that address sends visitors to www.fitxstudio.com.au. Search engines are told not to list the pages until launch (`_headers`). To upload changes, ask Claude (it zips `landing-pages/` and sends it to Netlify with the saved access token).

## Why not fitxstudio.com.au/lockin straight away

fitxstudio.com.au points at Square, and Square Online can't hold these pages or redirect a page to another website (its redirects only go to its own pages). Passing Square through Netlify was tested on 17 Dec and doesn't work: the Square site sends every visitor back to www.fitxstudio.com.au, which would loop forever once the address points at Netlify.

So the exact address fitxstudio.com.au/lockin needs the whole website off Square, either by launching the new FIT X site (see `/GO-LIVE.md`, with the open items cleared) or by detaching the domain in Square, which risks the Square shop and checkout.

## Option A: go.fitxstudio.com.au (same domain, Square untouched)

1. Claude adds `go.fitxstudio.com.au` to the Netlify project.
2. Liam signs in at register.com → the domain → DNS settings, and **adds one record** (doesn't change any):
   - Type **CNAME**, host **go**, points to **fitx-pages.netlify.app**
3. Within about an hour the pages are at go.fitxstudio.com.au/lockin, /signature and /online, with HTTPS. Everything else (the Square site, email) is untouched.

Undo: delete that one CNAME record.

When the new main site launches on Netlify, fitxstudio.com.au/lockin will work too, and go.fitxstudio.com.au can redirect there so old links keep working.

## Before launch

- The button links in each page's `config.js` (join, pay, waitlist, Instagram DM) must be filled in, or the buttons go nowhere.
- Delete the `X-Robots-Tag` blocks in `_headers` so Google can list the pages.
