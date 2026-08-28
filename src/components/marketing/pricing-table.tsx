"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Check, Sparkles, Zap } from "lucide-react";
import { PRICING_PLANS } from "@/lib/payments/types";
import Link from "next/link";

export function MarketingPricingTable() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="py-24 border-t border-white/5">
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surfaceElevated border border-white/5 shadow-neomorph-outset text-xs text-sky-400">
            <Sparkles className="w-3.5 h-3.5" /> Simple, Transparent Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
            Choose the Perfect Stack for Your Ambition
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Start free or unlock the full production suite with lifetime updates and zero recurring vendor lock-in.
          </p>

          {/* Billing Interval Toggle */}
          <div className="flex items-center justify-center gap-4 pt-4">
            <span className={`text-xs font-medium ${!isYearly ? "text-white" : "text-slate-400"}`}>
              Monthly Billing
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className="w-14 h-8 rounded-full bg-surfaceElevated border border-white/10 shadow-neomorph-inset p-1 relative transition-colors focus:outline-none"
            >
              <div
                className={`w-6 h-6 rounded-full bg-sky-400 shadow-neomorph-outset-sm transition-transform duration-200 ${
                  isYearly ? "translate-x-6 bg-sky-300" : "translate-x-0"
                }`}
              />
            </button>
            <span className={`text-xs font-medium flex items-center gap-1.5 ${isYearly ? "text-white" : "text-slate-400"}`}>
              Annual Billing
              <Badge variant="amber" className="text-[10px] px-2 py-0">Save 20%</Badge>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {Object.values(PRICING_PLANS).map((plan) => {
            const price = isYearly ? plan.priceYearly : plan.priceMonthly;
            const period = isYearly ? "/year" : "/month";

            return (
              <Card
                key={plan.id}
                className={`relative flex flex-col justify-between p-6 sm:p-8 ${
                  plan.highlighted
                    ? "border-sky-500/40 bg-surfaceElevated/90 shadow-neomorph-outset-lg ring-1 ring-sky-500/20"
                    : "neomorph-card"
                }`}
              >
                {plan.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="default" className="px-3 py-1 font-semibold uppercase tracking-wider text-[10px]">
                      Most Popular — Early Bird $39
                    </Badge>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold font-heading text-white">{plan.name}</h3>
                    {plan.id === "pro" && <Zap className="w-5 h-5 text-sky-400" />}
                  </div>

                  <p className="text-xs text-slate-400 min-h-[36px] mb-6">
                    {plan.description}
                  </p>

                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl sm:text-5xl font-bold font-heading text-white">
                      ${price}
                    </span>
                    <span className="text-xs text-slate-400">{period}</span>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-white/5">
                    <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                      Included Capabilities:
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
                      variant={plan.highlighted ? "default" : "secondary"}
                      className="w-full"
                    >
                      {plan.priceMonthly === 0 ? "Start for Free" : "Get Started Now"}
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
