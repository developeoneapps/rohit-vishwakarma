import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getPortfolioData } from "@/lib/content";
import {
  ArrowLeft,
  FileCheck,
  Code2,
  ShieldAlert,
  Smartphone,
  CheckCircle2,
  Lock,
  CreditCard,
  RefreshCw,
  Scale,
  AlertTriangle,
  Mail,
  UserCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Services | Rohit Vishwakarma (DevelopeOne Apps)",
  description:
    "Terms and Conditions governing web services, mobile applications (Google Play Store), sub-products, and custom software engineering engagements with Rohit Vishwakarma / DevelopeOne Apps.",
};

export default function TermsOfServicePage() {
  const data = getPortfolioData();
  const name = data.site_meta?.name || "Rohit Vishwakarma";
  const email = data.contact?.email || "developeoneapps@gmail.com";
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#FBFBFD] text-[#101314] flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-50 bg-black/90 backdrop-blur-md border-b border-white/10 text-white">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-medium text-gray-300 hover:text-white transition-colors group"
          >
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
            <span>Back to Portfolio</span>
          </Link>
          <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
            Legal &amp; Compliance
          </span>
        </div>
      </header>

      {/* Header Banner */}
      <section className="bg-black text-white py-16 md:py-20 border-b border-white/10">
        <div className="max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-semibold text-primary mb-4">
            <FileCheck size={14} />
            <span>Master Engagement &amp; Product Terms</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white">
            Terms &amp; Services
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed">
            These terms govern your access to this portfolio website, mobile applications published under <strong>DevelopeOne Apps</strong>, and custom software engineering engagements.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-400">
            <span>Effective Date: October 1, 2026</span>
            <span>•</span>
            <span>Last Updated: October 2026</span>
            <span>•</span>
            <span>Jurisdiction: India</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-14 flex-1">
        <div className="space-y-12 leading-relaxed text-gray-700 text-base sm:text-lg">
          {/* Section 1: Introduction, Eligibility & Acceptance */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">1</span>
              <span>Introduction, Eligibility &amp; Acceptance</span>
            </h2>
            <p>
              This Agreement (&ldquo;Terms&rdquo;, &ldquo;Terms and Conditions&rdquo;) is entered into between you or the entity you represent (&ldquo;You&rdquo;, &ldquo;User&rdquo;, &ldquo;Client&rdquo;) and <strong>{name}</strong> (operating professionally under developer entities including <strong>DevelopeOne Apps</strong> / <strong>developeoneapps</strong>, referred to as &ldquo;Engineer&rdquo;, &ldquo;I&rdquo;, &ldquo;me&rdquo;, or &ldquo;we&rdquo;).
            </p>
            <p>
              These Terms govern your access to:
            </p>
            <ul className="space-y-2 ml-2 list-disc list-inside text-gray-700 text-sm sm:text-base">
              <li>This developer portfolio website.</li>
              <li>Software products and mobile applications (Android/iOS) published under DevelopeOne Apps on Google Play Store or digital marketplaces.</li>
              <li>Custom mobile app engineering, full-stack architecture, consulting, and AI-accelerated development services.</li>
              <li>Online invoice payments and digital service transactions.</li>
            </ul>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-700 flex items-start gap-2.5">
              <UserCheck size={18} className="text-primary mt-0.5 flex-shrink-0" />
              <p>
                <strong>Age of Majority:</strong> You must be at least 18 years of age (or the age of majority in your jurisdiction) and legally authorized to enter into contracts to accept these Terms. If you do not agree, please discontinue access immediately.
              </p>
            </div>
          </section>

          {/* Section 2: Products & Custom Engineering Scope */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">2</span>
              <span>Services &amp; Products Covered</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-2">
                <p className="font-bold text-ink flex items-center gap-2">
                  <Smartphone size={18} className="text-primary" />
                  <span>Mobile Apps &amp; Sub-Products</span>
                </p>
                <p className="text-xs sm:text-sm text-gray-600">
                  Native Android and cross-platform Flutter utility apps published on app stores, offered under free, paid, or subscription licenses.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-2">
                <p className="font-bold text-ink flex items-center gap-2">
                  <Code2 size={18} className="text-primary" />
                  <span>Custom Engineering Engagements</span>
                </p>
                <p className="text-xs sm:text-sm text-gray-600">
                  Bespoke mobile applications, AI agent integration, full-stack systems, backend APIs, and VPS deployments built under formal Statements of Work (SOW).
                </p>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-gray-500">
              Where a specific client contract, SOW, or in-app end-user license agreement (EULA) exists, the specific terms of that signed contract take precedence over these general guidelines in case of direct conflict.
            </p>
          </section>

          {/* Section 3: User Accounts & Security */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">3</span>
              <span>Account Credentials &amp; Responsibilities</span>
            </h2>
            <p>
              If an application or client portal provides user authentication or dashboard access:
            </p>
            <ul className="space-y-2 ml-2 list-disc list-inside text-gray-700 text-sm sm:text-base">
              <li>You are responsible for maintaining the confidentiality of your login credentials and passwords.</li>
              <li>You agree to provide true, accurate, and current information during registration.</li>
              <li>You must notify us immediately at <a href={`mailto:${email}`} className="text-primary font-medium hover:underline">{email}</a> of any suspected unauthorized access or security breach.</li>
              <li>We reserve the right to suspend accounts that provide fraudulent information or violate security protocols.</li>
            </ul>
          </section>

          {/* Section 4: License & Acceptable Use Policy */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">4</span>
              <span>License Grant &amp; Acceptable Use</span>
            </h2>
            <p>
              Subject to these Terms and payment of applicable fees, we grant you a limited, non-exclusive, non-transferable, revocable license to access our published applications for their intended purposes.
            </p>
            <div className="p-5 rounded-2xl bg-rose-50/50 border border-rose-200/80 text-sm sm:text-base space-y-2 text-rose-950">
              <div className="flex items-center gap-2 font-bold text-rose-900">
                <AlertTriangle size={18} />
                <span>Strict Prohibitions</span>
              </div>
              <ul className="space-y-1.5 list-disc list-inside text-xs sm:text-sm">
                <li>You shall not reverse engineer, decompile, or disassemble any binary or compiled APK/AAB package, except where permitted by mandatory law.</li>
                <li>You shall not resell, sublicense, rent, or lease any application or proprietary software deliverable without prior written consent.</li>
                <li>You shall not introduce viruses, malicious scripts, or attempt unauthorized penetration testing against our systems or servers.</li>
                <li>You shall not remove or obscure any copyright notices, watermarks, or trademark branding.</li>
              </ul>
            </div>
          </section>

          {/* Section 5: Intellectual Property & Code Ownership */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">5</span>
              <span>Intellectual Property &amp; Code Ownership</span>
            </h2>
            <div className="p-5 rounded-2xl bg-[#E6F2FF]/60 border border-primary/20 space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-base">
                <Code2 size={18} />
                <span>100% Client Ownership of Custom Deliverables</span>
              </div>
              <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                For custom engineering engagements, <strong>all custom-written application source code, bespoke algorithms, and project assets belong 100% to the Client</strong> upon full payment of agreed milestone invoices.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-700 space-y-2">
              <p>
                <strong>Pre-Existing Frameworks &amp; Developer Tools:</strong> The Engineer retains all ownership in general reusable utilities, open-source libraries, template boilerplates, and developer tooling developed independently prior to or outside the custom engagement. The Client receives an irrevocable, royalty-free, perpetual license to utilize these integrated components as part of their delivered software.
              </p>
              <p>
                <strong>User Content:</strong> You retain all intellectual property rights to data, files, and content you upload into our applications. We make no ownership claim over your business or personal records.
              </p>
            </div>
          </section>

          {/* Section 6: Payment Terms, Gateways & Taxes */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">6</span>
              <span>Invoicing, Payment Gateways &amp; Taxes</span>
            </h2>
            <ul className="space-y-2.5 ml-2 text-sm sm:text-base">
              <li className="flex items-start gap-2.5">
                <CreditCard size={18} className="text-primary mt-1 flex-shrink-0" />
                <span><strong>Secure Gateway Processing:</strong> Payments are processed via authorized, PCI-DSS compliant third-party gateways (Stripe, Google Play Billing, or direct wire). We do not store credit card numbers, UPI PINs, or banking passwords.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-primary mt-1 flex-shrink-0" />
                <span><strong>Invoicing Timelines:</strong> Client engineering invoices are payable within the terms specified on the invoice (default: 15 business days). Ongoing work or staging access may be paused for overdue accounts.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-primary mt-1 flex-shrink-0" />
                <span><strong>Taxes:</strong> Fees are exclusive of applicable government levies, GST, or transaction fees unless explicitly stated otherwise.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <ShieldAlert size={18} className="text-amber-600 mt-1 flex-shrink-0" />
                <span><strong>Chargebacks:</strong> In the event of an unjustified chargeback, we reserve the right to suspend account access and pursue recovery of outstanding amounts and processing costs.</span>
              </li>
            </ul>
          </section>

          {/* Section 7: Subscriptions & In-App Purchases */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">7</span>
              <span>Subscriptions &amp; Mobile App Purchases</span>
            </h2>
            <p>
              For digital sub-products and mobile apps operating on subscription or paid models:
            </p>
            <ul className="space-y-2 ml-2 list-disc list-inside text-gray-700 text-sm sm:text-base">
              <li><strong>Billing Cycle:</strong> Recurring subscriptions are billed at the interval selected during signup (monthly or annually).</li>
              <li><strong>Management &amp; Cancellation:</strong> Subscriptions can be cancelled at any time through the Google Play Store (or respective marketplace) subscription manager. Cancellation stops renewal for the subsequent period.</li>
              <li><strong>Refunds:</strong> Governed by our dedicated <Link href="/refund-policy" className="text-primary font-medium hover:underline">Refund Policy</Link> (paid downloads are non-refundable; subscriptions follow in-app declaration terms).</li>
            </ul>
          </section>

          {/* Section 8: Post-Launch Warranty */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">8</span>
              <span>Post-Launch Engineering Warranty</span>
            </h2>
            <p>
              Completed custom engineering engagements include a <strong>complimentary 14 to 30-day bug-fix warranty period</strong> following production handover:
            </p>
            <p className="text-sm sm:text-base text-gray-600">
              During this window, any defects or discrepancies against the agreed Statement of Work are diagnosed and corrected free of charge. Out-of-scope feature additions or third-party API breaking changes are billed separately.
            </p>
          </section>

          {/* Section 9: Disclaimer of Warranties */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">9</span>
              <span>Disclaimer of Warranties (&ldquo;As-Is&rdquo;)</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              Except as expressly set forth in a signed Statement of Work, our website, published mobile applications, and services are provided on an <strong>&ldquo;as is&rdquo; and &ldquo;as available&rdquo;</strong> basis. To the maximum extent permitted by applicable law, we disclaim all implied warranties, including merchantability, fitness for a particular purpose, uninterrupted uptime, and non-infringement.
            </p>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              While we practice industry-standard technical methodologies to safeguard your data and applications, no digital transmission or electronic storage system is 100% impenetrable. <strong>We do not claim or warrant 100% absolute data security</strong>, and access is utilized at your own discretion.
            </p>
          </section>

          {/* Section 10: Limitation of Liability */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">10</span>
              <span>Limitation of Liability</span>
            </h2>
            <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-sm sm:text-base space-y-2 text-amber-950">
              <div className="flex items-center gap-2 font-bold text-amber-900">
                <ShieldAlert size={18} />
                <span>Liability Cap</span>
              </div>
              <p>
                To the maximum extent permitted by applicable law, the cumulative liability of the Engineer arising out of or related to these Terms, the website, applications, or services shall not exceed the total fees paid by you for the specific project milestone or product purchase in dispute during the preceding 3 months. In no event shall we be liable for indirect, incidental, punitive, or consequential damages.
              </p>
            </div>
          </section>

          {/* Section 11: Indemnification */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">11</span>
              <span>Indemnification</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              You agree to defend, indemnify, and hold harmless {name} and associated affiliates against any third-party claims, liabilities, damages, and legal costs arising from: (a) your misuse of our applications or services; (b) client-provided content, logos, or assets that infringe on third-party intellectual property; or (c) your breach of these Terms.
            </p>
          </section>

          {/* Section 12: Termination & Survival */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">12</span>
              <span>Termination &amp; Survival</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              We reserve the right to suspend or terminate your access to any application or service for material breach of these Terms, non-payment, or fraudulent activity. Upon termination, provisions regarding Intellectual Property, Confidentiality, Disclaimers, Limitation of Liability, and Indemnification shall survive.
            </p>
          </section>

          {/* Section 13: Governing Law & Jurisdiction */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">13</span>
              <span>Governing Law &amp; Jurisdiction</span>
            </h2>
            <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-2 text-sm sm:text-base">
              <div className="flex items-center gap-2 text-ink font-bold">
                <Scale size={18} className="text-primary" />
                <span>Applicable Laws of India</span>
              </div>
              <p className="text-gray-600 leading-relaxed">
                These Terms shall be governed by and construed in accordance with the laws of <strong>India</strong>. Both parties agree to first attempt resolution of any dispute through good-faith mutual consultation. Subject to any arbitration agreement in a signed SOW, courts in India shall have jurisdiction over legal disputes arising under these Terms.
              </p>
            </div>
          </section>

          {/* Section 14: Contact Information */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">14</span>
              <span>Contact Information</span>
            </h2>
            <p>
              For questions regarding these Terms &amp; Services, client agreements, or application licenses, please reach out to:
            </p>
            <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold text-ink">{name}</p>
                <p className="text-sm text-gray-500">Developer Entity: DevelopeOne Apps</p>
                <a href={`mailto:${email}`} className="text-sm text-primary font-medium hover:underline mt-1 inline-block">
                  {email}
                </a>
              </div>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-button bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-all w-fit"
              >
                <Mail size={16} />
                <span>Contact Engineer</span>
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-10 border-t border-white/10 text-sm">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {currentYear} {name} (DevelopeOne Apps). All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs sm:text-sm">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-white hover:underline">Terms &amp; Services</Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
