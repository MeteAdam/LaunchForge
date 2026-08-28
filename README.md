# 🚀 LaunchForge — The Commercial Next.js 14 SaaS Starter Kit

> **Launch your revenue-generating B2B SaaS in days, not months.**  
> Built with Next.js 14 (App Router), TypeScript (Strict), NextAuth v5 (Auth.js), Prisma ORM (PostgreSQL), Dual Billing (Stripe + Lemon Squeezy), and Multi-Provider Atomic Token-Metered AI Streaming (Google Gemini / OpenAI / Anthropic).

---

[![Next.js 14](https://img.shields.io/badge/Next.js-14.2-black?style=flat-square&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue?style=flat-square&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Prisma ORM](https://img.shields.io/badge/Prisma-5.17-2D3748?style=flat-square&logo=prisma)](https://www.prisma.io/)
[![NextAuth v5](https://img.shields.io/badge/NextAuth-v5_Beta-purple?style=flat-square&logo=auth0)](https://authjs.dev/)
[![Stripe](https://img.shields.io/badge/Stripe-Hardened_Webhooks-635BFF?style=flat-square&logo=stripe)](https://stripe.com/)
[![Vercel AI SDK](https://img.shields.io/badge/AI_SDK-Gemini_|_OpenAI_|_Claude-black?style=flat-square)](https://sdk.vercel.ai/)

---

## ⚡ Why LaunchForge?

Most SaaS boilerplates are either bloated monoliths filled with spaghetti code or lock you into recurring third-party fees. **LaunchForge is architected differently:**

1. **Zero Recurring Auth Fees:** Uses NextAuth v5 (Auth.js) with PostgreSQL `@auth/prisma-adapter`. You own 100% of your data.
2. **Instant Multi-Provider AI Switch:** Change `AI_PROVIDER=google|openai|anthropic` in `.env` and switch between Google Gemini 1.5, OpenAI GPT-4o, and Anthropic Claude 3.5 without altering a single line of React or server code.
3. **Atomic Token Metering:** Prevents race conditions and unpaid quota depletion. Pre-authorizes balance before streaming and logs immutable audit trails inside Prisma `$transaction`.
4. **Hardened Dual-Provider Billing:** Stripe for lowest fees + Lemon Squeezy for global Merchant-of-Record tax compliance. Features cryptographic raw body signature verification and duplicate event replay protection (`WebhookEvent` ledger).
5. **Tactile Dark Neomorphism:** Custom Soft UI design system with dual specular shadows, debossed form controls, and zero generic AI neon cliches.

---

## 🏗️ Architecture & Directory Topology

```text
LaunchForge/
├── .env.example                       # Full template with descriptions
├── env.mjs                            # Type-safe @t3-oss/env-nextjs + Zod runtime validator
├── package.json                       # Verified production dependencies
├── prisma/
│   ├── schema.prisma                  # Multi-tenant schema (User, Team, Membership, Subscription, Credits)
│   └── seed.ts                        # Seed script for demo user, team & subscription
├── src/
│   ├── app/
│   │   ├── (auth)/                    # NextAuth login, register & magic link pages
│   │   ├── (marketing)/               # High-converting landing page, pricing & FAQ
│   │   ├── (dashboard)/               # Multi-tenant workspace layout, team switcher & settings
│   │   └── api/
│   │       ├── auth/[...nextauth]/    # NextAuth v5 Route Handler
│   │       ├── ai/chat/               # Atomic token-metered streaming route
│   │       └── webhooks/
│   │           ├── stripe/            # Hardened raw-body idempotent Stripe webhook
│   │           └── lemonsqueezy/      # Lemon Squeezy HMAC-SHA256 webhook
│   ├── components/
│   │   ├── ui/                        # Atomic shadcn primitives (neomorphic styled)
│   │   ├── shared/                    # User nav, team switcher, modals
│   │   ├── marketing/                 # Hero, features, pricing table, FAQ
│   │   └── dashboard/                 # AI chat interface, token meter, billing card
│   ├── lib/
│   │   ├── auth/                      # NextAuth v5 config & session helpers
│   │   ├── db/                        # Global Prisma client singleton
│   │   ├── payments/                  # PaymentProvider interface + Stripe & Lemon Squeezy adapters
│   │   ├── ai/                        # Vercel AI SDK dynamic model router & credit manager
│   │   └── utils.ts                   # Tailwind utility helpers
│   └── middleware.ts                  # Edge session check & workspace routing
└── docs/                              # Buyer documentation guides
```

---

## 🚀 5-Minute Quickstart

### Step 1: Clone Repository & Install Dependencies
```bash
git clone https://github.com/MeteAdam/LaunchForge.git
cd LaunchForge
npm install
```

### Step 2: Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```
Fill in your database URL and Google Gemini API key:
```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/launchforge?schema=public"
NEXTAUTH_SECRET="your-super-secret-key-at-least-32-chars-long"

# AI Configuration (Default: Gemini)
AI_PROVIDER="google"
GOOGLE_GENERATIVE_AI_API_KEY="AIzaSy..."

# Payment Configuration (Default: Stripe)
PAYMENT_PROVIDER="stripe"
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."
```

### Step 3: Initialize Database & Seed Demo Data
```bash
npx prisma db push
npx tsx prisma/seed.ts
```

### Step 4: Run Local Stripe Webhook Proxy (Optional)
```bash
stripe listen --forward-to localhost:3000/api/webhooks/stripe
```

### Step 5: Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view your landing page or log into the demo dashboard with `demo@launchforge.dev`.

---

## 🤖 Switching AI Providers (Zero Code Change)

LaunchForge dynamically loads provider SDKs based on `AI_PROVIDER`:

| Provider | `.env` Setting | Required Key | Default Model |
| :--- | :--- | :--- | :--- |
| **Google Gemini** *(Default)* | `AI_PROVIDER="google"` | `GOOGLE_GENERATIVE_AI_API_KEY` | `gemini-1.5-flash` |
| **OpenAI** | `AI_PROVIDER="openai"` | `OPENAI_API_KEY` | `gpt-4o-mini` |
| **Anthropic Claude** | `AI_PROVIDER="anthropic"` | `ANTHROPIC_API_KEY` | `claude-3-5-sonnet-20241022` |

---

## 💳 Payment Webhook Idempotency & Security

Stripe and Lemon Squeezy route handlers extract the raw request string (`await req.text()`) and verify signatures cryptographically before validating against the `WebhookEvent` database ledger:

```typescript
// Prevents replay attacks & duplicate credit provisioning
const existingEvent = await prisma.webhookEvent.findUnique({
  where: {
    provider_eventId: {
      provider: "stripe",
      eventId,
    },
  },
});

if (existingEvent) {
  return { received: true, handled: true, message: "Event already processed (idempotency guard)" };
}
```

---

## 🚢 Deployment to Production (Vercel + Supabase/Neon)

1. Push your repository to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. Create a PostgreSQL database on [Supabase](https://supabase.com) or [Neon](https://neon.tech) and copy the `DATABASE_URL` and `DIRECT_URL`.
4. Set all production environment variables in Vercel Project Settings.
5. In your Stripe Dashboard, add your production webhook URL: `https://your-domain.com/api/webhooks/stripe`.

---

## 📄 License & Commercial Rights

Purchasing LaunchForge grants you a **Commercial Lifetime License**:
- ✅ Build unlimited personal and commercial client SaaS applications.
- ✅ Full access to private GitHub repository & future core updates.
- ❌ Reselling or redistributing LaunchForge as a competing boilerplate or starter template is strictly prohibited.
