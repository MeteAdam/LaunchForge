"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Terminal,
  ArrowRight,
  Bot,
  Zap,
  CheckCircle2,
  Play,
  RotateCcw,
  Cpu,
  Layers,
  ShieldCheck,
  CreditCard,
  Copy,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ModelPreset {
  id: "google" | "openai" | "anthropic";
  name: string;
  badge: string;
  speed: string;
  defaultCost: string;
}

const MODELS: ModelPreset[] = [
  {
    id: "google",
    name: "Gemini 1.5 Flash / Pro",
    badge: "Default in .env",
    speed: "42ms TTFT",
    defaultCost: "1 Credit / Token",
  },
  {
    id: "openai",
    name: "GPT-4o & GPT-4o-mini",
    badge: "Drop-in",
    speed: "65ms TTFT",
    defaultCost: "2 Credits / Token",
  },
  {
    id: "anthropic",
    name: "Claude 3.5 Sonnet",
    badge: "Drop-in",
    speed: "58ms TTFT",
    defaultCost: "2 Credits / Token",
  },
];

const PROMPT_PRESETS = [
  {
    title: "Generate B2B Pricing Strategy",
    prompt: "Design a 3-tier SaaS pricing model with usage-based AI token metering.",
    response: `// LaunchForge Pricing Engine Output
export const PRICING_TIERS = {
  starter: { price: 0, credits: 10_000, rbac: ["member"] },
  pro: { price: 39, credits: 500_000, rbac: ["owner", "admin"] },
  enterprise: { price: 199, credits: 5_000_000, customBilling: true }
};
// Atomically deducts from Workspace credit ledger via Prisma $transaction.`,
    tokenCost: 185,
  },
  {
    title: "Draft Multi-Tenant RBAC Policy",
    prompt: "Create an edge middleware helper for team organization resolution.",
    response: `// Edge Session Resolver (NextAuth v5 + RBAC)
export async function verifyWorkspaceRole(req: NextRequest, minRole: Role) {
  const session = await auth();
  if (!session?.user) throw new AuthError("Unauthorized");
  
  const membership = await db.membership.findFirst({
    where: { userId: session.user.id, teamId: req.headers.get("x-team-id") }
  });
  return membership?.role === minRole || membership?.role === "OWNER";
}`,
    tokenCost: 240,
  },
  {
    title: "Verify Webhook Idempotency",
    prompt: "Simulate a Stripe / Lemon Squeezy webhook signature verification.",
    response: `// Raw-body Signature Verification & Idempotency Lock
const isProcessed = await db.webhookEvent.findUnique({ where: { eventId } });
if (isProcessed) return NextResponse.json({ status: "already_processed" });

await db.$transaction([
  db.webhookEvent.create({ data: { eventId, provider: "stripe" } }),
  db.creditBalance.update({ where: { teamId }, data: { balance: { increment: 500000 } } })
]);`,
    tokenCost: 215,
  },
];

export function MarketingHero() {
  const [selectedModel, setSelectedModel] = useState<ModelPreset>(MODELS[0]);
  const [selectedPromptIdx, setSelectedPromptIdx] = useState(0);
  const [inputText, setInputText] = useState(PROMPT_PRESETS[0].prompt);
  const [outputText, setOutputText] = useState(PROMPT_PRESETS[0].response);
  const [isStreaming, setIsStreaming] = useState(false);
  const [credits, setCredits] = useState(984250);
  const [copied, setCopied] = useState(false);
  const [latencyMs, setLatencyMs] = useState(138);

  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    containerRef.current.style.setProperty("--mouse-x", `${x}px`);
    containerRef.current.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleSelectPreset = (idx: number) => {
    setSelectedPromptIdx(idx);
    setInputText(PROMPT_PRESETS[idx].prompt);
    triggerStreamingSimulation(PROMPT_PRESETS[idx].response, PROMPT_PRESETS[idx].tokenCost);
  };

  const triggerStreamingSimulation = (fullText: string, cost: number) => {
    if (isStreaming) return;
    setIsStreaming(true);
    setOutputText("");
    const startTime = Date.now();

    let i = 0;
    const interval = setInterval(() => {
      i += 3;
      if (i >= fullText.length) {
        setOutputText(fullText);
        setIsStreaming(false);
        setCredits((prev) => Math.max(0, prev - cost));
        setLatencyMs(Date.now() - startTime);
        clearInterval(interval);
      } else {
        setOutputText(fullText.slice(0, i));
      }
    }, 18);
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(outputText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="sandbox"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative pt-16 pb-24 overflow-hidden spotlight-card"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        {/* Top Feature Tag */}
        <div className="flex justify-center mb-6">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-surfaceElevated border border-white/10 shadow-neomorph-outset text-xs text-slate-300"
          >
            <span className="flex h-2 w-2 rounded-full bg-sky-400 animate-pulse" />
            <span className="font-medium text-slate-200">
              Vercel AI SDK 3.x • Gemini, OpenAI & Claude Drop-In
            </span>
            <span className="text-slate-500">•</span>
            <span className="text-sky-400 font-mono text-[11px]">Zero SaaS Lock-in</span>
          </motion.div>
        </div>

        {/* Hero Title & Value Proposition */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-bold font-heading tracking-tight text-white leading-[1.08] text-balance"
          >
            The Production B2B SaaS Foundation with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-400 to-sky-500">
              Multi-Provider AI & Dual Billing
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed text-balance"
          >
            Built on Next.js 14 App Router, NextAuth v5, Multi-Tenant Postgres, Stripe & Lemon Squeezy, and Atomic Token-Metered Streaming. Own 100% of your source code.
          </motion.p>

          {/* CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <Link href="#pricing">
              <Button size="lg" className="w-full sm:w-auto gap-2 px-8 text-slate-950 font-bold neomorph-btn-primary">
                Get LaunchForge ($49) <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Link href="#architecture">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto gap-2 px-7 neomorph-btn-secondary">
                <Terminal className="w-4 h-4 text-sky-400" /> Explore Architecture
              </Button>
            </Link>
          </motion.div>

          {/* Stack Pills */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-2.5 pt-4 text-xs text-slate-400"
          >
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Next.js 14 App Router
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> NextAuth v5 (Auth.js)
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Multi-Tenant PostgreSQL
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Stripe + Lemon Squeezy
            </span>
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" /> Gemini / OpenAI / Anthropic
            </span>
          </motion.div>
        </div>

        {/* Interactive Live AI Copilot Sandbox Preview */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-14 max-w-5xl mx-auto rounded-3xl bg-surface border border-white/10 shadow-neomorph-outset-lg p-4 sm:p-7"
        >
          {/* Top Bar with Live Telemetry */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/5 mb-6">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 shadow-sm" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 shadow-sm" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 shadow-sm" />
              </div>
              <span className="text-xs font-mono text-slate-400 hidden sm:inline">
                launchforge://sandbox/ai-streaming-router
              </span>
            </div>

            {/* Real-time Token & Provider Telemetry */}
            <div className="flex items-center gap-3 text-xs">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-surfaceElevated border border-white/5 shadow-neomorph-inset-sm font-mono">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-slate-400">Balance:</span>
                <span className="text-white font-bold">{credits.toLocaleString()}</span>
                <span className="text-slate-500 text-[10px]">tokens</span>
              </div>
              <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[11px]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>{latencyMs}ms</span>
              </div>
            </div>
          </div>

          {/* Model Switcher Tabs */}
          <div className="space-y-4 mb-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Select Active AI Provider (Zero Code Change):
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                Controlled by <code className="text-sky-400">AI_PROVIDER</code> in .env
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {MODELS.map((model) => {
                const isActive = selectedModel.id === model.id;
                return (
                  <button
                    key={model.id}
                    onClick={() => {
                      setSelectedModel(model);
                      triggerStreamingSimulation(
                        PROMPT_PRESETS[selectedPromptIdx].response,
                        PROMPT_PRESETS[selectedPromptIdx].tokenCost
                      );
                    }}
                    className={`p-3.5 rounded-2xl text-left transition-all relative ${
                      isActive
                        ? "bg-surfaceElevated border border-sky-500/40 shadow-neomorph-inset ring-1 ring-sky-500/20"
                        : "bg-surface border border-white/5 shadow-neomorph-outset-sm hover:border-white/10 hover:bg-surfaceElevated/50"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-heading font-semibold text-sm text-white flex items-center gap-2">
                        <Bot className={`w-4 h-4 ${isActive ? "text-sky-400" : "text-slate-400"}`} />
                        {model.name}
                      </span>
                      {isActive && <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />}
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>{model.speed}</span>
                      <span className="font-mono text-sky-400/90">{model.badge}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Prompt Preset Quick Chips */}
          <div className="space-y-2 mb-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                Simulate Production SaaS Task:
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {PROMPT_PRESETS.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectPreset(idx)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    selectedPromptIdx === idx
                      ? "bg-sky-500/15 border border-sky-500/30 text-sky-300 shadow-neomorph-inset-sm"
                      : "bg-surfaceElevated border border-white/5 text-slate-400 hover:text-white shadow-neomorph-outset-sm"
                  }`}
                >
                  {preset.title}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Terminal Output Window */}
          <div className="rounded-2xl bg-canvasSubtle border border-white/10 shadow-neomorph-inset p-4 sm:p-5 relative font-mono text-xs">
            <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3 text-slate-400">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-sky-400" />
                <span className="text-slate-300 font-medium">Model Output Stream</span>
                {isStreaming && (
                  <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 text-[10px] animate-pulse">
                    Streaming...
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyCode}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-white/5 hover:bg-surfaceElevated text-slate-300 text-[11px] transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? "Copied" : "Copy Code"}</span>
                </button>
                <button
                  onClick={() =>
                    triggerStreamingSimulation(
                      PROMPT_PRESETS[selectedPromptIdx].response,
                      PROMPT_PRESETS[selectedPromptIdx].tokenCost
                    )
                  }
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-surface border border-white/5 hover:bg-surfaceElevated text-slate-300 text-[11px] transition-colors"
                  title="Re-run Stream"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Code Output with Typewriter Cursor */}
            <pre className="text-slate-200 overflow-x-auto custom-scrollbar leading-relaxed whitespace-pre-wrap min-h-[140px]">
              <code>{outputText}</code>
              {isStreaming && <span className="inline-block w-2 h-4 ml-0.5 bg-sky-400 animate-pulse align-middle" />}
            </pre>

            {/* Audit Status Bar */}
            <div className="mt-4 pt-3 border-t border-white/5 flex flex-wrap items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                Audit Log: Pre-check approved • Deducted{" "}
                <span className="text-amber-400 font-semibold">{PROMPT_PRESETS[selectedPromptIdx].tokenCost}</span> tokens
              </span>
              <span className="text-slate-500">Atomic Prisma $transaction ledger verified</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
