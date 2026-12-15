import React from 'react';
import { Helmet } from 'react-helmet-async';

const PrivacyPolicy = () => {
  const effectiveDate = '10 December 2026';

  const legalBases = [
    {
      purpose: 'Reply to enquiries, prepare quotations, and arrange consultations',
      basis: 'Your consent and our legitimate interest in responding to business enquiries',
    },
    {
      purpose: 'Deliver, maintain, and support our software solutions and client accounts',
      basis: 'Performance of a contract with you or your organization',
    },
    {
      purpose: 'Process payments, issue invoices, and manage billing',
      basis: 'Performance of a contract and legal/tax compliance',
    },
    {
      purpose: 'Send newsletters, product updates, or relevant offers',
      basis: 'Your consent (you may opt out at any time)',
    },
    {
      purpose: 'Analyze website traffic and improve site performance and user experience',
      basis: 'Your consent to analytics cookies',
    },
    {
      purpose: 'Ensure platform security, prevent fraud, and troubleshoot technical issues',
      basis: 'Our legitimate interest in securing our systems',
    },
    {
      purpose: 'Comply with statutory, regulatory, and tax obligations in Kenya',
      basis: 'Legal obligation',
    },
  ];

  return (
    <>
      <Helmet>
        <meta name="robots" content="noindex, follow" />
      </Helmet>
      <section className="w-full bg-transparent py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
        {/* Document Header */}
        <header className="pb-8 border-b border-current/15">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] opacity-60">
            Vectalogix Software · Legal
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight">
            Privacy Policy
          </h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm opacity-75">
            <span>Last updated: {effectiveDate}</span>
            <span>Business Reg. No.: BN-J9S63JLV</span>
            <span>Nairobi, Kenya</span>
          </div>
          <p className="mt-6 text-base leading-relaxed opacity-90">
            Vectalogix Software (“we,” “us,” or “our”) is a technology and software development
            business based in Nairobi, Kenya, registered under the Registration of Business Names
            Act. We are the data controller for personal data collected through vectalogix.com and
            our related software services. By using our website or engaging our services, you
            acknowledge that you have read and understood this Privacy Policy.
          </p>
        </header>

        {/* Policy Sections */}
        <div className="divide-y divide-current/15 text-base leading-relaxed">
          {/* 1. Who We Are & Contact */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              1. Data Controller &amp; Privacy Contact
            </h2>
            <p className="mt-3 opacity-90">
              For any privacy-related questions, data access requests, or regulatory enquiries, you
              may reach our team directly:
            </p>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4 border border-current/15 rounded-lg p-4 text-sm">
              <div>
                <p className="opacity-60 text-xs uppercase tracking-wider font-medium">Email</p>
                <a
                  href="mailto:info@vectalogix.com"
                  className="mt-1 inline-block font-medium underline underline-offset-4 hover:opacity-75"
                >
                  info@vectalogix.com
                </a>
              </div>
              <div>
                <p className="opacity-60 text-xs uppercase tracking-wider font-medium">
                  Phone / WhatsApp
                </p>
                <p className="mt-1 font-medium">
                  <a href="tel:+254742091562" className="hover:underline underline-offset-4">
                    +254 742 091 562
                  </a>{' '}
                  /{' '}
                  <a href="tel:+254788275906" className="hover:underline underline-offset-4">
                    +254 788 275 906
                  </a>
                </p>
              </div>
              <div>
                <p className="opacity-60 text-xs uppercase tracking-wider font-medium">Location</p>
                <p className="mt-1 font-medium">Nairobi, Kenya</p>
              </div>
            </div>
          </section>

          {/* 2. Personal Data We Collect */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              2. Personal Data We Collect
            </h2>
            <p className="mt-3 opacity-90">
              We collect only the personal data necessary to operate our website, deliver software
              solutions, and communicate with you:
            </p>
            <ul className="mt-4 space-y-3 list-disc pl-5 opacity-90">
              <li>
                <span className="font-medium">Contact and consultation enquiries:</span> Your name,
                organization or company name, email address, phone number, organization type, the
                service or software solution you are interested in, and the message you submit.
              </li>
              <li>
                <span className="font-medium">Account and client onboarding data:</span> Name, email
                address, phone number, business details, and login credentials (passwords are
                encrypted) when you sign up for or access our platforms and client portals.
              </li>
              <li>
                <span className="font-medium">Payment and billing information:</span> Billing contact
                details, KRA PIN (where required for invoicing and tax compliance), and transaction
                records. Payments are processed securely through third-party payment providers; we
                do not store full credit/debit card details or mobile money PINs.
              </li>
              <li>
                <span className="font-medium">Newsletter and updates:</span> Your email address when
                you subscribe to product updates or insights.
              </li>
              <li>
                <span className="font-medium">Usage and technical data:</span> Pages visited,
                features used, IP address, device and browser type, approximate location, and
                referral source, collected through cookies and analytics tools where permitted.
              </li>
              <li>
                <span className="font-medium">Direct communications:</span> Information you share
                when you contact us via WhatsApp, email, or phone.
              </li>
            </ul>
            <p className="mt-4 text-sm border-l-2 border-current/30 pl-4 opacity-80">
              We do not ask for sensitive personal data (such as health, biometric, or political
              data) through this website. Please do not include sensitive personal data in your
              messages.
            </p>
          </section>

          {/* 3. How and Why We Use Your Data */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              3. How and Why We Use Your Data
            </h2>
            <p className="mt-3 opacity-90">
              Under the Kenya Data Protection Act, 2019, we process your personal data only when we
              have a lawful basis to do so:
            </p>
            <div className="mt-4 overflow-x-auto border border-current/15 rounded-lg">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-current/15 bg-current/[0.03]">
                    <th scope="col" className="py-3.5 px-4 font-semibold">
                      Purpose
                    </th>
                    <th scope="col" className="py-3.5 px-4 font-semibold">
                      Lawful Basis
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-current/10">
                  {legalBases.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-3.5 px-4 font-medium">{item.purpose}</td>
                      <td className="py-3.5 px-4 opacity-85">{item.basis}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 font-medium opacity-95">
              We do not sell, rent, or trade your personal data to third parties.
            </p>
          </section>

          {/* 4. Who We Share Your Data With */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              4. Who We Share Your Data With
            </h2>
            <p className="mt-3 opacity-90">
              We share personal data only with trusted third-party service providers who help us
              operate our website, host our applications, process payments, and communicate with
              you. All providers are bound by confidentiality and data protection obligations:
            </p>
            <ul className="mt-4 space-y-3 list-disc pl-5 opacity-90">
              <li>
                <span className="font-medium">Website and cloud hosting providers:</span> To host our
                website, databases, and software infrastructure.
              </li>
              <li>
                <span className="font-medium">Payment processors:</span> To securely handle billing
                and transactions.
              </li>
              <li>
                <span className="font-medium">Email and communication services:</span> To manage
                enquiries, client support, and newsletters.
              </li>
              <li>
                <span className="font-medium">Analytics providers (such as Google Analytics):</span>{' '}
                To help us understand website usage patterns (only where you have consented to
                analytics cookies).
              </li>
              <li>
                <span className="font-medium">Legal and regulatory authorities:</span> Where
                disclosure is required by Kenyan law, court order, or to protect our legal rights.
              </li>
            </ul>
          </section>

          {/* 5. International Data Transfers */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              5. International Data Transfers
            </h2>
            <p className="mt-3 opacity-90">
              Some of our cloud hosting, email, and analytics providers store or process data on
              servers located outside Kenya. Whenever personal data is transferred outside Kenya, we
              ensure appropriate safeguards are in place as required by the Kenya Data Protection
              Act, 2019 (such as contractual data protection clauses and secure encryption
              standards), or we rely on your explicit consent.
            </p>
          </section>

          {/* 6. How Long We Keep Your Data */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              6. How Long We Keep Your Data
            </h2>
            <p className="mt-3 opacity-90">
              We retain personal data only for as long as necessary to fulfill the purposes for
              which it was collected:
            </p>
            <ul className="mt-4 space-y-3 list-disc pl-5 opacity-90">
              <li>
                <span className="font-medium">Enquiry and consultation messages:</span> 24 months
                after our last contact, after which they are deleted.
              </li>
              <li>
                <span className="font-medium">Client project, billing, and tax records:</span> For
                the duration of our business relationship and up to 7 years thereafter to comply with
                Kenyan statutory and tax retention laws.
              </li>
              <li>
                <span className="font-medium">Newsletter subscribers:</span> Until you unsubscribe or
                request removal.
              </li>
              <li>
                <span className="font-medium">Website analytics data:</span> Up to 26 months or as
                configured in our analytics settings.
              </li>
            </ul>
          </section>

          {/* 7. Cookies and Tracking Technologies */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              7. Cookies and Tracking Technologies
            </h2>
            <p className="mt-3 opacity-90">
              We use cookies and similar technologies to ensure our website functions properly and
              to understand how visitors interact with it:
            </p>
            <ul className="mt-4 space-y-3 list-disc pl-5 opacity-90">
              <li>
                <span className="font-medium">Strictly Necessary Cookies:</span> Required for core
                website functionality and security. These do not require consent.
              </li>
              <li>
                <span className="font-medium">Analytics Cookies:</span> Used to measure traffic and
                improve site performance. These are placed only if you accept them via our cookie
                banner.
              </li>
            </ul>
            <p className="mt-4 opacity-90">
              You can manage or withdraw your cookie preferences at any time by clearing cookies for
              vectalogix.com in your browser settings, which will reset your preference and display
              the cookie banner again.
            </p>
          </section>

          {/* 8. Your Rights */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">8. Your Rights</h2>
            <p className="mt-3 opacity-90">
              Under the Kenya Data Protection Act, 2019, you have the right to:
            </p>
            <ul className="mt-4 space-y-2.5 list-disc pl-5 opacity-90">
              <li>
                <span className="font-medium">Be informed</span> about how your personal data is
                collected and used.
              </li>
              <li>
                <span className="font-medium">Access</span> a copy of the personal data we hold
                about you.
              </li>
              <li>
                <span className="font-medium">Rectify</span> inaccurate or incomplete personal data.
              </li>
              <li>
                <span className="font-medium">Erase (delete)</span> your personal data where there is
                no lawful reason for us to continue holding it.
              </li>
              <li>
                <span className="font-medium">Restrict or object</span> to the processing of your
                personal data, including opting out of direct marketing at any time.
              </li>
              <li>
                <span className="font-medium">Data portability</span>, where applicable.
              </li>
              <li>
                <span className="font-medium">Withdraw consent</span> at any time where processing is
                based on your consent.
              </li>
            </ul>
            <p className="mt-4 opacity-90">
              To exercise any of these rights, email{' '}
              <a
                href="mailto:info@vectalogix.com"
                className="underline underline-offset-4 font-medium hover:opacity-75"
              >
                info@vectalogix.com
              </a>{' '}
              or call{' '}
              <a href="tel:+254742091562" className="underline underline-offset-4 hover:opacity-75">
                +254 742 091 562
              </a>{' '}
              /{' '}
              <a href="tel:+254788275906" className="underline underline-offset-4 hover:opacity-75">
                +254 788 275 906
              </a>
              . We will respond within the timeframe required by law.
            </p>
            <p className="mt-3 opacity-90">
              If you are not satisfied with how we handle your request, you have the right to lodge
              a complaint with the Office of the Data Protection Commissioner (ODPC) of Kenya at{' '}
              <a
                href="https://www.odpc.go.ke"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 font-medium hover:opacity-75"
              >
                odpc.go.ke
              </a>
              .
            </p>
          </section>

          {/* 9. Security and Data Breaches */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              9. Security and Data Breaches
            </h2>
            <p className="mt-3 opacity-90">
              We implement appropriate technical and organizational measures to protect your personal
              data against unauthorized access, loss, or alteration, including HTTPS encryption,
              role-based access controls, secure cloud hosting, and regular software updates.
            </p>
            <p className="mt-3 opacity-90">
              In the unlikely event of a personal data breach that poses a real risk of harm to your
              rights and freedoms, we will notify the Office of the Data Protection Commissioner
              (ODPC) within 72 hours of becoming aware of the breach and inform affected individuals
              without undue delay.
            </p>
          </section>

          {/* 10. Children's Privacy */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">10. Children’s Privacy</h2>
            <p className="mt-3 opacity-90">
              Our website and software services are intended for businesses, organizations, and
              adults aged 18 and above. We do not knowingly collect personal data from children
              under 18. If we become aware that we have inadvertently collected data from a child
              under 18, we will delete it promptly.
            </p>
          </section>

          {/* 11. Changes to This Policy */}
          <section className="pt-8">
            <h2 className="text-xl font-semibold tracking-tight">
              11. Changes to This Policy
            </h2>
            <p className="mt-3 opacity-90">
              We may update this Privacy Policy from time to time to reflect changes in our
              practices, services, or legal requirements. Any updates will be posted on this page
              with an updated “Last updated” date at the top.
            </p>
          </section>
        </div>
        </div>
      </section>
    </>
  );
};

export default PrivacyPolicy;