import React from "react";
import { getCurrentWorkspace, getCurrentUser } from "@/lib/auth/session";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Zap, Bot, CreditCard, Users, ArrowUpRight, Sparkles, Activity } from "lucide-react";
import Link from "next/link";
import { getAIProviderConfig } from "@/lib/ai";

export default async function DashboardOverviewPage() {
  const user = await getCurrentUser();
  const workspace = await getCurrentWorkspace();
  const providerConfig = getAIProviderConfig();

  const creditBalance = workspace?.team.creditBalance?.amount ?? 50000;
  const subscription = workspace?.team.subscription;

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-2xl bg-surface border border-white/5 shadow-neomorph-outset">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold font-heading text-white">
              Welcome back, {user?.name || "Builder"}
            </h1>
            <Badge variant="default" className="text-[10px]">
              {workspace?.role || "OWNER"}
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-400">
            Workspace: <span className="text-slate-200 font-medium">{workspace?.team.name}</span> • Active AI Engine: <span className="text-sky-400 font-mono">{providerConfig.displayName}</span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link href="/dashboard/ai-chat">
            <Button className="gap-2">
              <Sparkles className="w-4 h-4" /> Launch AI Copilot
            </Button>
          </Link>
          <Link href="/dashboard/billing">
            <Button variant="secondary">Manage Billing</Button>
          </Link>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="neomorph-card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">AI Credit Balance</span>
            <div className="p-2 rounded-xl bg-surfaceElevated text-amber-400 shadow-neomorph-inset">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-heading text-white">
            {creditBalance.toLocaleString()}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Available for streaming</p>
        </Card>

        <Card className="neomorph-card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">Active AI Model</span>
            <div className="p-2 rounded-xl bg-surfaceElevated text-sky-400 shadow-neomorph-inset">
              <Bot className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xl font-bold font-heading text-white truncate">
            {providerConfig.defaultModel}
          </p>
          <p className="text-[11px] text-sky-400 mt-1">{providerConfig.provider.toUpperCase()} provider</p>
        </Card>

        <Card className="neomorph-card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">Subscription Status</span>
            <div className="p-2 rounded-xl bg-surfaceElevated text-emerald-400 shadow-neomorph-inset">
              <CreditCard className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-heading text-white">
            {subscription?.planTier || "STARTER"}
          </p>
          <p className="text-[11px] text-emerald-400 mt-1">
            {subscription?.status || "ACTIVE (Free Tier)"}
          </p>
        </Card>

        <Card className="neomorph-card p-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-slate-400">Team Members</span>
            <div className="p-2 rounded-xl bg-surfaceElevated text-indigo-400 shadow-neomorph-inset">
              <Users className="w-4 h-4" />
            </div>
          </div>
          <p className="text-2xl font-bold font-heading text-white">
            {user?.memberships.length || 1}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">Multi-tenant active</p>
        </Card>
      </div>

      {/* Quick Architecture Audit Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 neomorph-card p-6 space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-white/5">
            <h2 className="text-base font-semibold text-white font-heading flex items-center gap-2">
              <Activity className="w-4 h-4 text-sky-400" /> System Status & Security Guards
            </h2>
            <Badge variant="success">All Systems Operational</Badge>
          </div>

          <div className="space-y-3">
            {[
              {
                title: "NextAuth v5 (Auth.js) Session Engine",
                desc: "Edge-compatible route protection with JWT and PostgreSQL PrismaAdapter.",
                status: "Operational",
              },
              {
                title: "Stripe & Lemon Squeezy Idempotency Guard",
                desc: "Raw body cryptographic verification active with WebhookEvent ledger.",
                status: "Protected",
              },
              {
                title: "Atomic Token-Metered Credit Engine",
                desc: "Race-condition prevention with pre-check and Prisma $transaction logs.",
                status: "Active",
              },
              {
                title: "Zero Code Provider Switcher (AI_PROVIDER)",
                desc: `Currently routing to ${providerConfig.displayName}.`,
                status: "Ready",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3.5 rounded-xl bg-surfaceElevated/60 border border-white/5 shadow-neomorph-inset"
              >
                <div>
                  <p className="text-xs font-semibold text-white">{item.title}</p>
                  <p className="text-[11px] text-slate-400">{item.desc}</p>
                </div>
                <Badge variant="secondary" className="text-[10px]">
                  {item.status}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Launch Guide */}
        <Card className="neomorph-card p-6 space-y-4">
          <h2 className="text-base font-semibold text-white font-heading">
            Quickstart Tasks
          </h2>
          <div className="space-y-3 text-xs text-slate-300">
            <div className="p-3 rounded-xl bg-surfaceElevated border border-white/5 space-y-1">
              <p className="font-semibold text-white">1. Configure Your .env</p>
              <p className="text-slate-400 text-[11px]">Set AI_PROVIDER=google and add your Gemini API key.</p>
            </div>
            <div className="p-3 rounded-xl bg-surfaceElevated border border-white/5 space-y-1">
              <p className="font-semibold text-white">2. Test Stripe Webhooks</p>
              <p className="text-slate-400 text-[11px]">Run stripe listen --forward-to localhost:3000/api/webhooks/stripe</p>
            </div>
            <div className="p-3 rounded-xl bg-surfaceElevated border border-white/5 space-y-1">
              <p className="font-semibold text-white">3. Deploy to Vercel</p>
              <p className="text-slate-400 text-[11px]">Push to GitHub and link to Supabase / Neon PostgreSQL.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
