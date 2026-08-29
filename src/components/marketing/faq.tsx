"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  category: "all" | "ai" | "billing" | "auth" | "licensing";
  q: string;
  a: string;
}

const FAQS: FAQItem[] = [
  {
    category: "ai",
    q: "How does the zero-code AI Provider switching work?",
    a: "LaunchForge wraps LLM operations in a unified factory layer (src/lib/ai/). Simply set AI_PROVIDER=google, AI_PROVIDER=openai, or AI_PROVIDER=anthropic in your .env. The streaming route handlers, credit manager, and client UI adapt immediately without altering code.",
  },
  {
    category: "billing",
    q: "Why include both Stripe and Lemon Squeezy?",
    a: "Stripe offers the lowest transaction fees and best developer tooling. Lemon Squeezy operates as a Merchant of Record, automatically calculating, collecting, and remitting international VAT and sales taxes across 100+ countries, removing tax compliance friction.",
  },
  {
    category: "auth",
    q: "Can I run this without recurring third-party auth costs?",
    a: "Yes. By choosing NextAuth v5 (Auth.js) and PostgreSQL, you own 100% of your user records and session data. You never face MAU fees that scale unpredictably as your user base grows.",
  },
  {
    category: "ai",
    q: "How does token metering prevent race conditions?",
    a: "Before invoking the AI model, an atomic pre-check validates that the workspace has sufficient balance. When streaming concludes, a Prisma $transaction deducts exact consumption and creates an immutable audit record in CreditTransaction.",
  },
  {
    category: "billing",
    q: "How does webhook idempotency protect against double credits?",
    a: "Every incoming webhook verifies the raw HMAC signature, then checks if the eventId exists in the WebhookEvent database table. If duplicate events arrive from payment retries, they are acknowledged and safely discarded.",
  },
  {
    category: "licensing",
    q: "What rights are included with the boilerplate license?",
    a: "You receive a lifetime commercial license to build unlimited personal, SaaS, and client projects with full source code ownership. Reselling LaunchForge as a standalone competing boilerplate is prohibited.",
  },
];

const CATEGORIES = [
  { id: "all", label: "All Questions" },
  { id: "ai", label: "AI & Token Metering" },
  { id: "billing", label: "Billing & Webhooks" },
  { id: "auth", label: "Auth & Database" },
  { id: "licensing", label: "Licensing" },
];

export function MarketingFAQ() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);

  const filteredFaqs =
    activeCategory === "all"
      ? FAQS
      : FAQS.filter((f) => f.category === activeCategory);

  const toggleFaq = (idx: number) => {
    setExpandedIdx(expandedIdx === idx ? null : idx);
  };

  return (
    <section id="faq" className="py-24 border-t border-white/5 bg-canvasSubtle/30">
      <div className="container max-w-4xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surfaceElevated border border-white/5 shadow-neomorph-outset text-xs text-sky-400">
            <HelpCircle className="w-3.5 h-3.5" /> Frequently Asked Questions
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight">
            Clear Answers for Developers
          </h2>
          <p className="text-sm text-slate-400">
            Everything you need to know about the architecture, security, and deployment.
          </p>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setExpandedIdx(0);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat.id
                    ? "bg-sky-500/15 border border-sky-500/40 text-sky-300 shadow-neomorph-inset-sm"
                    : "bg-surface border border-white/5 text-slate-400 hover:text-white shadow-neomorph-outset-sm"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Fluid Accordion List */}
        <div className="space-y-3">
          {filteredFaqs.map((faq, idx) => {
            const isExpanded = expandedIdx === idx;
            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all overflow-hidden ${
                  isExpanded
                    ? "bg-surfaceElevated border border-white/10 shadow-neomorph-inset"
                    : "neomorph-card neomorph-card-hover"
                }`}
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <h3 className="text-sm sm:text-base font-semibold text-white font-heading">
                    {faq.q}
                  </h3>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="w-6 h-6 rounded-lg bg-surface border border-white/5 flex items-center justify-center text-slate-400 flex-shrink-0"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </motion.div>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-0 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
