import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getPortfolioData } from "@/lib/content";
import {
  ArrowLeft,
  RefreshCw,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  Mail,
  Smartphone,
  XCircle,
  Clock,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Refund Policy | Rohit Vishwakarma",
  description:
    "Refund Policy for mobile applications (Google Play Store) and milestone payment terms for custom software engineering projects with Rohit Vishwakarma.",
};

export default function RefundPolicyPage() {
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
            <RefreshCw size={14} />
            <span>Applications &amp; Engineering Guarantees</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white">
            Refund Policy
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed">
            Transparent refund rules covering published mobile applications (Google Play Store) and milestone delivery protections for custom software engineering engagements.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-400">
            <span>Effective Date: October 1, 2026</span>
            <span>•</span>
            <span>Last Updated: October 2026</span>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-14 flex-1">
        <div className="space-y-12 leading-relaxed text-gray-700 text-base sm:text-lg">
          {/* Section 1: Mobile Applications (Play Store & Sub-Products) */}
          <section className="space-y-5">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">1</span>
              <span>Mobile Applications (Play Store &amp; Sub-Products)</span>
            </h2>
            <p>
              For mobile applications published by <strong>{name}</strong> (DevelopeOne Apps) on the Google Play Store or other digital app marketplaces, refunds and pricing are governed strictly by the product model:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Premium / Paid Apps */}
              <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between space-y-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold mb-3">
                    <XCircle size={12} />
                    <span>Non-Refundable</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-ink">Premium / Paid Apps</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    Premium and paid apps purchased directly from the Google Play Store are <strong>strictly non-refundable</strong> once purchased and downloaded.
                  </p>
                </div>
                <p className="text-xs text-gray-500 pt-3 border-t border-gray-100">
                  Please review screenshots, feature descriptions, and system requirements carefully before purchasing.
                </p>
              </div>

              {/* Freemium / Subscription Apps */}
              <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between space-y-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-primary text-xs font-semibold mb-3">
                    <Clock size={12} />
                    <span>Per App Declaration</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-ink">Freemium / Subscription Apps</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    Freemium and subscription-based apps are <strong>refundable as per the specific in-app declaration</strong>.
                  </p>
                </div>
                <p className="text-xs text-gray-500 pt-3 border-t border-gray-100">
                  Always check the individual app&rsquo;s subscription terms and refund declaration prior to purchasing.
                </p>
              </div>

              {/* Free Apps */}
              <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between space-y-3">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold mb-3">
                    <CheckCircle2 size={12} />
                    <span>100% Free Forever</span>
                  </div>
                  <h3 className="font-heading font-bold text-lg text-ink">Free Apps</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                    Free applications are <strong>completely 100% free</strong> with <strong>no upfront cost</strong> and <strong>no hidden charges</strong>.
                  </p>
                </div>
                <p className="text-xs text-gray-500 pt-3 border-t border-gray-100">
                  Enjoy complete access to provided features with zero financial obligation.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Custom Engineering Milestone Philosophy */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">2</span>
              <span>Custom Engineering Milestone Philosophy</span>
            </h2>
            <p>
              For bespoke software engineering engagements, projects are structured into <strong>testable, verified milestones</strong> to ensure full transparency and alignment before funds are finalized.
            </p>
            <p>
              You only accept and fund each project phase after reviewing the work against the agreed specification. This prevents surprises and ensures you receive exactly what you envisioned.
            </p>
          </section>

          {/* Section 3: Deposit & Kickoff */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">3</span>
              <span>Deposit &amp; Project Kickoff Phase</span>
            </h2>
            <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 font-bold text-ink">
                <CheckCircle2 size={18} className="text-emerald-500" />
                <span>Pre-Commencement Cancellation</span>
              </div>
              <p className="text-sm sm:text-base text-gray-600">
                If you request project cancellation <strong>before any active architectural work, codebase setup, or sprint kickoff has occurred</strong>, you are entitled to a <strong>100% refund</strong> of your initial deposit, less any non-refundable payment gateway transaction fees (typically 2.9% - 3.5%).
              </p>
            </div>
            <div className="p-5 rounded-2xl bg-gray-50 border border-gray-200 text-sm sm:text-base space-y-2 text-gray-700">
              <div className="flex items-center gap-2 font-bold text-ink">
                <AlertCircle size={18} className="text-amber-500" />
                <span>Active Sprint Initiation</span>
              </div>
              <p>
                Once discovery workshops, system architecture, Git repository setups, and active development have commenced, the initial deposit is applied toward dedicated development hours and is non-refundable.
              </p>
            </div>
          </section>

          {/* Section 4: Milestone Approvals */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">4</span>
              <span>Milestone Approvals &amp; Completed Work</span>
            </h2>
            <p>
              Once a milestone is demonstrated, deployed to staging/testing, reviewed, and formally approved by you:
            </p>
            <ul className="space-y-2.5 ml-2">
              <li className="flex items-start gap-2.5">
                <span className="text-primary font-bold">•</span>
                <span><strong>Approved Deliverables:</strong> Payments made for accepted milestones are final and non-refundable, as the code, assets, and intellectual property for that milestone have been delivered.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-primary font-bold">•</span>
                <span><strong>Unstarted Future Milestones:</strong> If you decide to pause or terminate the project mid-engagement, you are under no obligation to pay for subsequent, unstarted project phases. Any prepaid funds allocated specifically to future, unstarted sprints will be refunded promptly.</span>
              </li>
            </ul>
          </section>

          {/* Section 5: Warranty */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">5</span>
              <span>14–30 Day Quality Guarantee &amp; Bug Warranty</span>
            </h2>
            <div className="p-5 rounded-2xl bg-[#E6F2FF]/60 border border-primary/20 space-y-3">
              <div className="flex items-center gap-2 text-primary font-bold text-base">
                <ShieldCheck size={20} />
                <span>Zero-Cost Post-Launch Bug Resolution</span>
              </div>
              <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                Rather than forcing refunds over unexpected edge cases or staging bugs, every project handover includes a <strong>complimentary 14 to 30-day warranty window</strong>. If any code fails to function according to the agreed Statement of Work, I fix it promptly at zero additional cost.
              </p>
            </div>
          </section>

          {/* Section 6: How to Request */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">6</span>
              <span>How to Request a Cancellation or Refund</span>
            </h2>
            <p>
              To request a cancellation or discuss a refund on uncommenced milestones:
            </p>
            <ol className="list-decimal list-inside space-y-2 ml-2 text-gray-700">
              <li>Submit a written cancellation notice by email to <a href={`mailto:${email}`} className="text-primary font-medium hover:underline">{email}</a> with the subject line <strong>&ldquo;Project Cancellation &amp; Refund Request&rdquo;</strong>.</li>
              <li>Include your project name, invoice reference, and reason for the request.</li>
              <li>I will review the request within <strong>2 business days</strong> and schedule a brief sync to reconcile delivered milestones and process any eligible balance.</li>
            </ol>
            <p className="text-sm text-gray-500">
              Approved refunds are returned via the original payment method within 5–7 business days.
            </p>
          </section>

          {/* Section 7: Questions */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">7</span>
              <span>Need Help or Have Questions?</span>
            </h2>
            <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-bold text-ink">Have questions regarding app purchases or project billing?</p>
                <p className="text-sm text-gray-500">Reach out directly anytime for an open, collaborative discussion.</p>
                <a href={`mailto:${email}`} className="text-sm text-primary font-medium hover:underline mt-1 inline-block">
                  {email}
                </a>
              </div>
              <a
                href={`mailto:${email}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-button bg-primary hover:bg-primary-hover text-white text-sm font-semibold transition-all w-fit"
              >
                <Mail size={16} />
                <span>Contact {name.split(" ")[0]}</span>
              </a>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-black text-gray-400 py-10 border-t border-white/10 text-sm">
        <div className="max-w-4xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>&copy; {currentYear} {name}. All rights reserved.</p>
          <div className="flex items-center gap-6 text-xs sm:text-sm">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms &amp; Services</Link>
            <Link href="/refund-policy" className="text-white hover:underline">Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
