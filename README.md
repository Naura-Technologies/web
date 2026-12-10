# Naura website

The public website for Naura: home, services, security, about, contact, terms and privacy.
Built with **React + Vite + TypeScript** and React Router. No backend.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check and build to dist/
npm run preview   # serve the built site
npm run lint
```

## Before you publish

Everything you'll edit is in **`src/site.ts`**:

- **Emails:** replace `@yourdomain.com` with real inboxes. Partners will email them.
- **`company`:** set the registered name and RC number once CAC is done.
- **`partnerBank`:** set it once the bank partner contract is signed. Until then the site says "a partner bank licensed by the CBN".

**Terms and Privacy** (`src/pages/Legal.tsx`) are plain-language pre-launch versions. A Nigerian fintech lawyer must review them before launch.

## Deploy on Vercel

1. Push this folder to its own GitHub repo.
2. In Vercel: **Add New → Project**, import the repo. It detects Vite automatically (build `npm run build`, output `dist`).
3. Deploy. You get a `*.vercel.app` link straight away. Add your own domain under **Settings → Domains**.

`vercel.json` sends every path to `index.html`, so links like `/terms` work when opened directly.

## Content rules

- **Official tone.** This is a financial services site.
- **No roasts or voice features on the site.** That part of the product stays private until launch.
- **Never call Naura a bank.** Keep the disclosure in the footer.
- **App Store and Google Play buttons are "Coming soon".** They use the Apple and Google Play logos from [Simple Icons](https://simpleicons.org) (icon data CC0; the logos are Apple's and Google's trademarks).
  - **On launch day,** replace them in `src/components/Layout.tsx` with the **official badges**, linking to the live listings: [Apple's App Store badges](https://developer.apple.com/app-store/marketing/guidelines/) and [Google Play's badges](https://play.google.com/intl/en_us/badges/). The stores only allow their badges for apps that are available.
- **Fonts:** Sora for headings and Plus Jakarta Sans for body text, both from Google Fonts.

Photos in `public/img` are from Pexels (free licence). See `public/img/CREDITS.md`.
