// import React from 'react';
import { Helmet } from 'react-helmet-async';
const RefundPolicy = () => {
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
            Refund &amp; Cancellation Policy
          </h1>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm opacity-75">
            <span>Updated date: {effectiveDate}</span>
            <span>Business Reg. No.: BN-J9S63JLV</span>
            <span>Nairobi, Kenya</span>
          </div>
          <p className="mt-6 text-base leading-relaxed opacity-90">
            This Refund and Cancellation Policy outlines the terms governing payments,
            cancellations, and refunds for all products and services provided by Vectalogix
            Software (“Company,” “we,” “us,” or “our”) across vectalogix.com, invoices, and direct
            payment channels. Because we operate both as a Software-as-a-Service (SaaS) provider and
            a custom software development agency for individuals and companies, refund terms depend
            on the category of service purchased.
          </p>
        </header>

        {/* At-a-Glance Summary Table */}
        <div className="my-10 overflow-x-auto border border-current/15 rounded-lg">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-current/15 bg-current/[0.03]">
                <th className="py-3.5 px-4 font-semibold">Service Category</th>
                <th className="py-3.5 px-4 font-semibold">Refund Window</th>
                <th className="py-3.5 px-4 font-semibold">Key Condition</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-current/10">
              <tr>
                <td className="py-3.5 px-4 font-medium">SaaS &amp; Off-the-Shelf Software</td>
                <td className="py-3.5 px-4">24 hours from initial payment</td>
                <td className="py-3.5 px-4 opacity-85">
                  100% refund on new subscriptions; renewals and excessive usage excluded.
                    The 24 hour refund policy is not applicable for automatic system renewal subscription, its the role of the user to change the settings before the renewal date.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-medium">
                  Custom &amp; Personal Development
                </td>
                <td className="py-3.5 px-4">Eligible for 72-hour rule</td>
                <td className="py-3.5 px-4 opacity-85">
                   Your 50% Deposits  is  refundable;  within period of  72hours but not for mid-milestone complete project.
                </td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-medium">Third-Party Pass-Through Costs</td>
                <td className="py-3.5 px-4">Non-refundable</td>
                <td className="py-3.5 px-4 opacity-85">
                  Domains, hosting, SSL, SMS credits, and external API licenses
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Policy Clauses */}
        <div className="divide-y divide-current/15 text-base leading-relaxed">
          {/* 1. SaaS */}
          <section className="py-8 first:pt-2">
            <h2 className="text-xl font-semibold tracking-tight">
              1. SaaS &amp; Off-the-Shelf Software Products
            </h2>
            <p className="mt-1 text-sm opacity-70">
              Applies to pre-built, cloud-hosted software, subscriptions, and digital licenses.
            </p>
            <ul className="mt-4 space-y-3 list-disc pl-5 opacity-90">
              <li>
                <span className="font-medium">72-Hour Refund Window:</span> Customers purchasing a
                new SaaS subscription or software license are eligible for a 100% full refund within
                72 hours from the exact timestamp of the initial payment.
              </li>
              <li>
                <span className="font-medium">Post-72-Hour Policy:</span> Once the 72-hour window
                has expired, payments are non-refundable. You may cancel your subscription at any
                time to prevent future billing cycles, and you will retain access to the platform
                until the end of your current paid billing period.
              </li>
              <li>
                <span className="font-medium">Renewals &amp; Upgrades:</span> Automated subscription
                renewals and mid-cycle plan upgrades are non-refundable once processed. It is the
                customer’s responsibility to cancel or downgrade prior to the scheduled renewal date.
              </li>
              <li>
                <span className="font-medium">Abuse &amp; Excessive Usage:</span> We reserve the
                right to deny a refund within the 72-hour window if account logs demonstrate
                excessive data extraction, API abuse, or violation of our Terms of Service.
              </li>
            </ul>
          </section>

          {/* 2. Custom Software */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              2. Custom Software Development &amp; Personal Products
            </h2>
            <p className="mt-1 text-sm opacity-70">
              Applies to bespoke software, personal products built for individuals or companies,
              tailored web/mobile applications, API integrations, UI/UX design, and consulting.
            </p>
            <ul className="mt-4 space-y-3 list-disc pl-5 opacity-90">
              <li>
                <span className="font-medium">Separate Policy from SaaS:</span> Custom and personal
                software solutions are built to order and require dedicated engineering, design, and
                project management resources. Consequently, custom development services are not
                eligible for the 72-hour SaaS refund window.
              </li>
              <li>
                <span className="font-medium">Initial Deposits:</span> Upfront deposits or
                mobilization fees paid to initiate a custom project are strictly non-refundable, as
                they secure developer allocation and cover discovery and architectural planning.
              </li>
              <li>
                <span className="font-medium">Milestone-Based Billing:</span> For projects billed in
                phases or milestones, payments for completed and approved milestones are
                non-refundable. If a client terminates a project mid-milestone in writing, the
                client will be billed proportionally for all documented engineering hours and
                deliverables completed up to the date of notice, and any unearned balance from an
                advance milestone payment will be refunded within 14 business days.
              </li>
              <li>
                <span className="font-medium">Change Requests &amp; Advisory Sessions:</span>{' '}
                Additional features or scope changes requested after project sign-off are billed
                separately and are non-refundable once work commences. Completed consulting,
                training, or technical support sessions are also non-refundable.
              </li>
            </ul>
          </section>

          {/* 3. Third-Party Costs */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              3. Third-Party Costs &amp; Pass-Through Expenses
            </h2>
            <p className="mt-3 opacity-90">
              Fees paid by Vectalogix Software on the client’s behalf to third-party vendors—including
              cloud hosting, domain registrations, SSL certificates, SMS/WhatsApp or telephony
              credits, payment gateway fees, and third-party API or software licenses—are 100%
              non-refundable under all circumstances.
            </p>
          </section>

          {/* 4. Billing Errors */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              4. Billing Errors, Duplicate Charges &amp; Non-Delivery
            </h2>
            <p className="mt-3 opacity-90">
              Regardless of product category or timeframe, we will investigate and issue a refund
              where appropriate if you were accidentally charged twice for the same invoice or
              subscription, overcharged due to a verified billing error on our part, or paid for a
              service that was never initiated due to our fault.
            </p>
          </section>

          {/* 5. How to Request */}
          <section className="py-8">
            <h2 className="text-xl font-semibold tracking-tight">
              5. How to Request a Refund or Cancellation
            </h2>
            <p className="mt-3 opacity-90">
              To request a SaaS refund within the 72-hour window or formally pause or cancel a custom
              development engagement:
            </p>
            <ol className="mt-4 space-y-2.5 list-decimal pl-5 opacity-90">
              <li>
                <span className="font-medium">Email Support:</span> Send a written request to{' '}
                <a
                  href="mailto:info@vectalogix.com"
                  className="underline underline-offset-4 font-medium hover:opacity-75"
                >
                  info@vectalogix.com
                </a>{' '}
                with the subject line{' '}
                <span className="font-mono text-sm">
                  Refund/Cancellation Request – [Order/Invoice Number]
                </span>
                . For urgent follow-ups, call or WhatsApp{' '}
                <a href="tel:+254742091562" className="underline underline-offset-4 hover:opacity-75">
                  +254 742 091 562
                </a>{' '}
                or{' '}
                <a href="tel:+254788275906" className="underline underline-offset-4 hover:opacity-75">
                  +254 788 275 906
                </a>
                .
              </li>
              <li>
                <span className="font-medium">Include Transaction Details:</span> Provide your full
                name or company name, account email, M-Pesa or payment transaction reference and
                timestamp, and the product or project name.
              </li>
              <li>
                <span className="font-medium">Processing Time:</span> Approved refunds are returned
                to the original payment method within 5 to 10 business days, depending on your bank,
                card issuer, or mobile money provider.
              </li>
            </ol>
          </section>

          {/* 6. Policy Modifications */}
          <section className="pt-8">
            <h2 className="text-xl font-semibold tracking-tight">
              6. Policy Modifications &amp; Contract Precedence
            </h2>
            <p className="mt-3 opacity-90">
              Vectalogix Software reserves the right to modify this policy at any time, with updates
              reflected by the Effective Date at the top of this page. For custom agency projects,
              the refund terms specified in your signed Master Services Agreement (MSA) or Statement
              of Work (SOW) take precedence over this general policy in the event of a conflict.
            </p>
          </section>
        </div>
        </div>
      </section>
    </>
  );
};

export default RefundPolicy;