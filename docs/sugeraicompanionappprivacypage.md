# Sugar AI — Privacy Policy, Account Deletion & Google Play Data Safety Spec

> **Purpose:** Ready-to-publish legal copy and technical Data Safety mapping for **Sugar AI** (`com.developoneapps.characterchat`), designed so a web agent can generate dedicated pages (e.g. `/sugar-ai/privacy-policy` and `/sugar-ai/delete-account`, or updated routes on `https://rohit-vishwakarma.developeoneapps.workers.dev`) while preserving all standard sections from the Developone Apps Universal Privacy Policy.

---

## Agent Implementation Notes

1. **Developer Identity (must match Play Console):**
   - **Developer Name:** Developone Apps (`developeoneapps`)
   - **App Name:** Sugar AI (Android package: `com.developoneapps.characterchat`)
   - **Contact Email:** `developeoneapps@gmail.com`
   - **Effective Date:** October 1, 2026 (update Last Updated date when published)
2. **Recommended Routes on `rohit-vishwakarma.developeoneapps.workers.dev`:**
   - Dedicated Privacy Policy URL (for Play Store Privacy Policy field & `legal_sheet.dart`): e.g. `/sugar-ai/privacy-policy` (or `/privacy-policy` if shared)
   - Dedicated Delete Account URL (for Play Console **Data Safety → Delete account URL**): e.g. `/sugar-ai/delete-account` (can also link cleanly between Privacy Policy ↔ Delete Account ↔ Terms of Service)
   - Terms of Service URL: `/terms-of-service`
3. **Google Play Delete Account URL Checklist (All 3 Must Appear Visibly on the Deletion Page):**
   - Explicitly displays **Sugar AI** and **Developone Apps** matching the Play Store listing
   - Shows clear step-by-step instructions for requesting full account deletion **and** partial chat deletion
   - Explicitly lists **data deleted** vs **data retained** and the **retention period / processing timeline**

---

## Part 1: Full Privacy Policy Copy (For the Privacy Policy Page)

# Privacy Policy — Sugar AI (Developone Apps)

Your privacy, data confidentiality, and safety are treated with the highest priority.

**Effective Date:** October 1, 2026 • **Last Updated:** December 2026  
**Developer:** Developone Apps • **Application:** Sugar AI (`com.developoneapps.characterchat`)

---

## 1. Scope & Covered Products

This Privacy Policy applies to the **Sugar AI** mobile application (Android and iOS) and related web compliance pages published and maintained by **Developone Apps** (`developeoneapps`). When you use Sugar AI, the following categories of information may be processed or stored:

- **Account & Profile Identifiers:**
  - *Google Sign-In (`OAuth` via Firebase Authentication):* Display name, email address, profile photo URL, and Firebase User ID (`ownerUid`).
  - *Guest Mode (`Anonymous Auth`):* An auto-generated Firebase anonymous identifier and persistent application device identifier (`deviceId`), requiring no email or password.
- **Onboarding & Personalization Preferences:** Age confirmation (`18+`), gender identity, companion preferences (preferred gender, age range, visual style, vibe, and interests), app language, theme preference, and virtual currency/quota balances (stored in Cloud Firestore and local app preferences via `SharedPreferences`).
- **AI Chat Conversations, Roleplay & Custom Companions:** Text messages exchanged with AI companions or roleplay characters, custom companion definitions and prompts created by you, and generated image/scene requests. Conversation threads are stored per user in Cloud Firestore so chat history persists across sessions. Chat prompts are transmitted securely over HTTPS to AI text and image generation providers solely to produce your requested replies and artwork.
- **Approximate Location (IP-Based Region Only — No GPS):** When setting up a profile or opening purchase/subscription screens, Sugar AI performs a best-effort HTTPS lookup via IP geolocation services to estimate approximate `city`, `country`, and coarse coordinates (`lat`/`lng`). Sugar AI does **not** request Android OS fine/coarse GPS location permissions.
- **Purchase, Subscription & Paywall Analytics:** Non-sensitive transaction records (`iap_transactions`, `subscription_open_logs`), including product/plan identifiers, purchase status, platform, and user region. All payment card and billing credentials are processed exclusively by Google Play In-App Billing; Developone Apps never accesses or stores payment card details.
- **Moderation Reports & Roleplay Feedback:** Content flags or safety reports submitted via in-app Report controls (`character_reports`) and optional feature requests (`roleplay_feedback`).
- **Technical & Diagnostic Data:** Platform identifier (`android`/`ios`), app version, language/locale preference, and crash/error diagnostics used to keep the service reliable.
- **Advertising Identifiers (Free / Freemium Tier Only):** When ads are active for non-Premium users, the Google Mobile Ads SDK (`AdMob`) and Google User Messaging Platform (`UMP`) may read your device's resettable Advertising ID (`AD_ID`) and interaction signals to serve compliant advertisements. Active Premium subscribers have ads disabled.

---

## 2. Mobile Device Permissions (Android & iOS)

Sugar AI requests only the permissions required for core app functionality:

- **Internet & Network State (`INTERNET`, `ACCESS_NETWORK_STATE`):** Required for authentication, syncing user profiles and chat history, generating AI replies and images, verifying billing entitlements, and loading ads.
- **Notifications (`POST_NOTIFICATIONS`) & Vibration (`VIBRATE`):** Used solely for optional engagement reminders and in-app chat updates when permitted by you. You can mute individual companion chats inside the app or disable notifications anytime in device settings.
- **Billing (`com.android.vending.BILLING`):** Required by Google Play Store to process optional Premium subscriptions and virtual currency (`Diamonds` / `Bills`) packs.
- **Advertising ID (`com.google.android.gms.permission.AD_ID`):** Used solely by Google Mobile Ads on Freemium tiers to serve and measure ads in compliance with consent laws.

You can review, grant, or revoke permissions at any time through your device’s **Settings → Apps → Sugar AI → Permissions** menu. If you do not agree with any data handling practice outlined in this policy or the in-app consent notice, please do not install or continue using the application.

---

## 3. Third-Party Services & SDKs

Sugar AI integrates trusted third-party infrastructure providers strictly to operate app features, billing, AI generation, cloud storage, and advertising:

- **Google Play Services & Google Play In-App Billing:** Core Android security checks, authentication helpers, and secure purchase/subscription processing. We do not store payment card numbers or banking data.
- **Firebase (Authentication & Cloud Firestore):** Secure user authentication (Google Sign-In and Guest mode), user profiles, wallet/quota balances, chat threads, and configuration syncing.
- **Google AdMob & Google UMP Consent SDK:** Privacy consent prompts and ad serving (Banner, Native, Interstitial, and Rewarded Video ads) for non-Premium users.
- **Cloudflare Workers & Cloudflare R2 Storage:** API gateways, privacy/compliance pages, and hosted media storage for generated or companion imagery.
- **AI Text & Image Inference APIs:** Generation of AI companion text responses and requested artwork based strictly on active conversation context and user prompts.
- **IP Geolocation Services (`ipwho.is`, `ipapi.co`):** Best-effort IP-based country/city lookup for regional pricing and purchase analytics without accessing OS GPS sensors.

Each third-party provider operates under its respective privacy terms. Developone Apps does **not** sell or trade your personal data to data brokers.

---

## 4. Age Requirement (18+ Only) & Child Protection (COPPA & GDPR-K)

**Sugar AI is strictly intended for adults aged 18 years and older.** We do not knowingly collect, solicit, or allow accounts from anyone under the age of 18 (including under 13 / under 16 under COPPA and GDPR-K). Users must explicitly confirm that they are 18+ years old during onboarding before accessing the app. If we learn that a minor has accessed Sugar AI or submitted personal data, we will promptly terminate access and delete all associated cloud records upon request at `developeoneapps@gmail.com`.

---

## 5. Software Integrity, Confidentiality & Safety Moderation

Developone Apps protects backend configurations, API keys, and user database records under strict access rules and industry-standard engineering practices. In accordance with our End User Agreement (EULA), user-created prompts, custom characters, or reports flagged for safety/policy violations may be reviewed and removed to keep the service compliant with applicable laws and Google Play Store policies.

---

## 6. Data Security, Retention & User Deletion Requests

### Data Security & Encryption in Transit
All communications between Sugar AI, Firebase, AI APIs, Cloudflare endpoints, and Google Play Services are encrypted in transit using industry-standard **HTTPS / Transport Layer Security (TLS 1.2 / TLS 1.3)**. Local app settings and cache remain sandboxed within the mobile operating system.

### Security Practice & Disclaimer
We implement industry-standard technical safeguards and Firestore security rules to protect your information against unauthorized access, loss, or disclosure. However, no electronic transmission or cloud storage method can be guaranteed 100% impenetrable; therefore, data transmission is undertaken with that standard industry understanding.

### Data Retention
We retain account profiles, chat history, and custom companions only for as long as your account remains active or as needed to provide the service. You may delete individual chats, clear all chats, or request full account deletion at any time. Payment and subscription audit records (`iap_transactions`) may be retained only as required to resolve billing disputes, prevent fraud, or satisfy statutory tax/accounting obligations.

### How to Request Account or Data Deletion (Summary)
You can delete your data in two ways:
1. **Delete Full Account & Cloud Data:**
   - **In-App:** Go to **Profile → Delete Account**, select a reason, and submit your request.
   - **Web / Email:** Email **`developeoneapps@gmail.com`** with the subject **`Data Deletion Request - Sugar AI`** and include your registered email or User ID / Device ID, or visit our dedicated deletion instructions page. Verified requests are processed within **14 business days**.
2. **Delete Chat Data Without Deleting Your Account:**
   - **Single Chat:** Open the companion's profile (`⋯` menu) and tap **Delete Chat** (or **Reset Chat**).
   - **All Chats:** Go to **Profile → Delete All Chats** to permanently erase all conversation threads while keeping your account active.

Uninstalling the app or clearing app storage from device settings immediately removes locally cached data (`SharedPreferences`).

---

## 7. Modifications to This Policy

As Sugar AI evolves, this Privacy Policy may be updated to reflect new features or regulatory requirements. The most current version will always be published at this URL with an updated revision date. Continued use of Sugar AI after updates constitutes acceptance of the revised policy.

---

## 8. Contact Information & Data Officer

For privacy inquiries, data access requests, or deletion support regarding **Sugar AI**, contact:

- **Developer Entity:** Developone Apps (`developeoneapps`)
- **Email:** `developeoneapps@gmail.com`
- **Website:** `https://rohit-vishwakarma.developeoneapps.workers.dev`

---

## Part 2: Dedicated Account & Data Deletion Page Copy (`/delete-account` URL for Play Store)

> Use this content verbatim on the webpage entered into Google Play Console's **Delete account URL** field so all Play Store requirements are satisfied cleanly.

# Account & Data Deletion — Sugar AI (Developone Apps)

This page explains how users of **Sugar AI** (published by **Developone Apps**, package ID `com.developoneapps.characterchat`) can permanently delete their account or clear chat data.

## Option 1: Delete Your Account Inside the App (Fastest)
1. Open **Sugar AI** on your device.
2. Tap your **Profile** avatar in the top-right corner of the Home screen.
3. Scroll to **Settings** and tap **Delete Account** (at the bottom of the list).
4. Select your reason (optional additional details can be added) and tap **Send Request**.

## Option 2: Request Account Deletion via Email (Without Opening the App)
If you no longer have access to the app:
1. Send an email to **`developeoneapps@gmail.com`**.
2. Use the subject line: **`Data Deletion Request - Sugar AI`**.
3. Include your Google Sign-In email address (or Guest User ID / Device ID if available).

We review and purge verified account deletion requests within **14 business days**.

## Option 3: Delete Chat Data Without Deleting Your Account
You can erase conversation history at any time while keeping your account and wallet balance:
- **Delete one chat:** Open the companion's chat → tap the header or `⋯` menu → tap **Delete Chat** (or **Reset Chat**).
- **Delete all chats:** Go to **Profile → Delete All Chats** and confirm.
- **Local device cache:** Uninstall **Sugar AI** or clear App Storage in Android settings.

## What Data Is Deleted vs. Kept

| Data Type | Action on Account Deletion | Retention Period |
|---|---|---|
| Account Profile (`users`: name, email, photo URL, device ID, preferences, age/gender settings) | **Permanently Deleted** | Within **14 business days** of request |
| Chat Threads & Messages (`chats/*/messages`) | **Permanently Deleted** | Within **14 business days** (or immediately via in-app Delete Chat / Delete All Chats) |
| Custom AI Companions & Prompts (`custom_companions`) | **Permanently Deleted** | Within **14 business days** |
| Safety Reports & Feedback (`character_reports`, `roleplay_feedback`) | **Anonymized / Retained for safety audit** (no longer linked to active account if scrubbed) | Up to **12 months** for abuse prevention |
| Purchase & Subscription Logs (`iap_transactions`) | **Retained** (non-card transaction metadata only: product ID, plan, purchase timestamp, status) | Retained as required by statutory financial/tax accounting & Play Billing dispute resolution rules |

---

## Part 3: Google Play Console Data Safety Form Answer Sheet (Verified Against Code)

Use this checklist when filling out **App content → Data safety** in Google Play Console:

| Play Console Prompt | Answer | Details / Where in Code |
|---|---|---|
| **Collects or shares required user data?** | **Yes** | Profile, chats, purchases, IP location, AdMob `AD_ID` |
| **Encrypted in transit?** | **Yes** | HTTPS / TLS across Firebase, Workers, IP geolocation, AdMob |
| **Account creation methods** | **OAuth** + **Other** | Google Sign-In (`OAuth`), Anonymous Guest (`deviceId` + Firebase anonymous auth) |
| **User can request account deletion?** | **Yes** | In-app `DeleteAccountScreen` + Web deletion URL + `developeoneapps@gmail.com` |
| **User can delete some/all data without deleting account?** | **Yes** | In-app `Delete Chat`, `Reset Chat`, and `Delete All Chats` |

### Data Types Breakdown

| Category | Data Type | Collected | Shared | Ephemeral? | Optional or Required | Purposes |
|---|---|---|---|---|---|---|
| **Location** | **Approximate location** | **Yes** | No | No | Required for app analytics/config (best-effort IP lookup) | Analytics, App functionality (`SilentLocationService` IP `city`, `country`, `lat`, `lng`) |
| **Personal info** | **Name** | **Yes** | No | No | Optional (Guest) / Collected (Onboarding & Google Sign-In) | App functionality, Account management, Personalization |
| **Personal info** | **Email address** | **Yes** | No | No | Optional (only when using Google Sign-In, not Guest) | Account management, App functionality |
| **Personal info** | **User IDs** | **Yes** | No | No | Required | Account management, App functionality (`ownerUid`, `userId`) |
| **Messages** | **Other in-app messages** | **Yes** | Yes *(AI APIs generate replies)* | No *(stored in Firestore chats until deleted)* | Required for chat | App functionality |
| **App activity** | **Other user-generated content** | **Yes** | Yes *(prompts sent to AI inference)* | No | Optional | App functionality (`custom_companions`, `roleplay_feedback`) |
| **App activity** | **App interactions** | **Yes** | Yes *(AdMob interactions)* | No | Required | Analytics, Advertising or marketing, Fraud/Safety (`character_reports`, `subscription_open_logs`) |
| **Financial info** | **Purchase history** | **Yes** | No *(verified via Google Play Billing)* | No | Optional *(only if user purchases)* | App functionality, Fraud prevention, Account management (`iap_transactions`) |
| **Device or other IDs** | **Device or other IDs** | **Yes** | Yes *(AdMob `AD_ID`)* | No | Required *(advertising ID can be reset/opted out via Android settings)* | Account management (`deviceId`), Advertising or marketing, Analytics |

---

## Part 4: Google Play Store Listing & App Identity (`Sugar AI`)

| Store Listing Field | Recommended Value | Limit Check |
|---|---|---|
| **App Name** | `Sugar AI: Roleplay & Chat` *(or `Sugar AI`)* | 25 / 30 chars |
| **Short Description** | `Chat with AI companions, explore roleplay stories, and play 1v1 games.` | 70 / 80 chars |
| **Android Package ID** | `com.developoneapps.characterchat` | Matches Gradle |
| **Developer Name** | `Developone Apps` | Matches Policy |
| **Support Email** | `developeoneapps@gmail.com` | Matches Policy |

### Play-Safe Full Description Draft (Store Listing)

```text
Meet AI companions built around your personality, play classic 1v1 games together, and explore interactive roleplay stories in Sugar AI.

KEY FEATURES
• AI Companions: Browse realistic and anime characters matched to your preferred vibe, personality, and communication style.
• Interactive Roleplay: Step into story-driven scenarios across Romance, Fantasy, Sci-Fi, Mystery, and Drama.
• Custom AI Creator: Build your own AI companion from scratch — customize appearance, personality traits, voice, background, Trust & Bond levels, and custom prompts.
• Play 5 Classic 1v1 Games Together: Challenge your companion in Chess, Ludo, Tic-Tac-Toe, Snakes & Ladders, and Connect Four with live companion reactions that respond to moves and wins.
• Dynamic Relationships: Conversations shape Trust, Bond, and Mood meters over time, with thoughtful contextual photo moments and virtual gifts.
• Built for Your Language: Supports 77 languages with full RTL/LTR support plus Light and Dark modes.

PRIVACY & USER CONTROLS
• 18+ Adults Only: Intended strictly for users aged 18 and over.
• Flexible Access: Start as a Guest or sign in with Google.
• Full Control Over Your Data: Report companions directly in-app, reset or delete individual chats, clear all chats, or submit a full account deletion request anytime from Profile → Settings.

Sugar AI contains optional in-app subscriptions and virtual currency packs processed through Google Play Billing. All AI replies, stories, and images are generated by software models for fictional entertainment.
```


