# bKash + Nagad payment integration

## What is prepared
- The subscription price is BDT 50 for 30 days.
- Checkout must offer bKash and Nagad as separate choices.
- A subscription must remain inactive until the provider confirms the transaction server-to-server.
- Never collect wallet PIN/OTP in this app and never place merchant secrets in Vite/browser variables.

## Merchant onboarding required
**bKash:** Apply for an online payment gateway / Tokenized Checkout merchant integration and obtain the production or sandbox `username`, `password`, `app key`, and `app secret`. Official starting point: https://pgw-integration.bkash.com/sign-up and developer portal https://developer.bka.sh/docs/checkout-url-process-overview

**Nagad:** Apply for a Nagad merchant online payment gateway integration. Obtain the merchant integration guide and credentials from Nagad. The merchant setup commonly supplies a Merchant ID, gateway public key, and merchant key pair/callback configuration; follow the exact guide issued to your account.

## Required server-side flow
1. Create a unique pending order on the server for exactly BDT 50.
2. Create a checkout session with the selected provider using server-held credentials.
3. Redirect the customer to the provider-hosted checkout page.
4. On callback/webhook, verify the transaction with the provider API/signature. Verify amount=50, currency=BDT, merchant/order reference, and successful final status.
5. Only then set `profiles.subscription_status='active'` and `subscription_expires_at=now()+interval '30 days'`.
6. Make callbacks idempotent; a duplicate callback must not grant extra subscription time.

## Important
The previous starter's paywall is a UI prototype, not a connected payment processor. This project does **not** yet process real bKash/Nagad payments. Real integration cannot be completed or tested without merchant credentials and the provider's merchant-specific API details. Do not accept personal-wallet transfers as an automated substitute. Keep all secrets on a backend, not in `.env` variables prefixed with `VITE_`.
