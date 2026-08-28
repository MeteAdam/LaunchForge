"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sparkles,
  ArrowRight,
  Shield,
  Zap,
  CreditCard,
  Layers,
  Terminal,
  Bot,
  CheckCircle2,
} from "lucide-react";

export function MarketingHero() {
  return (
    <section className="relative pt-20 pb-24 overflow-hidden">
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Feature Pill */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-surfaceElevated border border-white/10 shadow-neomorph-outset text-xs text-slate-300">
            <span className="flex h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="font-medium text-slate-200">
              Vercel AI SDK 3.x + Google Gemini, OpenAI & Claude Drop-in Ready
            </span>
            <ArrowRight className="w-3 h-3 text-slate-400" />
          </div>
        </div>

        {/* Hero Title & Pitch */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold font-heading tracking-tight text-white leading-[1.1]">
            Ship Your Commercial SaaS in{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-400 to-sky-500">
              Days, Not Months
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            The enterprise-grade boilerplate with Next.js 14 App Router, NextAuth v5, Multi-Tenancy, Dual Billing (Stripe & Lemon Squeezy), and Atomic Token-Metered AI Streaming.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="#pricing">
              <Button size="lg" className="w-full sm:w-auto gap-2 px-8 text-slate-950 font-semibold shadow-neomorph-outset">
                <Sparkles className="w-4 h-4" /> Get LaunchForge ($49)
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto gap-2 px-8">
                Explore Live Demo <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {/* Tech Stack Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6 text-xs text-slate-400">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Next.js 14 App Router
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Multi-Tenant PostgreSQL
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> NextAuth v5 (Auth.js)
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Stripe + Lemon Squeezy
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Gemini / OpenAI / Anthropic
            </span>
          </div>
        </div>

        {/* Hero Interactive Tactile Dashboard Preview */}
        <div className="mt-16 max-w-5xl mx-auto rounded-2xl bg-surface border border-white/10 shadow-neomorph-outset-lg p-3 sm:p-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-6">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-3 text-xs font-mono text-slate-400">
                https://your-saas.com/dashboard/ai-chat
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="default">Production Ready</Badge>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Metric 1 */}
            <div className="p-4 rounded-xl bg-surfaceElevated border border-white/5 shadow-neomorph-inset">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-medium">Workspace Balance</span>
                <Zap className="w-4 h-4 text-amber-400" />
              </div>
              <p className="text-2xl font-bold font-heading text-white">984,250</p>
              <p className="text-[11px] text-sky-400 mt-1">Tokens remaining this cycle</p>
            </div>

            {/* Metric 2 */}
            <div className="p-4 rounded-xl bg-surfaceElevated border border-white/5 shadow-neomorph-inset">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-medium">Active AI Provider</span>
                <Bot className="w-4 h-4 text-sky-400" />
              </div>
              <p className="text-2xl font-bold font-heading text-white">Gemini 1.5</p>
              <p className="text-[11px] text-slate-400 mt-1">Swappable via AI_PROVIDER in .env</p>
            </div>

            {/* Metric 3 */}
            <div className="p-4 rounded-xl bg-surfaceElevated border border-white/5 shadow-neomorph-inset">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-medium">Subscription Tier</span>
                <CreditCard className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-bold font-heading text-white">Pro Plan</p>
              <p className="text-[11px] text-emerald-400 mt-1">Stripe Webhook Idempotency Active</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
