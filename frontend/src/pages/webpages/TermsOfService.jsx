// import React from 'react';
import { Helmet } from 'react-helmet-async';

const TermsOfService = () => {
  const effectiveDate = '10 December 2026';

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
            Terms of Service
          </h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm opacity-75">
            <span>Last updated: {effectiveDate}</span>
            <span>Business Reg. No.: BN-J9S63JLV</span>
            <span>Nairobi, Kenya</span>
          </div>
          <p className="mt-6 text-base leading-relaxed opacity-90">
            These Terms of Service (“Terms”) govern your access to and use of vectalogix.com, our
            Knowledge Hub articles, Software-as-a-Service (SaaS) platforms, and custom software
            development services (collectively, the “Services”) operated by Vectalogix Software
            (“Company,” “we,” “us,” or “our”), Nairobi, Kenya. By accessing our website or using
            any of our Services, you agree to be bound by these Terms.
          </p>
        </header>

        {/* Terms Clauses */}
        <div className="divide-y divide-current/15 text-base leading-relaxed">
          {/* 1. Eligibility & Authority */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              1. Eligibility &amp; Authority
            </h2>
            <p className="mt-3 opacity-90">
              You must be at least 18 years old and legally capable of entering into binding
              contracts to use our Services. If you access or purchase Services on behalf of a
              company, organization, or institution, you represent that you have the legal
              authority to bind that entity to these Terms.
            </p>
          </section>

          {/* 2. Scope of Services & Contract Precedence */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              2. Scope of Services &amp; Contract Precedence
            </h2>
            <p className="mt-3 opacity-90">
              Vectalogix Software provides pre-built SaaS platforms as well as custom software, web,
              mobile, and system integration services for individuals and businesses. For custom
              software engagements, a separate written Proposal, Statement of Work (SOW), or Master
              Services Agreement (MSA) will define deliverables, timelines, and intellectual
              property ownership. In the event of a conflict, your signed SOW or MSA takes
              precedence over these general Terms for that project.
            </p>
          </section>

          {/* 3. Accounts & Security */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              3. User Accounts &amp; Security
            </h2>
            <p className="mt-3 opacity-90">
              Where an account or client portal is provided, you are responsible for maintaining
              the confidentiality of your login credentials and for all activities that occur under
              your account. You agree to notify us immediately at{' '}
              <a
                href="mailto:info@vectalogix.com"
                className="underline underline-offset-4 font-medium hover:opacity-75"
              >
                info@vectalogix.com
              </a>{' '}
              if you suspect any unauthorized access or security breach.
            </p>
          </section>

          {/* 4. Acceptable Use */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">4. Acceptable Use</h2>
            <p className="mt-3 opacity-90">
              When using vectalogix.com or any of our software products, you agree not to:
            </p>
            <ul className="mt-4 space-y-2.5 list-disc pl-5 opacity-90">
              <li>
                Attempt to disrupt, bypass security controls, probe vulnerabilities, or reverse
                engineer any platform, API, or source code.
              </li>
              <li>
                Use automated scrapers, bots, or bulk data extraction tools on our website or
                systems without prior written permission.
              </li>
              <li>
                Share, resell, sublicense, or redistribute paid SaaS accounts or proprietary
                software licenses without authorization.
              </li>
              <li>
                Transmit malware, spam, unlawful content, or engage in harassment or abuse of our
                team or other users.
              </li>
            </ul>
          </section>

          {/* 5. Intellectual Property */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">5. Intellectual Property</h2>
            <ul className="mt-4 space-y-3 list-disc pl-5 opacity-90">
              <li>
                <span className="font-medium">Website &amp; SaaS Platforms:</span> All website
                content, branding, logos, designs, articles, and proprietary SaaS software belong to
                Vectalogix Software or its licensors. SaaS subscriptions grant a limited,
                non-exclusive, non-transferable license to use the software during your active
                subscription term.
              </li>
              <li>
                <span className="font-medium">Knowledge Hub Content:</span> You may quote short
                extracts from our public guides and articles with clear attribution and a link back
                to vectalogix.com. Commercial reproduction requires written permission.
              </li>
              <li>
                <span className="font-medium">Custom Client Projects:</span> Upon full payment of
                all project invoices, intellectual property rights to custom deliverables transfer
                to the client as specified in the governing SOW or MSA, excluding pre-existing
                Vectalogix code libraries, frameworks, and third-party tools.
              </li>
            </ul>
          </section>

          {/* 6. Payments, Taxes & Refunds */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              6. Payments, Taxes &amp; Refunds
            </h2>
            <p className="mt-3 opacity-90">
              Fees for SaaS plans and custom projects are displayed at checkout or specified in
              your quotation or invoice. You authorize Vectalogix Software and our payment
              processors (including M-Pesa, card, and bank transfer channels) to process applicable
              charges. All prices are exclusive of applicable Kenyan taxes (such as VAT or
              Withholding Tax) unless stated otherwise.
            </p>
            <p className="mt-3 opacity-90">
              Cancellations and refunds—including our 72-hour refund window for new SaaS
              subscriptions and milestone terms for custom development—are governed by our{' '}
              <a
                href="/refund-policy"
                className="underline underline-offset-4 font-medium hover:opacity-75"
              >
                Refund &amp; Cancellation Policy
              </a>
              , which forms part of these Terms.
            </p>
          </section>

          {/* 7. Information & Third-Party Links */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              7. Informational Content &amp; Third-Party Links
            </h2>
            <p className="mt-3 opacity-90">
              Articles, guides, and resources published on our Knowledge Hub are for general
              informational purposes only and do not constitute legal, financial, tax, or
              regulatory compliance advice. Our website and software may also link to or integrate
              with third-party services; we do not control third-party websites and are not
              responsible for their content, availability, or privacy practices.
            </p>
          </section>

          {/* 8. Suspension & Termination */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              8. Suspension &amp; Termination
            </h2>
            <p className="mt-3 opacity-90">
              We may suspend or terminate your access to the Services if you breach these Terms,
              fail to pay overdue invoices, or misuse our systems. Upon termination, your right to
              access the affected Services ceases immediately, though accrued payment obligations
              and intellectual property protections remain in effect.
            </p>
          </section>

          {/* 9. Disclaimers & Limitation of Liability */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              9. Disclaimers &amp; Limitation of Liability
            </h2>
            <p className="mt-3 opacity-90">
              While we strive to keep our website and platforms secure, accurate, and available,
              the Services are provided on an “as is” and “as available” basis without warranties of
              any kind, whether express or implied. To the maximum extent permitted under Kenyan
              law, Vectalogix Software shall not be liable for any indirect, incidental, special, or
              consequential damages, or loss of profits, data, or business opportunities arising
              from your use of or inability to use the Services.
            </p>
          </section>

          {/* 10. Governing Law & Disputes */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              10. Governing Law &amp; Jurisdiction
            </h2>
            <p className="mt-3 opacity-90">
              These Terms are governed by and construed in accordance with the laws of the Republic
              of Kenya. Any dispute arising out of or relating to these Terms or the Services shall
              be subject to the exclusive jurisdiction of the courts of Kenya.
            </p>
          </section>

          {/* 11. Changes & Contact */}
          <section className="pt-8">
            <h2 className="text-xl font-semibold tracking-tight">
              11. Changes to Terms &amp; Contact
            </h2>
            <p className="mt-3 opacity-90">
              We may revise these Terms periodically, with the latest revision date indicated at the
              top of this page. Continued use of the Services after changes are posted constitutes
              acceptance of the updated Terms.
            </p>
            <p className="mt-3 opacity-90">
              Questions regarding these Terms may be sent to{' '}
              <a
                href="mailto:info@vectalogix.com"
                className="underline underline-offset-4 font-medium hover:opacity-75"
              >
                info@vectalogix.com
              </a>{' '}
              or by calling{' '}
              <a href="tel:+254742091562" className="underline underline-offset-4 hover:opacity-75">
                +254 742 091 562
              </a>{' '}
              /{' '}
              <a href="tel:+254788275906" className="underline underline-offset-4 hover:opacity-75">
                +254 788 275 906
              </a>
              .
            </p>
          </section>
        </div>
        </div>
      </section>
    </>
  );
};


export default TermsOfService;