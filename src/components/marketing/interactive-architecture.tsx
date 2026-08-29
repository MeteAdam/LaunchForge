"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Cpu,
  CreditCard,
  Lock,
  ShieldCheck,
  Code2,
  Copy,
  Check,
  ArrowRight,
  Layers,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ArchitecturePillar {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  icon: any;
  description: string;
  codeSnippet: string;
  benefits: string[];
}

const PILLARS: ArchitecturePillar[] = [
  {
    id: "ai",
    title: "Zero-Code Multi-Provider AI",
    subtitle: "Gemini 1.5 • OpenAI GPT-4o • Claude 3.5",
    badge: "AI Factory",
    icon: Cpu,
    description:
      "All LLM streaming routes depend on a unified factory. Switch providers globally or per request by updating AI_PROVIDER in .env. No refactoring needed when OpenAI drops prices or Google releases Gemini 2.0.",
    codeSnippet: `// src/lib/ai/index.ts - Dynamic Provider Resolver
import { google } from "@ai-sdk/google";
import { openai } from "@ai-sdk/openai";
import { anthropic } from "@ai-sdk/anthropic";

export function getLanguageModel(modelName?: string) {
  const provider = process.env.AI_PROVIDER || "google";
  switch (provider) {
    case "openai":
      return openai(modelName || "gpt-4o-mini");
    case "anthropic":
      return anthropic(modelName || "claude-3-5-sonnet-20240620");
    case "google":
    default:
      return google(modelName || "gemini-1.5-flash");
  }
}`,
    benefits: [
      "Vercel AI SDK 3.x standardized stream format",
      "Immediate fallback if an external provider suffers an outage",
      "Atomic token credit meter check before streaming starts",
    ],
  },
  {
    id: "billing",
    title: "Dual Billing Engine",
    subtitle: "Stripe Direct + Lemon Squeezy MoR",
    badge: "Payments",
    icon: CreditCard,
    description:
      "Use Stripe for raw developer power and lowest transaction rates, or Lemon Squeezy for zero-headache automatic global tax and VAT remittance across 100+ countries.",
    codeSnippet: `// src/lib/payments/index.ts - Unified Payment Provider
export interface PaymentProvider {
  createCheckoutSession(params: CreateCheckoutParams): Promise<CheckoutSessionResult>;
  createCustomerPortalSession(params: CreatePortalParams): Promise<string>;
  cancelSubscription(subscriptionId: string): Promise<void>;
}

export function getPaymentProvider(): PaymentProvider {
  const providerType = process.env.PAYMENT_PROVIDER || "stripe";
  return providerType === "lemonsqueezy"
    ? new LemonSqueezyPaymentProvider()
    : new StripePaymentProvider();
}`,
    benefits: [
      "Drop-in checkout session creation",
      "Unified subscription webhook normalization",
      "Customer self-service billing portal integration",
    ],
  },
  {
    id: "auth",
    title: "NextAuth v5 Multi-Tenancy",
    subtitle: "Self-Hostable Auth • Zero SaaS Tax",
    badge: "Security",
    icon: Lock,
    description:
      "Auth0 and Clerk charge aggressively per Monthly Active User. LaunchForge uses NextAuth v5 (Auth.js) and PostgreSQL Prisma schemas for 100% data ownership and $0 recurring authentication fees.",
    codeSnippet: `// src/middleware.ts - Edge Organization Resolver
export default auth((req) => {
  const { pathname } = req.nextUrl;
  const isLoggedIn = !!req.auth;

  if (pathname.startsWith("/dashboard") && !isLoggedIn) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }
  // Automatically injects active workspace context into request headers
  const response = NextResponse.next();
  if (req.auth?.user?.activeTeamId) {
    response.headers.set("x-team-id", req.auth.user.activeTeamId);
  }
  return response;
});`,
    benefits: [
      "OAuth (GitHub, Google) + Magic Link + Credentials",
      "Multi-tenant RBAC: Owner, Admin, Member roles",
      "Prisma Adapter with full index optimization",
    ],
  },
  {
    id: "webhooks",
    title: "Webhook Replay Defense",
    subtitle: "Raw Body HMAC + Idempotency Ledger",
    badge: "Reliability",
    icon: ShieldCheck,
    description:
      "Never credit a customer twice. Every incoming webhook verifies raw HMAC cryptographic signatures and records the eventId in a database-enforced idempotency ledger before taking action.",
    codeSnippet: `// src/app/api/webhooks/stripe/route.ts - Hardened Handler
const event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);

// Enforce single-execution idempotency
const existing = await db.webhookEvent.findUnique({ where: { eventId: event.id } });
if (existing) {
  return NextResponse.json({ status: "already_processed" }, { status: 200 });
}

await db.$transaction(async (tx) => {
  await tx.webhookEvent.create({ data: { eventId: event.id, provider: "stripe" } });
  await handleSubscriptionUpdate(tx, event);
});`,
    benefits: [
      "Prevents duplicate balance credit grants",
      "Immutable webhook audit log in PostgreSQL",
      "Raw body verification compatible with Next.js App Router",
    ],
  },
];

export function InteractiveArchitecture() {
  const [activePillar, setActivePillar] = useState<ArchitecturePillar>(PILLARS[0]);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(activePillar.codeSnippet);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="architecture" className="py-24 border-t border-white/5 bg-canvasSubtle/30">
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surfaceElevated border border-white/5 shadow-neomorph-outset text-xs text-sky-400">
            <Code2 className="w-3.5 h-3.5" /> Battle-Tested Architecture
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight">
            Designed for Senior Engineers
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed text-balance">
            Zero vendor lock-in, zero monkey-patching. Inspect the four core abstractions that power every LaunchForge application.
          </p>
        </div>

        {/* Pillar Selection Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {PILLARS.map((pillar) => {
            const isActive = activePillar.id === pillar.id;
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.id}
                onClick={() => setActivePillar(pillar)}
                className={`p-5 rounded-2xl text-left transition-all relative ${
                  isActive
                    ? "bg-surfaceElevated border border-sky-500/40 shadow-neomorph-inset ring-1 ring-sky-500/20"
                    : "neomorph-card neomorph-card-hover"
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center border border-white/5 ${
                      isActive
                        ? "bg-sky-500/15 text-sky-400 shadow-neomorph-inset-sm"
                        : "bg-surface text-slate-400 shadow-neomorph-outset-sm"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 px-2 py-0.5 rounded bg-surface border border-white/5">
                    {pillar.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold font-heading text-white mb-1">
                  {pillar.title}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-1">{pillar.subtitle}</p>
              </button>
            );
          })}
        </div>

        {/* Tab Detail & Code Viewer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Pillar Details Description */}
          <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 rounded-3xl bg-surface border border-white/10 shadow-neomorph-outset">
            <div className="space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-mono uppercase tracking-widest text-sky-400">
                  {activePillar.badge} Implementation
                </span>
                <h3 className="text-2xl font-bold font-heading text-white">
                  {activePillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {activePillar.description}
                </p>
              </div>

              <div className="space-y-3 pt-4 border-t border-white/5">
                <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
                  Key Engineering Advantages:
                </h4>
                {activePillar.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <Check className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
              <span className="font-mono">Ready in template</span>
              <a
                href="https://github.com/MeteAdam/LaunchForge"
                target="_blank"
                rel="noreferrer"
                className="text-sky-400 hover:text-sky-300 font-medium flex items-center gap-1"
              >
                View full repository <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Code Viewer Box */}
          <div className="lg:col-span-7 rounded-3xl bg-canvasSubtle border border-white/10 shadow-neomorph-inset p-5 sm:p-7 flex flex-col justify-between font-mono text-xs">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4 text-slate-400">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/70" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/70" />
                  </div>
                  <span className="ml-2 text-slate-300 font-medium text-[11px]">
                    Production TypeScript Implementation
                  </span>
                </div>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 hover:bg-surfaceElevated text-slate-300 text-xs transition-colors shadow-neomorph-outset-sm"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied" : "Copy Code"}</span>
                </button>
              </div>

              <pre className="text-slate-200 overflow-x-auto custom-scrollbar leading-relaxed whitespace-pre font-mono text-xs py-2">
                <code>{activePillar.codeSnippet}</code>
              </pre>
            </div>

            <div className="pt-4 border-t border-white/5 mt-4 text-[11px] text-slate-500 flex items-center justify-between">
              <span>Clean Architecture • Zero Technical Debt</span>
              <span>100% Typed with TypeScript strict mode</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
