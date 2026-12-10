import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

import { usePageTitle } from '../lib/usePageTitle';
import { SITE, bankLine } from '../site';

/*
 * Terms and Privacy. Plain-language pre-launch versions. A Nigerian fintech lawyer must review and
 * replace these before launch (see docs/ROADMAP.md, Phase 6), with the real entity, RC number and partner bank.
 */

function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  usePageTitle(title);
  return (
    <section className="page-hero">
      <div className="container legal">
        <span className="eyebrow">Legal</span>
        <h1>{title}</h1>
        <p className="muted">Last updated {SITE.legalUpdated}</p>
        <div className="notice">
          Naura has not launched yet. This is our pre-launch version and will be updated before the app becomes
          available. We will tell you about material changes.
        </div>
        {children}
      </div>
    </section>
  );
}

/** Not on the site yet: add the /terms route and footer link back once counsel has reviewed it. */
export function Terms() {
  return (
    <LegalPage title="Terms of Service">
      <p>
        These terms explain how Naura works and the agreement between you and {SITE.company} ("Naura", "we", "us")
        when you use the Naura app and website. Please read them carefully.
      </p>

      <h2>1. Who we are</h2>
      <p>
        Naura is a financial technology company{SITE.group ? ` and a product of ${SITE.group}` : ''}. Naura is not a bank. Your account and
        money are held by {bankLine}. Your account is also subject to that bank's terms, which we will show you when
        you open your account.
      </p>

      <h2>2. Eligibility</h2>
      <ul>
        <li>You must be at least 18 years old and resident in Nigeria.</li>
        <li>You must have a valid Nigerian phone number and a BVN or NIN.</li>
        <li>The information you give us must be true, complete and your own.</li>
      </ul>

      <h2>3. Your account</h2>
      <p>
        To open an account we verify your identity, as Nigerian law requires. Your limits depend on how much you
        have verified. We may ask for more information at any time to keep your account and others safe, and we may
        decline to open an account.
      </p>

      <h2>4. Keeping your account secure</h2>
      <ul>
        <li>Keep your password, PIN and phone secure, and don't share one-time codes with anyone.</li>
        <li>Tell us straight away if you think someone else has access to your account.</li>
        <li>We will never ask for your PIN, password or one-time codes.</li>
      </ul>

      <h2>5. Payments</h2>
      <p>
        When you confirm a payment, you authorise us to send it. Check the recipient's name and the amount before you
        confirm. We show any fee before you confirm. If a payment fails, the money is returned to your account. If a
        payment's status is unclear, we confirm with the bank before taking any further action, so a payment is never
        sent twice.
      </p>

      <h2>6. Bills and airtime</h2>
      <p>
        Bill payments are processed through licensed billers and aggregators. We only show a bill as paid once the
        provider confirms. If a bill payment fails, the money is returned to your account.
      </p>

      <h2>7. Fees and limits</h2>
      <p>
        Our current fees and limits are shown in the app. We will tell you before we change them. Fees are always
        shown before you confirm a payment.
      </p>

      <h2>8. Problems and complaints</h2>
      <p>
        If something goes wrong, report it in the app or email <a href={`mailto:${SITE.emails.support}`}>{SITE.emails.support}</a>.
        We will give you a reference and keep you updated. If you are not satisfied with our response, you may escalate
        your complaint to the Central Bank of Nigeria's Consumer Protection Department.
      </p>

      <h2>9. Suspending or closing an account</h2>
      <p>
        You can close your account at any time. We may restrict or close an account where the law requires it, to
        prevent fraud or financial crime, or if these terms are broken. Where we can, we will tell you why.
      </p>

      <h2>10. Our responsibility</h2>
      <p>
        We will provide our services with reasonable care and skill. We are not responsible for losses caused by
        events outside our reasonable control, or by you sharing your security details. Nothing in these terms limits
        rights you have under Nigerian law.
      </p>

      <h2>11. Changes to these terms</h2>
      <p>We may update these terms. We will tell you about important changes before they take effect.</p>

      <h2>12. Governing law</h2>
      <p>These terms are governed by the laws of the Federal Republic of Nigeria.</p>

      <h2>13. Contact</h2>
      <p>
        Questions about these terms: <a href={`mailto:${SITE.emails.hello}`}>{SITE.emails.hello}</a>. See also our{' '}
        <Link to="/privacy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}

export function Privacy() {
  return (
    <LegalPage title="Privacy Policy">
      <p>
        This policy explains what personal data Naura collects, why, who we share it with, and your rights under the
        Nigeria Data Protection Act 2023 (NDPA).
      </p>

      <h2>1. Who is responsible for your data</h2>
      <p>
        {SITE.company} is the data controller for personal data processed through the Naura app and website. Contact
        our Data Protection Officer at <a href={`mailto:${SITE.emails.privacy}`}>{SITE.emails.privacy}</a>.
      </p>

      <h2>2. What we collect</h2>
      <ul>
        <li><strong>Contact details:</strong> phone number and email address.</li>
        <li><strong>Identity details:</strong> BVN or NIN, name, date of birth and photo, to verify you.</li>
        <li><strong>Financial data:</strong> your transactions, balances, recipients and bill payments.</li>
        <li><strong>Device and security data:</strong> device information and sign-in activity, to protect your account.</li>
        <li><strong>Website data:</strong> basic, privacy-friendly usage data when you visit this site.</li>
      </ul>

      <h2>3. Why we use it</h2>
      <ul>
        <li>To open and run your account and process your payments (performing our contract with you).</li>
        <li>To verify your identity and prevent fraud and financial crime (legal obligation).</li>
        <li>To keep you and our services secure (legitimate interests).</li>
        <li>To send you news and offers, only if you agree (consent, which you can withdraw at any time).</li>
      </ul>

      <h2>4. Who we share it with</h2>
      <p>We only share what each party needs:</p>
      <ul>
        <li>Our partner bank, which holds your account ({bankLine}).</li>
        <li>Identity verification providers, and NIBSS or NIMC, to confirm your BVN or NIN.</li>
        <li>Payment, biller and messaging providers that help deliver our services.</li>
        <li>Regulators, law enforcement and courts, where the law requires.</li>
      </ul>
      <p><strong>We never sell your personal data.</strong></p>

      <h2>5. Where your data is kept</h2>
      <p>
        Identity and transaction data is stored in Nigeria. Where a service provider processes data outside Nigeria, we
        make sure appropriate protections are in place as the NDPA requires.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        We keep your data while your account is open, then for as long as the law requires (for example, financial
        records), after which we delete or anonymise it.
      </p>

      <h2>7. Your rights</h2>
      <p>Under the NDPA you have the right to:</p>
      <ul>
        <li>Access the personal data we hold about you.</li>
        <li>Correct data that is wrong or incomplete.</li>
        <li>Ask us to delete your data, where the law allows.</li>
        <li>Object to or restrict some processing.</li>
        <li>Withdraw consent at any time, for anything based on consent.</li>
        <li>Complain to the Nigeria Data Protection Commission (NDPC).</li>
      </ul>
      <p>
        To use any of these rights, email <a href={`mailto:${SITE.emails.privacy}`}>{SITE.emails.privacy}</a>.
      </p>

      <h2>8. Security</h2>
      <p>
        We protect your data with encryption in transit and at rest, strict access controls and regular security
        testing. If a breach affects you, we will tell you and the NDPC as the law requires.
      </p>

      <h2>9. Changes</h2>
      <p>We may update this policy. We will tell you about important changes before they take effect.</p>
    </LegalPage>
  );
}
