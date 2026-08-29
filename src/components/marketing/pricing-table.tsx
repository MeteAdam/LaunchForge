"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Check, Sparkles, Zap, ArrowRight, ShieldCheck } from "lucide-react";
import { PRICING_PLANS } from "@/lib/payments/types";
import Link from "next/link";
import { motion } from "framer-motion";

export function MarketingPricingTable() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 border-t border-white/5 bg-canvas">
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surfaceElevated border border-white/5 shadow-neomorph-outset text-xs text-sky-400">
            <Zap className="w-3.5 h-3.5" /> Simple, Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight">
            One-Time Investment, Lifetime Ownership
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed text-balance">
            Start building immediately with full source code access. Zero recurring per-user SaaS fees or platform royalties.
          </p>

          {/* Billing Interval Spring Toggle */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <span
              className={`text-xs font-medium cursor-pointer transition-colors ${
                !isYearly ? "text-white" : "text-slate-400 hover:text-slate-200"
              }`}
              onClick={() => setIsYearly(false)}
            >
              Standard Tier
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="w-14 h-8 rounded-full bg-surfaceElevated border border-white/10 shadow-neomorph-inset p-1 relative transition-colors focus:outline-none"
              aria-label="Toggle annual plan"
            >
              <motion.div
                layout
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className={`w-6 h-6 rounded-full bg-sky-400 shadow-neomorph-outset-sm ${
                  isYearly ? "ml-auto bg-sky-300" : "mr-auto"
                }`}
              />
            </button>
            <span
              className={`text-xs font-medium flex items-center gap-1.5 cursor-pointer transition-colors ${
                isYearly ? "text-white" : "text-slate-400 hover:text-slate-200"
              }`}
              onClick={() => setIsYearly(true)}
            >
              Annual Billing
              <Badge variant="amber" className="text-[10px] px-2 py-0">
                Save 20%
              </Badge>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
          {Object.values(PRICING_PLANS).map((plan) => {
            const price = isYearly ? plan.priceYearly : plan.priceMonthly;
            const period = isYearly ? "/yr" : "/mo";

            return (
              <div
                key={plan.id}
                className={`relative flex flex-col justify-between p-7 sm:p-8 rounded-3xl transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-surfaceElevated border border-sky-500/40 shadow-neomorph-outset-lg ring-1 ring-sky-500/20"
                    : "neomorph-card neomorph-card-hover"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-3.5 py-1 rounded-full bg-gradient-to-r from-sky-400 to-sky-500 text-slate-950 font-bold uppercase tracking-wider text-[10px] shadow-neomorph-outset-sm">
                      Most Popular • Boilerplate Pick
                    </span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xl font-bold font-heading text-white">{plan.name}</h3>
                    {plan.highlighted && <Zap className="w-5 h-5 text-sky-400" />}
                  </div>

                  <p className="text-xs text-slate-400 min-h-[36px] mb-6 leading-relaxed">
                    {plan.description}
                  </p>

                  <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-white/5">
                    <span className="text-4xl sm:text-5xl font-bold font-heading text-white font-mono tracking-tight">
                      ${price}
                    </span>
                    <span className="text-xs text-slate-400">{period}</span>
                  </div>

                  <div className="space-y-3">
                    <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Included Stack & Access:
                    </p>
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                        <Check className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8 mt-6 border-t border-white/5">
                  <Link href={`/login?plan=${plan.id}`}>
                    <Button
                      size="lg"
                      className={`w-full font-bold text-sm ${
                        plan.highlighted
                          ? "neomorph-btn-primary text-slate-950"
                          : "neomorph-btn-secondary text-white"
                      }`}
                    >
                      {plan.priceMonthly === 0 ? "Start for Free" : "Get Instant Access"}
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 text-center text-xs text-slate-400 flex items-center justify-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span>Lifetime updates included • Full Git repository source code ownership</span>
        </div>
      </div>
    </section>
  );
}
