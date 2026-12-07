import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, Mail, ShieldAlert, Trash2 } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy Policy: Sugar AI | Developone Apps",
  description:
    "Dedicated Privacy Policy for Sugar AI (com.developoneapps.characterchat) by Developone Apps, detailing data collection, permissions, 18+ age policy, third-party SDKs, and deletion requests.",
};

const SECTIONS = [
  { id: "scope", label: "1. Scope & Covered Data" },
  { id: "permissions", label: "2. Device Permissions" },
  { id: "third-party", label: "3. Third-Party Services" },
  { id: "age-requirement", label: "4. 18+ Age Requirement" },
  { id: "integrity", label: "5. Integrity & Moderation" },
  { id: "data-deletion", label: "6. Security & Deletion" },
  { id: "modifications", label: "7. Policy Updates" },
  { id: "contact", label: "8. Contact & Data Officer" },
] as const;

const PERMISSIONS = [
  {
    title: "Internet & Network State",
    codes: "INTERNET, ACCESS_NETWORK_STATE",
    description:
      "Required for authentication, syncing user profiles and chat history, generating AI replies and images, verifying billing entitlements, and loading ads.",
  },
  {
    title: "Notifications & Vibration",
    codes: "POST_NOTIFICATIONS, VIBRATE",
    description:
      "Used solely for optional engagement reminders and in-app chat updates when permitted by you. You can mute individual companion chats inside the app or disable notifications anytime in device settings.",
  },
  {
    title: "Google Play Billing",
    codes: "com.android.vending.BILLING",
    description:
      "Required by Google Play Store to process optional Premium subscriptions and virtual currency (Diamonds / Bills) packs.",
  },
  {
    title: "Advertising ID",
    codes: "com.google.android.gms.permission.AD_ID",
    description:
      "Used solely by Google Mobile Ads on Freemium tiers to serve and measure ads in compliance with consent laws. Active Premium subscribers have ads disabled.",
  },
] as const;

const DELETION_MATRIX = [
  {
    dataType: "Account Profile (users: name, email, photo URL, device ID, preferences, age/gender settings)",
    action: "Permanently Deleted",
    retention: "Within 14 business days of request",
  },
  {
    dataType: "Chat Threads & Messages (chats/*/messages)",
    action: "Permanently Deleted",
    retention: "Within 14 business days (or immediately via in-app Delete Chat / Delete All Chats)",
  },
  {
    dataType: "Custom AI Companions & Prompts (custom_companions)",
    action: "Permanently Deleted",
    retention: "Within 14 business days",
  },
  {
    dataType: "Safety Reports & Feedback (character_reports, roleplay_feedback)",
    action: "Anonymized / Retained for safety audit (unlinked from active account)",
    retention: "Up to 12 months for abuse prevention",
  },
  {
    dataType: "Purchase & Subscription Logs (iap_transactions)",
    action: "Retained (non-card metadata only: product ID, plan, timestamp, status)",
    retention: "Retained as required by statutory financial/tax accounting & Play Billing dispute rules",
  },
] as const;

const focusRingClass =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A70EB]";

export default function SugarAiPrivacyPolicyPage() {
  const developerName = "Developone Apps";
  const developerHandle = "developeoneapps";
  const appName = "Sugar AI";
  const packageId = "com.developoneapps.characterchat";
  const email = "developeoneapps@gmail.com";
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-white text-[#101314] flex flex-col font-sans">
      <a
        href="#main-content"
        className={`sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-button focus:bg-[#0A70EB] focus:text-white focus:text-sm focus:font-semibold ${focusRingClass}`}
      >
        Skip to privacy policy
      </a>

      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-[#12151D] border-b border-white/10 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 min-h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className={`inline-flex items-center gap-2 min-h-[44px] px-2 -ml-2 rounded-button text-sm font-medium text-[#D1D5DB] hover:text-white active:text-white transition-colors group ${focusRingClass}`}
          >
            <ArrowLeft
              size={16}
              aria-hidden="true"
              className="group-hover:-translate-x-0.5 transition-transform"
            />
            <span>Back to {developerName}</span>
          </Link>
          <span className="text-xs font-semibold text-[#D1D5DB] truncate">
            {appName} Legal
          </span>
        </div>
      </header>

      {/* Document Hero Banner */}
      <section className="bg-[#12151D] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <p className="text-sm font-semibold text-[#60A5FA] mb-2">
            {developerName} ({developerHandle})
          </p>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight text-white">
            Privacy Policy: {appName}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#D1D5DB] max-w-2xl leading-relaxed">
            Your privacy, data confidentiality, and safety are treated with the highest priority.
          </p>

          <dl className="mt-8 pt-6 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div>
              <dt className="text-xs text-[#9CA3AF]">Application</dt>
              <dd className="mt-0.5 font-medium text-white">{appName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#9CA3AF]">Package ID</dt>
              <dd className="mt-0.5 font-mono text-xs sm:text-sm text-white break-all">
                {packageId}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#9CA3AF]">Effective Date</dt>
              <dd className="mt-0.5 font-medium text-white">October 1, 2026</dd>
            </div>
            <div>
              <dt className="text-xs text-[#9CA3AF]">Last Updated</dt>
              <dd className="mt-0.5 font-medium text-white">December 2026</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Content with Section Index */}
      <main
        id="main-content"
        className="max-w-5xl w-full mx-auto px-4 sm:px-6 py-10 sm:py-14 flex-1"
      >
        <div className="grid grid-cols-1 lg:grid-cols-[230px_1fr] gap-8 lg:gap-12 items-start">
          {/* Section Navigation */}
          <aside className="lg:sticky lg:top-24 border border-[#E5E7EB] rounded-card bg-[#F9FAFB] p-4">
            <p className="font-heading font-bold text-xs uppercase tracking-wider text-[#4B5563] mb-3">
              Policy Contents
            </p>
            <nav aria-label="Privacy policy sections">
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1">
                {SECTIONS.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className={`flex items-center min-h-[44px] px-2.5 rounded-button text-sm text-[#374151] hover:text-[#085EC7] hover:bg-white active:bg-[#E6F2FF] transition-colors ${focusRingClass}`}
                    >
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Legal Copy */}
          <div className="space-y-12 leading-relaxed text-[#374151] text-base min-w-0">
            {/* Section 1 */}
            <section id="scope" className="space-y-4 scroll-mt-24">
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#101314] pb-2 border-b border-[#E5E7EB]">
                1. Scope &amp; Covered Products
              </h2>
              <p>
                This Privacy Policy applies to the <strong>{appName}</strong> mobile application (Android and iOS, package ID{" "}
                <code className="font-mono text-sm bg-[#F3F4F6] px-1.5 py-0.5 rounded break-all">
                  {packageId}
                </code>
                ) and related web compliance pages published and maintained by <strong>{developerName}</strong> ({developerHandle}). When you use {appName}, the following categories of information may be processed or stored:
              </p>

              <ul className="space-y-4 list-disc pl-5">
                <li>
                  <strong>Account &amp; Profile Identifiers:</strong>
                  <ul className="mt-2 space-y-1.5 list-[circle] pl-5 text-sm sm:text-base">
                    <li>
                      <em>Google Sign-In (OAuth via Firebase Authentication):</em> Display name (required), email address (optional, only collected if signing in with Google rather than Guest mode), profile photo URL, and Firebase User ID (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">ownerUid</code>).
                    </li>
                    <li>
                      <em>Guest Mode (Anonymous Auth / Persistent Device Profile):</em> A required display name entered during onboarding, an auto-generated Firebase anonymous identifier, and a persistent app/device identifier (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">deviceId</code>), requiring no email or password.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Onboarding &amp; Personalization Preferences:</strong> Required age confirmation (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">18+</code> / Other info), user gender identity (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">gender</code>), companion gender preference (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">lookingFor</code>, categorized under <em>Sexual orientation</em> / companion matching preference in Google Play Data Safety), preferred companion age range, visual style, vibe, interests, app language, theme preference, and virtual currency/quota balances stored in Cloud Firestore and local app preferences via <code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">SharedPreferences</code>. Local companion search filtering stays strictly on-device and is not uploaded as search history.
                </li>
                <li>
                  <strong>AI Chat Conversations, Roleplay &amp; Custom Companions:</strong> Optional user-initiated chat messages exchanged with AI companions or roleplay characters, custom companion definitions and prompts created by you, and generated image/scene requests. Conversation threads are stored per user in Cloud Firestore until deleted by the user. Chat prompts are transmitted securely over HTTPS to AI text and image generation providers solely to return your requested replies and artwork.
                </li>
                <li>
                  <strong>Approximate Location (IP-Based Region Only, No GPS):</strong> When setting up a profile or opening purchase/subscription screens, {appName} performs a best-effort HTTPS lookup via IP geolocation services to estimate approximate <code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">city</code>, <code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">country</code>, and coarse coordinates (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">lat</code>/<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">lng</code>). Google Mobile Ads SDK (AdMob) also derives approximate coarse location from IP/network signals. {appName} does <strong>not</strong> request Android OS fine or coarse GPS location permissions.
                </li>
                <li>
                  <strong>Purchase, Subscription &amp; Paywall Analytics:</strong> Optional non-sensitive transaction records (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">iap_transactions</code> when a purchase is made) and interaction/paywall logs (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">subscription_open_logs</code>), including product/plan identifiers, purchase status, platform, and user region. All payment card and billing credentials are processed exclusively by Google Play In-App Billing; {developerName} never accesses or stores payment card details.
                </li>
                <li>
                  <strong>Moderation Reports &amp; Roleplay Feedback:</strong> Optional content flags or safety reports submitted via in-app Report controls (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">character_reports</code>) and optional roleplay requests (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">roleplay_feedback</code>).
                </li>
                <li>
                  <strong>Crash Logs, Diagnostics &amp; App Interactions:</strong> Technical platform metadata (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">android</code>/<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">ios</code>), app version, language/locale preference, and SDK-level crash logs, diagnostics, and ad interaction metrics automatically collected and shared by the <strong>Google Mobile Ads (AdMob) SDK</strong> for stability, analytics, ad delivery, and fraud prevention.
                </li>
                <li>
                  <strong>Advertising Identifiers (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">AD_ID</code>, Freemium / Ad-Supported Tiers):</strong> The Google Mobile Ads SDK (AdMob) and Google User Messaging Platform (UMP) read your device&rsquo;s resettable Android Advertising ID (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">com.google.android.gms.permission.AD_ID</code>) and interaction signals for <strong>Advertising or marketing</strong>, <strong>Analytics</strong>, and <strong>Fraud prevention, security, and compliance</strong>. Active Premium subscribers have in-app ads disabled.
                </li>
              </ul>
            </section>

            {/* Section 2 */}
            <section id="permissions" className="space-y-4 scroll-mt-24">
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#101314] pb-2 border-b border-[#E5E7EB]">
                2. Mobile Device Permissions (Android &amp; iOS)
              </h2>
              <p>
                {appName} requests only the permissions required for core app functionality:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {PERMISSIONS.map((perm) => (
                  <div
                    key={perm.title}
                    className="p-4 sm:p-5 rounded-card bg-[#F9FAFB] border border-[#E5E7EB] space-y-2"
                  >
                    <h3 className="font-heading font-bold text-base text-[#101314]">
                      {perm.title}
                    </h3>
                    <p className="font-mono text-xs text-[#085EC7] break-all">
                      {perm.codes}
                    </p>
                    <p className="text-sm text-[#4B5563] leading-relaxed">
                      {perm.description}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-sm text-[#4B5563]">
                You can review, grant, or revoke permissions at any time through your device&rsquo;s{" "}
                <strong>Settings &gt; Apps &gt; {appName} &gt; Permissions</strong> menu. If you do not agree with any data handling practice outlined in this policy or the in-app consent notice, please do not install or continue using the application.
              </p>
            </section>

            {/* Section 3 */}
            <section id="third-party" className="space-y-4 scroll-mt-24">
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#101314] pb-2 border-b border-[#E5E7EB]">
                3. Third-Party Services &amp; SDKs
              </h2>
              <p>
                {appName} integrates trusted third-party infrastructure providers strictly to operate app features, billing, AI generation, cloud storage, and advertising:
              </p>
              <ul className="space-y-2.5 list-disc pl-5">
                <li>
                  <strong>Google Play Services &amp; Google Play In-App Billing:</strong> Core Android security checks, authentication helpers, and secure purchase/subscription processing. We do not store payment card numbers or banking data.
                </li>
                <li>
                  <strong>Firebase (Authentication &amp; Cloud Firestore):</strong> Secure user authentication (Google Sign-In and Guest mode), user profiles, wallet/quota balances, chat threads, and configuration syncing.
                </li>
                <li>
                  <strong>Google AdMob &amp; Google UMP Consent SDK:</strong> Privacy consent prompts and ad serving (Banner, Native, Interstitial, and Rewarded Video ads) for non-Premium users. Google Mobile Ads may automatically collect and share Advertising ID (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">AD_ID</code>), approximate IP location, app/ad interactions, crash logs, and diagnostics for advertising, analytics, and fraud prevention.
                </li>
                <li>
                  <strong>Cloudflare Workers &amp; Cloudflare R2 Storage:</strong> API gateways, privacy/compliance pages, and hosted media storage for generated or companion imagery.
                </li>
                <li>
                  <strong>AI Text &amp; Image Inference APIs:</strong> Generation of AI companion text responses and requested artwork based strictly on active conversation context and user prompts.
                </li>
                <li>
                  <strong>IP Geolocation Services (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">ipwho.is</code>, <code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">ipapi.co</code>):</strong> Best-effort IP-based country/city lookup for regional pricing and purchase analytics without accessing OS GPS sensors.
                </li>
              </ul>
              <p>
                Each third-party provider operates under its respective privacy terms. {developerName} does <strong>not</strong> sell or trade your personal data to data brokers.
              </p>
            </section>

            {/* Section 4 */}
            <section id="age-requirement" className="space-y-4 scroll-mt-24">
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#101314] pb-2 border-b border-[#E5E7EB]">
                4. Age Requirement (18+ Only) &amp; Child Protection (COPPA &amp; GDPR-K)
              </h2>
              <div className="p-5 rounded-card bg-[#E6F2FF] border border-[#0A70EB]/25 space-y-2.5">
                <div className="flex items-center gap-2 font-heading font-bold text-[#101314]">
                  <ShieldAlert size={18} aria-hidden="true" className="text-[#085EC7] flex-shrink-0" />
                  <span>Strictly for Adults (18+)</span>
                </div>
                <p className="text-sm sm:text-base text-[#101314] leading-relaxed">
                  <strong>{appName} is strictly intended for adults aged 18 years and older.</strong> We do not knowingly collect, solicit, or allow accounts from anyone under the age of 18 (including under 13 or under 16 under COPPA and GDPR-K). Users must explicitly confirm that they are 18+ years old during onboarding before accessing the app.
                </p>
                <p className="text-sm sm:text-base text-[#101314] leading-relaxed">
                  If we learn that a minor has accessed {appName} or submitted personal data, we will promptly terminate access and delete all associated cloud records upon request at{" "}
                  <a
                    href={`mailto:${email}`}
                    className={`text-[#085EC7] font-semibold underline underline-offset-2 hover:text-[#101314] ${focusRingClass}`}
                  >
                    {email}
                  </a>
                  .
                </p>
              </div>
            </section>

            {/* Section 5 */}
            <section id="integrity" className="space-y-4 scroll-mt-24">
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#101314] pb-2 border-b border-[#E5E7EB]">
                5. Software Integrity, Confidentiality &amp; Safety Moderation
              </h2>
              <p>
                {developerName} protects backend configurations, API keys, and user database records under strict access rules and industry-standard engineering practices. In accordance with our End User Agreement (EULA), user-created prompts, custom characters, or reports flagged for safety or policy violations may be reviewed and removed to keep the service compliant with applicable laws and Google Play Store policies.
              </p>
            </section>

            {/* Section 6 */}
            <section id="data-deletion" className="space-y-5 scroll-mt-24">
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#101314] pb-2 border-b border-[#E5E7EB]">
                6. Data Security, Retention &amp; User Deletion Requests
              </h2>

              <div className="space-y-3">
                <h3 className="font-heading font-bold text-lg text-[#101314]">
                  Data Security &amp; Encryption in Transit
                </h3>
                <p>
                  All communications between {appName}, Firebase, AI APIs, Cloudflare endpoints, and Google Play Services are encrypted in transit using industry-standard <strong>HTTPS / Transport Layer Security (TLS 1.2 / TLS 1.3)</strong>. Local app settings and cache remain sandboxed within the mobile operating system.
                </p>
              </div>

              <div className="p-4 rounded-card bg-[#F9FAFB] border border-[#E5E7EB] text-sm text-[#4B5563]">
                <p>
                  <strong className="text-[#101314]">Security Practice &amp; Disclaimer:</strong> We implement industry-standard technical safeguards and Firestore security rules to protect your information against unauthorized access, loss, or disclosure. However, no electronic transmission or cloud storage method can be guaranteed 100% impenetrable; therefore, data transmission is undertaken with that standard industry understanding.
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-heading font-bold text-lg text-[#101314]">
                  Data Retention
                </h3>
                <p>
                  We retain account profiles, chat history, and custom companions only for as long as your account remains active or as needed to provide the service. You may delete individual chats, clear all chats, or request full account deletion at any time. Payment and subscription audit records (<code className="font-mono text-xs sm:text-sm bg-[#F3F4F6] px-1 py-0.5 rounded">iap_transactions</code>) may be retained only as required to resolve billing disputes, prevent fraud, or satisfy statutory tax/accounting obligations.
                </p>
              </div>

              <div className="p-5 rounded-card bg-white border border-[#E5E7EB] space-y-4">
                <div className="flex items-center gap-2 font-heading font-bold text-[#101314]">
                  <Trash2 size={18} aria-hidden="true" className="text-[#085EC7] flex-shrink-0" />
                  <span>How to Request Account or Data Deletion</span>
                </div>
                <p className="text-sm sm:text-base text-[#374151]">
                  You can delete your data in two ways:
                </p>
                <ol className="list-decimal pl-5 space-y-3 text-sm sm:text-base text-[#374151]">
                  <li>
                    <strong>Delete Full Account &amp; Cloud Data:</strong>
                    <ul className="mt-1.5 space-y-1.5 list-disc pl-5">
                      <li>
                        <strong>In-App:</strong> Open {appName}, tap your <strong>Profile</strong> avatar, scroll to <strong>Settings &gt; Delete Account</strong>, select a reason, and tap <strong>Send Request</strong>.
                      </li>
                      <li>
                        <strong>Email (Without Opening the App):</strong> Send an email to{" "}
                        <a
                          href={`mailto:${email}?subject=Data%20Deletion%20Request%20-%20Sugar%20AI`}
                          className={`text-[#085EC7] font-medium underline underline-offset-2 hover:text-[#101314] ${focusRingClass}`}
                        >
                          {email}
                        </a>{" "}
                        with the subject <strong>Data Deletion Request - Sugar AI</strong> and include your Google Sign-In email address or Guest User ID / Device ID. Verified requests are processed within <strong>14 business days</strong>.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Delete Chat Data Without Deleting Your Account:</strong>
                    <ul className="mt-1.5 space-y-1.5 list-disc pl-5">
                      <li>
                        <strong>Single Chat:</strong> Open the companion&rsquo;s profile (<code className="font-mono text-xs bg-[#F3F4F6] px-1 py-0.5 rounded">...</code> menu) and tap <strong>Delete Chat</strong> (or <strong>Reset Chat</strong>).
                      </li>
                      <li>
                        <strong>All Chats:</strong> Go to <strong>Profile &gt; Delete All Chats</strong> to permanently erase all conversation threads while keeping your account active.
                      </li>
                    </ul>
                  </li>
                </ol>
                <p className="text-xs sm:text-sm text-[#4B5563]">
                  Uninstalling the app or clearing app storage from device settings immediately removes locally cached data (<code className="font-mono text-xs bg-[#F3F4F6] px-1 py-0.5 rounded">SharedPreferences</code>).
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="font-heading font-bold text-lg text-[#101314]">
                  What Data Is Deleted vs. Retained
                </h3>
                <div className="overflow-x-auto border border-[#E5E7EB] rounded-card">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead className="bg-[#F9FAFB] text-[#101314] border-b border-[#E5E7EB]">
                      <tr>
                        <th scope="col" className="py-3 px-4 font-heading font-bold">
                          Data Type
                        </th>
                        <th scope="col" className="py-3 px-4 font-heading font-bold">
                          Action on Account Deletion
                        </th>
                        <th scope="col" className="py-3 px-4 font-heading font-bold">
                          Retention Period
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E7EB] text-[#374151]">
                      {DELETION_MATRIX.map((row) => (
                        <tr key={row.dataType} className="align-top">
                          <td className="py-3 px-4 font-medium text-[#101314]">
                            {row.dataType}
                          </td>
                          <td className="py-3 px-4">{row.action}</td>
                          <td className="py-3 px-4">{row.retention}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* Section 7 */}
            <section id="modifications" className="space-y-4 scroll-mt-24">
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#101314] pb-2 border-b border-[#E5E7EB]">
                7. Modifications to This Policy
              </h2>
              <p>
                As {appName} evolves, this Privacy Policy may be updated to reflect new features or regulatory requirements. The most current version will always be published at this URL with an updated revision date. Continued use of {appName} after updates constitutes acceptance of the revised policy.
              </p>
            </section>

            {/* Section 8 */}
            <section id="contact" className="space-y-4 scroll-mt-24">
              <h2 className="font-heading font-bold text-xl sm:text-2xl text-[#101314] pb-2 border-b border-[#E5E7EB]">
                8. Contact Information &amp; Data Officer
              </h2>
              <p>
                For privacy inquiries, data access requests, or deletion support regarding <strong>{appName}</strong>, contact:
              </p>
              <div className="p-5 rounded-card bg-[#F9FAFB] border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1 min-w-0">
                  <p className="font-heading font-bold text-[#101314]">
                    {developerName} ({developerHandle})
                  </p>
                  <p className="text-sm text-[#4B5563]">
                    Application: {appName} (
                    <span className="font-mono text-xs break-all">{packageId}</span>)
                  </p>
                  <p className="text-sm">
                    <a
                      href={`mailto:${email}`}
                      className={`text-[#085EC7] font-medium underline underline-offset-2 hover:text-[#101314] break-all ${focusRingClass}`}
                    >
                      {email}
                    </a>
                  </p>
                  <p className="text-sm text-[#4B5563]">
                    Website:{" "}
                    <Link
                      href="/"
                      className={`text-[#085EC7] font-medium underline underline-offset-2 hover:text-[#101314] break-all ${focusRingClass}`}
                    >
                      https://rohit-vishwakarma.developeoneapps.workers.dev
                    </Link>
                  </p>
                </div>
                <a
                  href={`mailto:${email}?subject=Privacy%20Inquiry%20-%20Sugar%20AI`}
                  className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-button bg-[#0A70EB] hover:bg-[#085EC7] active:bg-[#074FA8] text-white text-sm font-semibold transition-colors w-full sm:w-auto flex-shrink-0 ${focusRingClass}`}
                >
                  <Mail size={16} aria-hidden="true" />
                  <span>Email Data Officer</span>
                </a>
              </div>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#12151D] text-[#D1D5DB] py-10 border-t border-white/10 text-sm">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            &copy; {currentYear} {developerName}. All rights reserved.
          </p>
          <nav aria-label="Legal links" className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-xs sm:text-sm">
            <Link
              href="/privacy-policy"
              className={`min-h-[44px] inline-flex items-center px-2 text-[#D1D5DB] hover:text-white transition-colors ${focusRingClass}`}
            >
              Universal Privacy Policy
            </Link>
            <Link
              href="/sugar-ai/privacy-policy"
              aria-current="page"
              className={`min-h-[44px] inline-flex items-center px-2 text-white font-semibold underline underline-offset-4 ${focusRingClass}`}
            >
              Sugar AI Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className={`min-h-[44px] inline-flex items-center px-2 text-[#D1D5DB] hover:text-white transition-colors ${focusRingClass}`}
            >
              Terms &amp; Services
            </Link>
            <Link
              href="/refund-policy"
              className={`min-h-[44px] inline-flex items-center px-2 text-[#D1D5DB] hover:text-white transition-colors ${focusRingClass}`}
            >
              Refund Policy
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
