# Movie & Drama BD — starter project

This is a deployable **starter**, not a live published service. It includes a responsive web/PWA interface, Supabase email sign-up/login, a subscription gate, a video catalogue, an admin upload form, and copy-share-link functionality.

## Before launch
1. Create a Supabase project.
2. Run `supabase/schema.sql` in Supabase SQL Editor.
3. Copy `.env.example` to `.env` and fill in the Supabase project URL and anon key.
4. Install and run:
   ```bash
   npm install
   npm run dev
   ```
5. Deploy the built site to a host such as Vercel or Netlify. The deployed HTTPS URL is the share link.
6. Set your account's `role` to `admin` using the SQL command at the bottom of `supabase/schema.sql`.

## Important payment limitation
The ৳50/month price and paywall UI are configured, but **real payment collection and automatic subscription activation are not yet connected**. Add a Bangladesh merchant payment gateway (for example, a merchant-approved bKash/Nagad/SSLCommerz integration) through a trusted server endpoint. The server must verify the gateway's signed payment callback before changing `profiles.subscription_status` and `subscription_expires_at`. Never trust a browser redirect as proof of payment. Recurring monthly billing depends on the merchant gateway's available agreement/API; otherwise use monthly manual renewal.

## Video hosting
Do not upload large video files directly into a database. Use a video host or object storage with streaming/transcoding and protected playback URLs. The current admin form stores a video URL. Add server-side admin authorization and private/signed playback URLs before public launch.

## Android app
This project is a Progressive Web App (PWA): users can install it from a supported Android browser using “Add to Home screen”. For a Play Store APK/AAB, wrap the deployed PWA with a trusted Android wrapper (e.g. Capacitor) and complete Play Console requirements.

## Security checklist before real customers
- Add server-side admin-only upload endpoints and enforce authorization in database policies.
- Add a verified payment webhook and renewal/expiry job.
- Protect video URLs; public links can be copied and shared.
- Add password reset, email verification, abuse reporting, privacy policy, terms, and support contact.
- Use only movies/dramas you own or are licensed to distribute.


For the bKash + Nagad onboarding checklist, server-side credential template, and payment verification rules, read `PAYMENT_SETUP.md` and `server.env.example`.
