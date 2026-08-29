"use client";

import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calculator, Clock, DollarSign, Sparkles, ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export function MarketingRoiCalculator() {
  const [hourlyRate, setHourlyRate] = useState(85);
  const [featuresToBuild, setFeaturesToBuild] = useState([
    { name: "Multi-Provider AI SDK Integration & Token Metering", hours: 45, checked: true },
    { name: "Dual Billing (Stripe + Lemon Squeezy Webhook Idempotency)", hours: 38, checked: true },
    { name: "NextAuth v5 + Multi-Tenant RBAC Session Middleware", hours: 32, checked: true },
    { name: "Dark Neomorphism UI Tokens & Component Library", hours: 25, checked: true },
    { name: "PostgreSQL Prisma Schema, Indices & Seed Scripts", hours: 18, checked: true },
  ]);

  const toggleFeature = (idx: number) => {
    setFeaturesToBuild((prev) =>
      prev.map((item, i) => (i === idx ? { ...item, checked: !item.checked } : item))
    );
  };

  const totalHours = featuresToBuild
    .filter((f) => f.checked)
    .reduce((sum, f) => sum + f.hours, 0);

  const totalValue = totalHours * hourlyRate;
  const boilerplatePrice = 49;
  const netSavings = totalValue - boilerplatePrice;
  const roiMultiplier = Math.round(totalValue / boilerplatePrice);

  return (
    <section id="calculator" className="py-24 border-t border-white/5 bg-canvasSubtle/20">
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-surfaceElevated border border-white/5 shadow-neomorph-outset text-xs text-sky-400">
            <Calculator className="w-3.5 h-3.5" /> Interactive ROI Calculator
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-white tracking-tight">
            Calculate Your Time & Cost Savings
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed text-balance">
            See exactly how many engineering hours and dollar expenses LaunchForge saves your team.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Feature Checklist & Rate Selector (7-col) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-surface border border-white/10 shadow-neomorph-outset space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                  Your Hourly Engineering Rate ($/hr):
                </label>
                <span className="font-mono text-sky-400 font-bold text-base">${hourlyRate}/hr</span>
              </div>
              <input
                type="range"
                min="40"
                max="200"
                step="5"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value))}
                className="w-full h-2 bg-canvasSubtle rounded-lg appearance-none cursor-pointer accent-sky-400 shadow-neomorph-inset"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
                <span>$40/hr</span>
                <span>$100/hr (Senior Dev)</span>
                <span>$200/hr (US Principal)</span>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-300 block">
                Plumbing Infrastructure Included in LaunchForge:
              </label>

              <div className="space-y-2.5">
                {featuresToBuild.map((feature, idx) => (
                  <button
                    key={idx}
                    onClick={() => toggleFeature(idx)}
                    className={`w-full p-3.5 rounded-2xl flex items-center justify-between text-left transition-all ${
                      feature.checked
                        ? "bg-surfaceElevated border border-sky-500/30 text-white shadow-neomorph-inset-sm"
                        : "bg-surface border border-white/5 text-slate-400 shadow-neomorph-outset-sm hover:border-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-lg flex items-center justify-center text-xs transition-colors ${
                          feature.checked
                            ? "bg-sky-400 text-slate-950 font-bold"
                            : "border border-white/20 bg-canvasSubtle text-transparent"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-medium">{feature.name}</span>
                    </div>
                    <span className="font-mono text-xs text-sky-400 ml-2 whitespace-nowrap">
                      ~{feature.hours} hrs
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results Summary Card (5-col) */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-surfaceElevated border border-white/10 shadow-neomorph-outset-lg flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex items-center justify-between pb-4 border-b border-white/5">
                <span className="text-xs font-mono uppercase tracking-widest text-slate-400">
                  Estimated Value
                </span>
                <Badge variant="amber" className="font-mono text-[10px]">
                  {roiMultiplier}x ROI
                </Badge>
              </div>

              {/* Hours Saved Metric */}
              <div className="p-4 rounded-2xl bg-canvasSubtle border border-white/5 shadow-neomorph-inset">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <Clock className="w-4 h-4 text-sky-400" />
                  <span>Engineering Time Saved</span>
                </div>
                <p className="text-3xl font-bold font-heading text-white">
                  {totalHours}{" "}
                  <span className="text-base font-normal text-slate-400">hours</span>
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Equivalent to ~{Math.round((totalHours / 40) * 10) / 10} full-time developer weeks
                </p>
              </div>

              {/* Cost Savings Metric */}
              <div className="p-4 rounded-2xl bg-canvasSubtle border border-white/5 shadow-neomorph-inset">
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                  <span>Gross Engineering Value</span>
                </div>
                <p className="text-3xl font-bold font-heading text-emerald-400">
                  ${totalValue.toLocaleString()}
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  Net savings of <span className="text-emerald-400 font-semibold">${netSavings.toLocaleString()}</span> after $49 license
                </p>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-white/5">
              <Link href="#pricing">
                <Button className="w-full font-bold neomorph-btn-primary gap-2 text-slate-950">
                  <Sparkles className="w-4 h-4" /> Save {totalHours} Hours Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
