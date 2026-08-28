import { BillingProvider, SubscriptionStatus } from "@prisma/client";

export interface CreateCheckoutSessionParams {
  teamId: string;
  userId: string;
  userEmail: string;
  priceId: string;
  planTier: "PRO" | "TEAM";
  returnUrl: string;
}

export interface CreateCustomerPortalParams {
  customerId: string;
  returnUrl: string;
}

export interface WebhookResult {
  received: boolean;
  event: string;
  handled: boolean;
  message?: string;
}

export interface PaymentProvider {
  name: BillingProvider;
  createCheckoutSession(params: CreateCheckoutSessionParams): Promise<{ url: string | null }>;
  createCustomerPortalSession(params: CreateCustomerPortalParams): Promise<{ url: string | null }>;
  handleWebhookEvent(rawBody: string, signature: string): Promise<WebhookResult>;
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  priceMonthly: number;
  priceYearly: number;
  monthlyPriceId: string;
  yearlyPriceId: string;
  tokenAllowance: number;
  features: string[];
  highlighted?: boolean;
}

export const PRICING_PLANS: Record<"BASIC" | "PRO" | "TEAM", PricingPlan> = {
  BASIC: {
    id: "basic",
    name: "Starter",
    description: "Perfect for solo indie hackers and early prototypes.",
    priceMonthly: 0,
    priceYearly: 0,
    monthlyPriceId: "free",
    yearlyPriceId: "free",
    tokenAllowance: 50000,
    features: [
      "Next.js 14 App Router & TypeScript",
      "NextAuth v5 Authentication",
      "50,000 Free AI Tokens (Gemini/OpenAI)",
      "Single Team Workspace",
      "Community Support",
    ],
  },
  PRO: {
    id: "pro",
    name: "Pro Developer",
    description: "For serious builders launching revenue-generating SaaS.",
    priceMonthly: 49,
    priceYearly: 390,
    monthlyPriceId: process.env.STRIPE_PRO_MONTHLY_PRICE_ID || "price_pro_monthly",
    yearlyPriceId: process.env.STRIPE_PRO_YEARLY_PRICE_ID || "price_pro_yearly",
    tokenAllowance: 1000000, // 1M tokens/mo
    highlighted: true,
    features: [
      "Everything in Starter",
      "Stripe & Lemon Squeezy Dual Payments",
      "1,000,000 Monthly AI Tokens",
      "Resend Email Dispatcher & Templates",
      "Dark Neomorphic Dashboard Components",
      "Priority Discord & Email Support",
    ],
  },
  TEAM: {
    id: "team",
    name: "Team & Agency",
    description: "Collaborative multi-tenant workspaces with role control.",
    priceMonthly: 199,
    priceYearly: 1990,
    monthlyPriceId: process.env.STRIPE_TEAM_MONTHLY_PRICE_ID || "price_team_monthly",
    yearlyPriceId: "price_team_yearly",
    tokenAllowance: 5000000, // 5M tokens/mo
    features: [
      "Everything in Pro",
      "Unlimited Multi-Tenant Workspaces",
      "Role-Based Access Control (RBAC)",
      "5,000,000 Monthly AI Tokens",
      "Team Member Invites & Audit Logs",
      "Dedicated Onboarding & Code Review",
    ],
  },
};
