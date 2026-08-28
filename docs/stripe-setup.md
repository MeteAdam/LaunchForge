# Stripe & Lemon Squeezy Dual Billing Setup Guide

This guide walks through configuring Stripe and Lemon Squeezy for production payments in LaunchForge.

---

## 1. Stripe Setup

### A. Create Products & Prices
1. Log into your [Stripe Dashboard](https://dashboard.stripe.com).
2. Go to **Product Catalog** $\rightarrow$ **Add Product**.
3. Create two products:
   - **Pro Developer** ($49/month, $390/year)
   - **Team & Agency** ($199/month, $1990/year)
4. Copy the Price IDs (`price_...`) to your `.env.local`:
   ```env
   STRIPE_PRO_MONTHLY_PRICE_ID="price_123..."
   STRIPE_PRO_YEARLY_PRICE_ID="price_456..."
   STRIPE_TEAM_MONTHLY_PRICE_ID="price_789..."
   ```

### B. Local Webhook Testing
Download the [Stripe CLI](https://docs.stripe.com/stripe-cli) and run:
```bash
stripe login
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```
Copy the webhook signing secret printed by the CLI (`whsec_...`) to your `STRIPE_WEBHOOK_SECRET` variable in `.env.local`.

---

## 2. Lemon Squeezy Alternative Setup (Merchant of Record)

If you need international VAT/tax handling without registering entities worldwide:
1. Create a store at [Lemon Squeezy](https://www.lemonsqueezy.com).
2. Set `PAYMENT_PROVIDER="lemonsqueezy"` in your `.env.local`.
3. Add your API key, Store ID, and Webhook Secret to `.env.local`:
   ```env
   PAYMENT_PROVIDER="lemonsqueezy"
   LEMONSQUEEZY_API_KEY="eyJ..."
   LEMONSQUEEZY_STORE_ID="12345"
   LEMONSQUEEZY_WEBHOOK_SECRET="your_secret"
   ```
4. Point your Lemon Squeezy webhook URL to: `https://your-domain.com/api/webhooks/lemonsqueezy`.
