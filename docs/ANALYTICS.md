# Google Analytics 4

Next.js App Router uses @next/third-parties/google GoogleAnalytics, mounted once in the root layout after explicit consent. No GTM or second GA tag should be added. No manual page_view events are sent.

## Configuration and deployment approval

In Vercel → portfolio project → Settings → Environment Variables add:

NEXT_PUBLIC_GA_MEASUREMENT_ID = G-LMK48HBTHV

Enable Production; optionally Preview if you want preview traffic recorded. Public environment variables are embedded at build time: an approved rebuild/deployment is required after setting this variable. For local tests copy the value from .env.example into your ignored .env.local and restart/rebuild. Missing/invalid configuration renders no consent UI and loads no Google tag. No deployment or push has been performed.

## GA4 stream settings

Enable Enhanced Measurement → Page views → Advanced settings → Page changes based on browser history events. This is the sole owner of initial and client-side page_view events. Do not add a manual route page-view listener. Disable other Enhanced Measurement events (outbound clicks, file downloads, form interactions, etc.) unless explicitly needed, to avoid parallel automatic/custom interactions. Enable email/query-parameter data redaction; do not put personal information into site URLs or titles. Do not enable user-provided data collection or Google Signals without a separate review.

## Consent

A fixed, accessible Accept/Decline control is shown only when analytics is configured. Google code and requests are withheld until Accept, everywhere, rather than attempting to infer visitor jurisdiction. Decline is remembered locally. Analytics preferences allows withdrawal; the GA disable flag is set immediately and custom events stop. Existing analytics cookies are not erased by withdrawal; they expire normally. localStorage unavailable means tracking remains off. The site continues to work without analytics or consent.

This is basic opt-in gating, not a certified consent-management platform or legal determination. Confirm your privacy notice and regional obligations before deploying. The small consent UI is the only added visible element. No queued pre-consent interactions are replayed.

## Events

- project_impression: once per card element during its page visit when at least 50% is visible in the foreground. Leaving/re-entering the viewport does not repeat it; a new route visit can create a new impression.
- project_click: project/Work card activation; project_id, project_name, destination (internal pathname only).
- project_view: project/Work detail route visit; project_id and project_name. Includes client-side navigation; effect replay is deduplicated.
- tab_switch: global navigation activation; tab_name and destination (internal pathname). This is a navigation click, not browser tab switching.
- gallery_interaction: original page exposure (50% visible, once per element) or click; project_id, project_name, page_number, interaction_type=view/click. There is no invented carousel or zoom behavior.
- resume_download: click on the approved public-resume download link, destination=public_resume. Currently publicResume is null, so no resume event can fire. Never connect the private resume.
- contact_click: email interaction; destination=email; interaction_type=copy/mailto. No email address is transmitted as a custom parameter.
- social_click: social link activation; destination is the hostname only, never a profile URL.

lib/analytics.ts exports the typed reusable track helper. Delegated handlers never preventDefault, so keyboard-generated clicks and existing navigation still work. Custom parameters are built from known content, not query strings, form input, email values, or arbitrary URLs.

## Custom dimensions and testing

Create event-scoped custom dimensions in GA4 Admin → Custom definitions for project_id, project_name, tab_name, destination, interaction_type, and page_number. Avoid duplicating built-in page dimensions or registering high-cardinality URL/query fields.

Test with a configured local/preview build and browser network tools:

1. Clear the consent preference. Before Accept, confirm no googletagmanager/Google Analytics script or collection requests. Decline and navigate: still no requests.
2. Accept. Realtime should show one initial page_view. Navigate Home / Projects / detail / Work / Articles / About; expect one page_view per actual history navigation, not two. Hash/history behavior follows GA4 stream settings.
3. Scroll a card to ≥50% visibility: one project_impression. Scroll away/back: no repeat. Click it: project_click then project_view. Inspect parameters.
4. Expose/click gallery pages; activate navigation, email copy/mailto and social links. Confirm no email addresses/profile URLs in custom payloads. A real resume_download requires a separately approved public resume.
5. Use Google Tag Assistant Preview or the Google Analytics Debugger extension to mark your browser's events for GA4 Admin → DebugView. Do not leave debug_mode enabled for all production traffic. Realtime and DebugView require access to your GA4 property; they cannot be verified from source code alone.
6. Withdraw in Analytics preferences: custom events and collection stop. Test keyboard focus, touch/mobile, blocked scripts and absent configuration.

TypeScript and production build checks are available via npm run typecheck and npm run build. No automated browser test suite exists in this repository. Live GA delivery, browser network/consent checks and Realtime/DebugView must be verified with the configured measurement ID before production approval.
