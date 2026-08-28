import {
  Cpu,
  CreditCard,
  Lock,
  Users,
  Palette,
  ShieldCheck,
  Zap,
  Code2,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";

export function MarketingFeatures() {
  const features = [
    {
      icon: Cpu,
      title: "Multi-Provider AI Streaming",
      description:
        "Switch seamlessly between Google Gemini 1.5, OpenAI GPT-4o, and Anthropic Claude 3.5 by altering AI_PROVIDER in your .env. No code modifications required.",
    },
    {
      icon: CreditCard,
      title: "Dual Billing: Stripe & Lemon Squeezy",
      description:
        "Stripe for direct global payments plus Lemon Squeezy for automatic VAT and Merchant-of-Record compliance. Features webhook replay defense and raw body signature verification.",
    },
    {
      icon: Lock,
      title: "Self-Hostable NextAuth v5",
      description:
        "100% open-source authentication with GitHub, Google, Magic Link, and Credentials support. Zero recurring monthly per-user SaaS fees for you or your buyers.",
    },
    {
      icon: Users,
      title: "Multi-Tenant Workspaces & RBAC",
      description:
        "Organization models, member invites, and role-based permissions (Owner, Admin, Member) with automatic workspace context resolution in edge middleware.",
    },
    {
      icon: Zap,
      title: "Atomic Token-Metered Credit Engine",
      description:
        "Prevents balance race conditions. Pre-checks available credits before LLM generation and deducts actual usage atomically inside a database transaction.",
    },
    {
      icon: Palette,
      title: "Dark Neomorphism UI System",
      description:
        "Tactile matte surfaces, dual specular shadows, debossed inputs, and refined typography. Zero generic neon cliches or cheap rainbow AI gradients.",
    },
  ];

  return (
    <section id="features" className="py-24 border-t border-white/5 bg-canvasSubtle/40">
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
            Built for Engineers Who Value Clean Code & Speed
          </h2>
          <p className="text-sm sm:text-base text-slate-400">
            Skip 150+ hours of tedious plumbing. LaunchForge gives you enterprise-grade infrastructure with full source code control.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <Card key={idx} className="neomorph-card neomorph-card-hover p-6">
              <div className="w-12 h-12 rounded-xl bg-surfaceElevated shadow-neomorph-outset flex items-center justify-center text-sky-400 mb-5 border border-white/5">
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-semibold text-white font-heading mb-2">
                {feature.title}
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
