import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getPortfolioData } from "@/lib/content";
import {
  ArrowLeft,
  Shield,
  Smartphone,
  Lock,
  Database,
  Radio,
  FileCheck2,
  Trash2,
  Baby,
  Mail,
  CheckCircle2,
  ExternalLink,
  AlertCircle,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Universal Privacy Policy | Rohit Vishwakarma (DevelopeOne Apps)",
  description:
    "Universal Privacy Policy covering all web services, mobile applications (Android & iOS), SaaS tools, and sub-products developed by Rohit Vishwakarma / DevelopeOne Apps.",
};

export default function PrivacyPolicyPage() {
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
            <Shield size={14} />
            <span>Web Services &amp; Mobile Sub-Products</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white">
            Privacy Policy
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed">
            Your privacy, source code security, and personal data confidentiality are treated with utmost priority.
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
          {/* Section 1: Scope & Covered Products */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">1</span>
              <span>Scope &amp; Covered Products</span>
            </h2>
            <p>
              This Privacy Policy applies to this website and all digital software products, mobile applications (Android &amp; iOS), Flutter apps, SaaS tools, and sub-products published or maintained by <strong>{name}</strong> (operating also under developer entities such as <strong>DevelopeOne Apps</strong> / <strong>developeoneapps</strong>), unless a specific product explicitly provides its own separate privacy policy.
            </p>
            <p>
              Depending on whether you use our website or download one of our mobile applications, the following categories of information may be handled:
            </p>
            <ul className="space-y-3 ml-2">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-primary mt-1 flex-shrink-0" />
                <span><strong>No Account / Local-First Products:</strong> Most of our mobile utility apps operate on a local-first architecture. They store data strictly on your device (via SharedPreferences, SQLite, Room, or local cache) and do not transmit your user data to external private servers.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-primary mt-1 flex-shrink-0" />
                <span><strong>Technical &amp; Diagnostic Data:</strong> Mobile OS version, device manufacturer, device model, language settings, app version, and anonymized crash logs generated when an app experiences an unexpected error.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-primary mt-1 flex-shrink-0" />
                <span><strong>Advertising Identifiers (Where Ads Are Present):</strong> For ad-supported free applications, third-party advertising SDKs may read standard non-permanent advertising identifiers (such as Android Advertising ID or IDFA) to serve compliant advertisements.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 size={18} className="text-primary mt-1 flex-shrink-0" />
                <span><strong>Client &amp; Consulting Data:</strong> For software engineering clients, contact emails, technical roadmaps, staging credentials, and NDA-protected business documentation provided voluntarily.</span>
              </li>
            </ul>
          </section>

          {/* Section 2: Mobile App Permissions */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">2</span>
              <span>Mobile Device Permissions (Android &amp; iOS)</span>
            </h2>
            <p>
              Sub-Products published on Google Play or other app marketplaces may request runtime operating system permissions. Permissions are requested <strong>strictly when required to perform a feature you initiate</strong>:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-sm">
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <p className="font-bold text-ink flex items-center gap-2">
                  <Smartphone size={16} className="text-primary" /> Camera / Photos
                </p>
                <p className="mt-1 text-gray-600 text-xs sm:text-sm">
                  Requested only if the app includes camera capture, QR scanning, or photo attachment features. Images remain on your device unless you explicitly upload or share them.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <p className="font-bold text-ink flex items-center gap-2">
                  <Radio size={16} className="text-primary" /> Notifications
                </p>
                <p className="mt-1 text-gray-600 text-xs sm:text-sm">
                  Used solely for user-requested reminders, alerts, or core app status updates. You can disable notifications anytime in device settings.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <p className="font-bold text-ink flex items-center gap-2">
                  <Database size={16} className="text-primary" /> Storage / Files
                </p>
                <p className="mt-1 text-gray-600 text-xs sm:text-sm">
                  Used exclusively to save, export, or open user-generated files (e.g., PDF exports, local database backups) chosen by you.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white border border-gray-200">
                <p className="font-bold text-ink flex items-center gap-2">
                  <Shield size={16} className="text-primary" /> Network Access
                </p>
                <p className="mt-1 text-gray-600 text-xs sm:text-sm">
                  Used to fetch public data, sync cloud records (where applicable), verify license status, or deliver remote bug fixes.
                </p>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-3 mt-4">
              <p className="text-sm sm:text-base text-ink leading-relaxed">
                <strong>Android Manifest Permissions Scope:</strong> Our applications are not limited solely to the permissions highlighted above. Depending on the specific features and functionalities of a given application, our apps may request permissions defined in the official{" "}
                <a
                  href="https://developer.android.com/reference/android/Manifest.permission"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <span>Android Manifest Permissions Specification</span>
                  <ExternalLink size={13} />
                </a>
                . We always obtain your explicit consent before requesting or accessing any permission required for app functionality. The purpose and necessity of each requested permission are clearly explained within the in-app consent dialog or prominent disclosure notice prior to use.
              </p>
              <div className="p-4 rounded-xl bg-amber-50/80 border border-amber-200/80 text-xs sm:text-sm text-amber-950 flex items-start gap-3">
                <AlertCircle size={18} className="text-amber-600 mt-0.5 flex-shrink-0" />
                <p>
                  <strong>Important Notice:</strong> If you do not agree with any permission request, data handling practice, or collection terms outlined in this policy or within an individual application&rsquo;s consent disclaimers, we recommend that you do not install, access, or continue using our applications and services.
                </p>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-gray-500">
              You can grant, review, or revoke any permission at any time through your device&rsquo;s <em>Settings &gt; Apps &gt; [App Name] &gt; Permissions</em> menu.
            </p>
          </section>

          {/* Section 3: Third-Party SDKs & Services */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">3</span>
              <span>Third-Party Services &amp; SDKs</span>
            </h2>
            <p>
              Our Sub-Products may integrate industry-standard third-party SDKs to provide analytics, crash reporting, monetization, or cloud infrastructure:
            </p>
            <ul className="space-y-2 ml-2 list-disc list-inside text-gray-700">
              <li><strong>Google Play Services:</strong> Core system APIs, security checks, and billing infrastructure.</li>
              <li><strong>Firebase (Analytics &amp; Crashlytics):</strong> Anonymized diagnostic logs to detect and repair device-specific app crashes.</li>
              <li><strong>Google AdMob:</strong> Compliant advertising services for free ad-supported applications.</li>
              <li><strong>Google Play In-App Billing:</strong> Secure purchase and subscription processing. We do not store or process payment card details.</li>
              <li><strong>Cloudflare / GitHub:</strong> Web hosting, API endpoints, and DNS management.</li>
            </ul>
            <p>
              Each third-party service operates under its respective privacy terms. We do not sell or trade user data to data brokers.
            </p>
          </section>

          {/* Section 4: Children's Privacy */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">4</span>
              <span>Children&rsquo;s Privacy (COPPA &amp; GDPR-K)</span>
            </h2>
            <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-2.5">
              <div className="flex items-center gap-2 text-ink font-bold">
                <Baby size={18} className="text-primary" />
                <span>Protection of Minors</span>
              </div>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Unless explicitly stated in an application&rsquo;s store listing as designed for children, our services and Sub-Products are not intended for children under the age of 13 (or under 16 in the European Economic Area).
              </p>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                We do not knowingly collect personal information from children. If you believe an app has inadvertently collected data from a minor, please contact us immediately and we will promptly purge the information.
              </p>
            </div>
          </section>

          {/* Section 5: Client Code Confidentiality */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">5</span>
              <span>Client Consulting &amp; Codebase Confidentiality</span>
            </h2>
            <p>
              For clients engaging {name} for bespoke software engineering, mobile architecture, or AI acceleration:
            </p>
            <div className="p-5 rounded-2xl bg-[#E6F2FF]/60 border border-primary/20 space-y-2">
              <div className="flex items-center gap-2 text-primary font-bold">
                <Lock size={18} />
                <span>NDA &amp; Intellectual Property Integrity</span>
              </div>
              <p className="text-sm sm:text-base text-ink/90 leading-relaxed">
                Client proprietary algorithms, database schemas, internal documentation, and custom software codebases are protected under strict professional confidentiality. Mutual Non-Disclosure Agreements (NDAs) are routinely honored.
              </p>
            </div>
          </section>

          {/* Section 6: Data Retention, Security & Deletion (Google Play Data Safety) */}
          <section id="data-deletion" className="space-y-4 scroll-mt-24">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">6</span>
              <span>Data Security, Retention &amp; User Deletion Requests</span>
            </h2>
            <p>
              <strong>Data Security &amp; Encryption in Transit:</strong> All communications between our mobile applications, backend services, and third-party APIs are encrypted in transit using industry-standard <strong>HTTPS and Transport Layer Security (TLS 1.2 / TLS 1.3)</strong> protocols. On-device local storage is safeguarded within the app&rsquo;s sandboxed operating system environment.
            </p>

            <div className="p-4 rounded-xl bg-gray-50 border border-gray-200 text-xs sm:text-sm text-gray-700 space-y-1.5">
              <p>
                <strong>Security Practice &amp; Disclaimer:</strong> We practice and maintain industry-standard security methodologies, technical measures, and encryption protocols to protect your personal information against unauthorized access, loss, or disclosure. However, no method of electronic transmission over the internet or method of digital storage can be guaranteed to be 100% impenetrable. While we make every reasonable commercial effort to safeguard your data, <strong>we do not claim or guarantee 100% absolute data security</strong>, and any data transmission is undertaken at your own risk.
              </p>
            </div>

            <p>
              We retain data only as long as necessary to provide requested app features, fulfill contractual deliverables, or comply with statutory accounting requirements.
            </p>
            <div className="p-5 rounded-2xl bg-white border border-gray-200 shadow-sm space-y-3">
              <div className="flex items-center gap-2 font-bold text-ink">
                <Trash2 size={18} className="text-rose-500" />
                <span>How to Request Account or Data Deletion</span>
              </div>
              <p className="text-sm sm:text-base text-gray-600">
                In compliance with Google Play Store data safety standards and GDPR/CCPA regulations, you have the right to request the deletion of your account or any data stored in connection with our Sub-Products:
              </p>
              <ol className="list-decimal list-inside text-sm sm:text-base text-gray-700 space-y-1.5 ml-2">
                <li>Send an email to <a href={`mailto:${email}`} className="text-primary font-medium hover:underline">{email}</a>.</li>
                <li>Set the subject to: <strong>&ldquo;Data Deletion Request - [App/Product Name]&rdquo;</strong>.</li>
                <li>Include your account identifier, email, or device ID (if applicable).</li>
              </ol>
              <p className="text-xs text-gray-500">
                Your request will be processed, and associated cloud records deleted, within <strong>14 business days</strong>. Local on-device data can be immediately removed by uninstalling the application or clearing storage in device settings.
              </p>
            </div>
          </section>

          {/* Section 7: Updates to this Policy */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">7</span>
              <span>Modifications to this Universal Policy</span>
            </h2>
            <p>
              As new Sub-Products, apps, and features are launched, this policy may be revised to reflect technological or regulatory updates. The most current version will always be accessible at this URL with an updated Effective Date. Continued use of any Sub-Product after updates constitute acceptance of the revised policy.
            </p>
          </section>

          {/* Section 8: Contact */}
          <section className="space-y-4">
            <h2 className="font-heading font-bold text-xl sm:text-2xl text-ink flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-sm font-bold">8</span>
              <span>Contact Information &amp; Data Officer</span>
            </h2>
            <p>
              For privacy inquiries, sub-product permissions questions, or data rights requests, please contact:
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
                <span>Contact Developer</span>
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
            <Link href="/privacy-policy" className="text-white hover:underline">Privacy Policy</Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms &amp; Services</Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">Refund Policy</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
