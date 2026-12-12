# Naura roadmap to MVP

This is the plan we follow, one phase at a time. It turns the PRD (`App_PRD_and_Building_Plan.pdf`, section 9.3) into a checklist, adjusted for where the build actually is today.

**Rules for using this file**

- Work on one phase at a time. A phase is done only when every item in its **Exit criteria** is true.
- Tick boxes (`- [x]`) as items finish, and add the date next to big ones.
- Anything tagged **[CAC]** cannot start until the company is registered with the Corporate Affairs Commission.
- New ideas go to the **Parking lot** at the bottom, not into the current phase.
- This is not legal advice. A Nigerian fintech lawyer confirms the structure, wording and every partner contract before launch (PRD, page 1).

**What "MVP" means here:** Release 1 (R1) running with real money in a **closed beta of a few hundred Lagos users**. R1 covers:

- **Account:** sign-up, KYC and an account number from a licensed partner.
- **Moving money:** send and receive.
- **Bills:** airtime, data, electricity and cable.
- **Roasts:** opt-in, with the safety rules.
- **Support:** a back office for disputes and reviews.

Gift cards, crypto funding and betting are R2, after the MVP (PRD section 2).

---

## When you need CAC (the short answer)

**Register now, in Phase 0, week 1.** It is on the critical path. The design and app work can continue without it, but nothing *real* can happen until you have it:

| Blocked until CAC is done | Why |
|---|---|
| Corporate bank account | Banks need the RC number and the CAC documents to open it. |
| BaaS partner contract and **production** keys (Anchor or the backup) | Partner KYB (business verification) asks for CAC documents, directors' details and BVNs. Sandboxes often only need a sign-up, so build against sandboxes first. |
| Bills, KYC and SMS providers in production (VTpass, Smile ID or Dojah, SMS aggregator) | Each one runs KYB before it issues live keys. |
| Tax ID | Since 1 January 2026 the CAC RC number works as the company's Tax ID with the Nigeria Revenue Service (NRS, formerly FIRS). |
| Apple and Google developer accounts as a company | Both need a **D-U-N-S number**, which needs a registered legal entity. Without it the app is listed under your personal name. |
| Trademark filing in the company's name | The applicant should be the company that owns the brand. |
| NDPC registration (data protection) | You register as the company that controls the data. |
| Signing contracts with counsel, contractors and partners | Contracts should be signed by the company, not by you personally. |

**What is NOT blocked** (keep going while CAC is processing):

- The mobile app on mock data
- The backend code
- Provider sandboxes
- Design and the roast templates
- Choosing a name and checking it's free

**What to register:** a **private company limited by shares (LTD)**, not a Business Name. Partners and banks expect an LTD. Under CAMA 2020 one person can be the sole director and shareholder. Ask counsel how much share capital to declare, because some partners look at it.

**Timeline:** about 1 to 2 weeks if the name is clear. The name check itself takes a few hours. Fees run from about ₦10,000 (statutory) to ₦70,000 (all-in through an agent). Check the current fee on the portal.

---

## Phase 0: Company and foundation

**Timing:** weeks 0 to 6. **Status:** not started.

**Goal:** a registered company, a cleared name, a partner path agreed in writing, and sandboxes working.

### Name and brand
- [ ] Shortlist 3 names, with "Naura" as the working name.
- [ ] CAC name availability check on the [CAC registration portal](https://icrp.cac.gov.ng).
- [ ] Trademark search (classes 36 for financial services and 9 for apps) at [IPONigeria](https://iponigeria.com).
- [ ] Domain check: `.ng` / `.com.ng` through [NiRA](https://nira.org.ng), plus `.com`.
- [ ] Social handles: X, Instagram, TikTok and WhatsApp Business.
- [ ] App store name check: search both stores for clashes.
- [ ] Pick the name. Then lock the palette (Forest & Lime) and the logo.

### Company **(do this first)**

Planned structure: **G2I Group Limited** is the parent company, which you own. It owns 100% of the operating company that runs Naura. The operating company signs the partner contracts, and the app is listed under its name.

- [ ] Decide with counsel: register both companies now, or only the operating company now and add G2I Group later. See the trade-offs in the chat notes, 6 December 2026.
- [ ] CAC name check for the parent company. CAC may ask for consent before a name can include "Group". Submit the names in this order:
  1. **Ghetto 2 International (G2I) Group Limited**
  2. **Ghetto 2 International Group Limited**
  3. **G2I Group Limited**
- [ ] CAC name check for the operating company, e.g. **Naura Technologies Limited**.
- [ ] Register the **LTD**(s) at [CAC (ICRP)](https://icrp.cac.gov.ng). Keep the certificate, status report and memorandum and articles (MEMART).
- [ ] Record G2I Group as the operating company's shareholder. Record yourself as the person with significant control.
- [ ] Confirm the Tax ID works with the RC number on the [NRS](https://www.nrs.gov.ng) or JTB Tax ID portal.
- [ ] **[CAC]** Open a corporate bank account.
- [ ] **[CAC]** Get a D-U-N-S number via [Apple's D-U-N-S lookup](https://developer.apple.com/enroll/duns-lookup/). It's free and takes up to about 5 working days.
- [ ] **[CAC]** File the trademark at [IPONigeria](https://iponigeria.com).
- [ ] **[CAC]** Business email on your domain.

### People and advice
- [ ] Engage a Nigerian **fintech lawyer**. Get the legal structure memo: what we can say, and which partner holds the funds.
- [ ] Name a **compliance lead** (part-time is fine to start) and a **DPO** (can be external).
- [ ] Ask counsel about **SCUML** (anti-money-laundering registration with the [Special Control Unit against Money Laundering](https://scuml.org)). Some banks and partners ask for it.

### Partners
Start this in week 1, because it is the slowest part (PRD 9.3).

- [ ] Open sandbox accounts:
  - BaaS: [Anchor](https://getanchor.co), plus one backup for the bake-off
  - Bills: [VTpass](https://www.vtpass.com), with [Flutterwave bills](https://developer.flutterwave.com/docs/bill-payments) as backup
  - KYC: [Smile ID](https://usesmileid.com) and [Dojah](https://dojah.io)
- [ ] Send every provider the 8 questions in PRD 7.1. Score the answers with the PRD 7.2 scorecard.
- [ ] Ask the BaaS partner for their **KYB document list** and start it as soon as CAC is done.
- [ ] **[CAC]** Pick the primary BaaS partner and get the **partner path in writing** (term sheet or contract).

### Tech decisions
- [x] Mobile stack: **React Native + Expo** (this repo).
- [x] Backend: NestJS + PostgreSQL + Redis (PRD 9.1). Repo created at `naura/backend` (11 Dec 2026): Prisma 7 schema (switched from Drizzle the same day), double-entry ledger with holds, append-only and balance guards in the database, 13 tests. Redis/BullMQ comes in Phase 3.
- [ ] Hosting that keeps ledger, transaction and KYC data **in Nigeria** (PRD section 5, data localisation from 1 January 2027).
- [ ] Threat model, one page: what can go wrong with money, accounts and data.

**Exit criteria**
- [ ] The company is registered: you have the RC number and the bank account.
- [ ] The name is cleared and the trademark is filed.
- [ ] The partner path is agreed in writing.
- [ ] Sandbox calls work for BaaS, bills and KYC.
- [ ] You have the legal structure memo from counsel.

---

## Phase 1: Finish the app on mock data

**Timing:** in parallel with Phase 0. **Status:** in progress.

**Goal:** every R1 screen exists and works end to end on mock data, so the backend only has to "plug in". No CAC needed.

**Done**
- [x] Welcome carousel, sign-up (phone, OTP, password, PIN, Face ID), sign-in, unlock and sign-out.
- [x] Home: balance, month stats, quick actions, recent activity.
- [x] Send money: name enquiry, scam check, review, PIN or Face ID, then statuses: success, failed, pending, unknown.
- [x] Shareable receipt with the roast toggle and the hide-recipient option.
- [x] Transaction history: search, filter, sort, totals.
- [x] Voice engine: Plain, Playful and Full Wahala, with the safety rules.
- [x] Light and dark mode, and the Forest & Lime brand.

**Still to build**
- [x] **KYC screens** (simulated on mock data, 7 Dec 2026):
  - BVN or NIN entry
  - Selfie liveness (placeholder)
  - Tier and limits
  - Failure paths: mismatch, duplicate BVN, timeout (PRD 3.1)
- [x] **Consent screens** (7 Dec 2026, draft wording): terms, privacy, roasts and marketing. Each consent is versioned and timestamped (PRD 3.1).
- [x] **Account number screen** (9 Dec 2026): copy, share, and "fund your account" (PRD 3.3). Crypto and gift cards are listed as "Soon".
- [x] **Bills flow** (9 Dec 2026, sample prices):
  - Category, then biller, then customer ID, then validate, then pay
  - Statuses
  - Token for prepaid electricity
  - Saved billers (PRD 3.5)
- [x] **Beneficiaries** (9 Dec 2026): saved list and nickname. Saved automatically after a successful transfer.
- [x] **Limits and fees** (9 Dec 2026): shown before confirming (PRD 3.2).
- [x] **Notifications** (9 Dec 2026). Push tokens come with the backend and a development build:
  - Credit alerts (in-app)
  - Push permission prompt
  - Quiet hours setting
- [x] **Statements** (9 Dec 2026): downloadable PDF. Generated on the phone for now; the server should generate and sign them in production.
- [x] **Support** (9 Dec 2026). In-app chat is still to come:
  - Help centre
  - Report a scam
  - Dispute a transaction (PRD 3.9)
- [x] **Offline and error states** (9 Dec 2026): app-wide offline banner, retry states on Home and lists (PRD 4).
- [x] **More voice** (9 Dec 2026): roasts for money coming in and for the Home balance, each with its own switch. Low balances stay warm, never mocking.
- [ ] An Android pass on a low-end device.

**Exit criteria**
- [ ] A tester can walk through every R1 journey on mock data with no dead ends.
- [ ] `npm run typecheck && npm run lint && npm test` pass.

---

## Phase 2: Backend core

**Timing:** R1 sprints 1 to 2, about 4 weeks.

**Goal:** a test user signs up and gets an account number from the partner **sandbox**.

- [x] Auth: OTP, device binding, sessions and attempt limits (PRD 6.3), 11 Dec 2026. Real SMS provider and the server-side transaction PIN come with Phase 3. App changes for the live API: `backend/docs/mobile-contract.md`.
- [ ] KYC integration with the sandbox: BVN or NIN, liveness, tiers.
  - Built on a fake provider (12 Dec 2026): `/v1/kyc/*`, tiers 0-2, review, duplicate-ID check, attempt limits; the full BVN/NIN is never stored. Swap in Smile ID or Dojah when the sandbox keys arrive.
- [ ] Account creation against the BaaS sandbox.
  - Built on a fake partner (12 Dec 2026): tier 1 opens the account and its ledger wallet in one transaction; `/v1/account`. Swap in Anchor when the sandbox keys arrive.
- [ ] **Double-entry ledger** in kobo: append-only, with holds (PRD 6.4).
- [ ] OpenAPI contract, with a typed client generated for the app.
- [ ] Swap `src/api/mock.ts` for the real API behind `src/api/endpoints.ts`. Screens don't change.
  - Sign-up, sign-in, Face ID and sign-out are live (12 Dec 2026): `EXPO_PUBLIC_API_MODE=auth`. The rest follows as each backend part lands.
- [ ] Admin console skeleton: login, roles, audit log.
- [ ] CI/CD (GitHub Actions) and a staging environment.
- [ ] **EAS development build** for the team. Expo Go can't run the native modules we'll need.

**Exit criteria:** a test user can sign up in the app and receive a **sandbox** account number.

---

## Phase 3: Moving money

**Timing:** R1 sprints 3 to 4, about 4 weeks.

**Goal:** end-to-end transfers in the sandbox, with reconciliation.

- [ ] Transfers out:
  - Name enquiry
  - Idempotency key
  - The state machine: created, pending, success, failed, unknown, reversed
  - Requery before any retry
- [ ] Transfers in: webhooks (signature-checked, de-duplicated, order-tolerant), plus a suspense account.
- [ ] Beneficiaries, with first-seen time feeding the scam rules.
- [ ] Reconciliation v1: the daily job, and a break opens a case.
- [ ] Push notifications (Firebase / Expo push) and SMS OTP.
- [ ] Receipts from real data.

**Exit criteria:** transfers work end to end in the sandbox, and reconciliation stays clean.

---

## Phase 4: Bills, risk and back office

**Timing:** R1 sprints 5 to 6, about 4 weeks.

- [ ] Bills: a primary and a backup adapter behind one interface.
  - The hold, then capture or release.
  - Token retrieval for prepaid electricity.
- [ ] Risk rules and scam alerts:
  - New beneficiary late at night
  - Unusual amount
  - Rapid repeats
  - Name mismatch
- [ ] Limits engine by KYC tier. Limits live in config, not code.
- [ ] Back office:
  - KYC review queue
  - Transaction search and timeline
  - Manual requery
  - Disputes
  - Maker-checker for refunds and limit changes

**Exit criteria:** bills and scam alerts work, and the back office is usable by support.

---

## Phase 5: Roast engine v1

**Timing:** R1 sprint 7, about 2 weeks.

- [ ] Triggers:
  - Overspend against the user's own average
  - Low balance
  - Fast spending
  - Salary landed
  - Bill due
- [ ] Eligibility checks: opt-in, tone level, frequency cap, quiet hours, sensitive-topic block.
- [ ] A template library approved by native-speaker writers (Nigerian English and Pidgin).
- [ ] Model gateway, offline generation only, plus the safety filters (PRD 8.1 and 8.3).
- [ ] A consent record for roasts, plus an opt-out that takes effect immediately.

**Exit criteria:** the roast safety tests pass. That means the banned-topic suite, number accuracy, and the red-team prompts.

---

## Phase 6: Hardening and beta readiness

**Timing:** R1 sprint 8, about 2 weeks.

Most of this needs the company in place: **[CAC]** for everything that touches production.

- [ ] **[CAC]** Partner contract signed, with **production keys** for BaaS, bills, KYC and SMS.
- [ ] **[CAC]** Register with the NDPC (data protection) at the [NDPC portal](https://ndpc.gov.ng). Confirm the current fee and deadline there.
- [ ] DPIA (data protection impact assessment), especially for roasts.
- [ ] Terms of service and privacy policy, approved by counsel. Wording rules:
  - Never call us a bank.
  - Only use NDIC wording once it's confirmed.
- [ ] External **pen test** with no critical findings.
- [ ] Load test at salary-day peaks.
- [ ] Runbooks, on-call, and kill switches tested.
- [ ] Reconciliation clean for **14 days in a row** in staging.
- [ ] Support and disputes staffed.
- [ ] **[CAC]** Apple Developer Program as an organisation via [Apple enrolment](https://developer.apple.com/programs/enroll/) ($99 a year). Beta goes out through TestFlight.
- [ ] **[CAC]** Google Play Console as an organisation via [Play Console sign-up](https://play.google.com/console/signup) ($25 one-off). Beta goes out on the closed testing track.
- [ ] Production builds through EAS: `npx eas-cli@latest build --profile production`.

**Exit criteria:** the beta gate in PRD 9.5 is met.

---

## Phase 7: Closed beta (the MVP)

**Timing:** weeks 22 to 26, about 4 weeks.

- [ ] Invite a few hundred Lagos users, with low limits.
- [ ] Daily review of reconciliation, fraud cases and complaints.
- [ ] Track the PRD 1.4 targets (proposed):
  - **Activation:** at least 40% complete KYC and a first transaction within 7 days.
  - **Retention:** D30 retention at least 25%.
  - **Salary or recurring inflow:** at least 20% of users.
  - **Transfer success:** at least 99%.
  - **Roast opt-out:** under 15%.
  - **Reconciliation:** zero breaks older than 24 hours.

**Exit criteria (MVP reached):** beta targets reviewed with the numbers, and a go or no-go decision on R2 and the public launch.

---

## After the MVP: R2 and public launch

Each item ships on its own gate (PRD 9.5). Every gate needs:

- The provider's regulatory position, confirmed in writing
- The bank partner's written approval
- Fraud-liability terms signed

The R2 items:

- [ ] **Gift cards:** [Prestmit](https://prestmit.io) partner API. Credit only after the partner confirms the card. App: the Add money screen shows "Sell a gift card" as "Soon" (9 Dec 2026).
- [ ] **Crypto funding** (stablecoins to naira only, no custody). Recommended design, 9 Dec 2026:
  - **One hop, not two.** The provider (e.g. [Breet Business API](https://breet.io/business/api)) creates a deposit address for each user. The user's **Naura account number** is set as the settlement bank account, with auto-settlement on.
  - **The provider holds and converts.** Crypto lands at the provider's address; the provider converts it and pays naira **straight into the user's Naura account**.
  - **We never hold crypto.** Naura never holds, receives or converts crypto, and never controls a wallet or its keys.
  - **The ledger credits when the naira arrives** (BaaS credit webhook), never on the crypto deposit (PRD 3.7).
  - **Not** Dextopus → our USDC on Base → Breet. That chain means Naura receives and moves crypto: likely a licensed virtual asset service, two fees, two failure points, and harder reconciliation.
  - Dextopus only as a **second provider behind the same adapter**, and only if it can also pay naira directly.
  - **Before building:**
    - Counsel confirms each provider's SEC/CBN position (PRD: Breet's SEC status is pending, so low limits).
    - The bank partner approves inflows from the provider **in writing**.
    - Decide the wrong-network and underpayment policy.
  - App: the Add money screen shows Crypto as "Soon" (9 Dec 2026).
- [ ] **Betting top-up:** plain top-up with responsible-gambling limits. The founders decide first whether to do it at all.
- [ ] 100,000-user load test, a second pen test, then the public launch decision.

---

## Founder decisions still open (PRD 11.1)

- [ ] Final name
- [ ] Confirm the R1 and R2 split
- [ ] Primary BaaS partner
- [ ] Lawyer, compliance lead and DPO
- [ ] Hosting and data residency
- [ ] Pricing and the free tier
- [ ] Betting: in R2 or not
- [ ] Primary crypto provider

---

## Parking lot

Ideas that are not in the current phase. Review them at the end of each phase.

- Splits, groups and money requests (PRD 3.3, later)
- Cards
- WhatsApp notifications
- An Uniwind bug report (extra themes on Windows web)

---

### Sources for the company and regulatory notes

- [CAC company registration portal](https://icrp.cac.gov.ng)
- [CAC fees and timelines, 2026 overview (Techeconomy)](https://techeconomy.ng/cac-step-by-step-guide-to-register-business-in-nigeria/)
- [CAC fees, 2026 (Legit.ng)](https://www.legit.ng/ask-legit/guides/1709408-everything-budget-cac-registration-fees-nigeria/)
- [CAC number as Tax ID from 2026 (Guardian)](https://guardian.ng/?p=2751402)
- [NRS unified Tax ID (Nairametrics)](https://nairametrics.com/2026/05/18/nrs-introduces-unified-tax-id-system-for-all-taxable-persons-in-nigeria/)
- [Partner KYB documents example: Paystack Nigeria compliance](https://support.paystack.com/hc/en-us/articles/360013611300)
- [NDPC registration guidance (KPMG)](https://kpmg.com/ng/en/insights/2024/03/nigeria-data-protection-commissions-guidance-notice-on-registration-of-data-processors-controllers-of-major-importance.html)
- Fees, timelines and portal addresses change. Check them on the official site before paying.
