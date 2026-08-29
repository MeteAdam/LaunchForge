"use client";

import React, { useRef } from "react";
import {
  Cpu,
  CreditCard,
  Lock,
  Users,
  Palette,
  ShieldCheck,
  Zap,
  CheckCircle2,
  KeyRound,
  Database,
  Layers,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function MarketingFeatures() {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const cards = document.querySelectorAll(".bento-spotlight-card");
    cards.forEach((card) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      (card as HTMLElement).style.setProperty("--mouse-x", `${x}px`);
      (card as HTMLElement).style.setProperty("--mouse-y", `${y}px`);
    });
  };

  return (
    <section
      id="features"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="py-24 border-t border-white/5 bg-canvas"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surfaceElevated border border-white/5 shadow-neomorph-outset text-xs text-sky-400">
            <Layers className="w-3.5 h-3.5" /> Full Stack Capabilities
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight">
            Everything You Need to Scale to $50k/mo
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed text-balance">
            Crafted for speed, modularity, and zero ongoing vendor fees. Every layer is pre-configured and tested.
          </p>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
          {/* Bento Item 1: Multi-Provider AI (Large 7-col) */}
          <div className="md:col-span-7 p-6 sm:p-8 rounded-3xl bg-surface border border-white/10 shadow-neomorph-outset bento-spotlight-card spotlight-card flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-surfaceElevated shadow-neomorph-outset flex items-center justify-center text-sky-400 border border-white/5">
                  <Cpu className="w-6 h-6" />
                </div>
                <Badge variant="default" className="font-mono text-[10px]">
                  Drop-In SDK
                </Badge>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white mb-2">
                Multi-Provider AI Streaming
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Switch seamlessly between Google Gemini 1.5, OpenAI GPT-4o, and Anthropic Claude 3.5 by setting <code className="text-sky-400 font-mono">AI_PROVIDER</code> in your environment variables. Zero frontend or backend code modifications.
              </p>
            </div>

            {/* Mini Visual Preview */}
            <div className="p-4 rounded-2xl bg-canvasSubtle border border-white/5 shadow-neomorph-inset space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between text-slate-400 text-[11px] pb-2 border-b border-white/5">
                <span>AI_PROVIDER=google</span>
                <span className="text-emerald-400">● Gemini 1.5 Flash Active</span>
              </div>
              <div className="flex items-center gap-2 pt-1 text-slate-300">
                <span className="text-sky-400">&gt;</span>
                <span className="truncate">streamText({'{'} model: getLanguageModel(), prompt {'}'})</span>
              </div>
            </div>
          </div>

          {/* Bento Item 2: Dual Billing Engine (5-col) */}
          <div className="md:col-span-5 p-6 sm:p-8 rounded-3xl bg-surface border border-white/10 shadow-neomorph-outset bento-spotlight-card spotlight-card flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-2xl bg-surfaceElevated shadow-neomorph-outset flex items-center justify-center text-emerald-400 border border-white/5">
                  <CreditCard className="w-6 h-6" />
                </div>
                <Badge variant="amber" className="font-mono text-[10px]">
                  Global VAT Ready
                </Badge>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-heading text-white mb-2">
                Stripe & Lemon Squeezy
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-6">
                Choose direct Stripe processing or let Lemon Squeezy act as your Merchant of Record for automated sales tax compliance across 100+ nations.
              </p>
            </div>

            {/* Mini Visual Preview */}
            <div className="p-4 rounded-2xl bg-canvasSubtle border border-white/5 shadow-neomorph-inset font-mono text-xs space-y-1.5">
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-slate-400">Webhook Replay Defense:</span>
                <span className="text-emerald-400 font-semibold">Active (HMAC)</span>
              </div>
              <div className="text-slate-500 text-[10px]">
                Audit ledger records eventId before credit dispatch
              </div>
            </div>
          </div>

          {/* Bento Item 3: Self-Hostable Auth (4-col) */}
          <div className="md:col-span-4 p-6 sm:p-8 rounded-3xl bg-surface border border-white/10 shadow-neomorph-outset bento-spotlight-card spotlight-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-surfaceElevated shadow-neomorph-outset flex items-center justify-center text-sky-400 border border-white/5 mb-5">
                <Lock className="w-6 h-6" />
              </div>

              <h3 className="text-lg sm:text-xl font-bold font-heading text-white mb-2">
                NextAuth v5 (Auth.js)
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Self-hostable authentication with GitHub, Google OAuth, Magic Links, and Credentials. Avoid escalating monthly per-user fees from Clerk or Auth0.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-sky-400" />
              <span>Full PostgreSQL user ownership</span>
            </div>
          </div>

          {/* Bento Item 4: Multi-Tenant Workspaces (4-col) */}
          <div className="md:col-span-4 p-6 sm:p-8 rounded-3xl bg-surface border border-white/10 shadow-neomorph-outset bento-spotlight-card spotlight-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-surfaceElevated shadow-neomorph-outset flex items-center justify-center text-amber-400 border border-white/5 mb-5">
                <Users className="w-6 h-6" />
              </div>

              <h3 className="text-lg sm:text-xl font-bold font-heading text-white mb-2">
                Multi-Tenancy & RBAC
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Organization models, team invites, and fine-grained permissions (Owner, Admin, Member) with automatic workspace context resolution in edge middleware.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-amber-400" />
              <span>Edge session header injection</span>
            </div>
          </div>

          {/* Bento Item 5: Atomic Token Metering (4-col) */}
          <div className="md:col-span-4 p-6 sm:p-8 rounded-3xl bg-surface border border-white/10 shadow-neomorph-outset bento-spotlight-card spotlight-card flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-surfaceElevated shadow-neomorph-outset flex items-center justify-center text-emerald-400 border border-white/5 mb-5">
                <Zap className="w-6 h-6" />
              </div>

              <h3 className="text-lg sm:text-xl font-bold font-heading text-white mb-2">
                Atomic Token Ledger
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Prevents balance race conditions. Pre-checks available credits before LLM generation and deducts actual usage atomically inside a database transaction.
              </p>
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2 text-xs text-slate-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Zero credit overdraw guarantee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
