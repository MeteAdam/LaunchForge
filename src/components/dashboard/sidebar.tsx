"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bot,
  CreditCard,
  Settings,
  Users,
  Sparkles,
  ExternalLink,
} from "lucide-react";

export function DashboardSidebar() {
  const pathname = usePathname();

  const navigation = [
    {
      name: "Overview",
      href: "/dashboard",
      icon: LayoutDashboard,
    },
    {
      name: "AI Copilot",
      href: "/dashboard/ai-chat",
      icon: Bot,
      badge: "Token-Metered",
    },
    {
      name: "Billing & Plans",
      href: "/dashboard/billing",
      icon: CreditCard,
    },
    {
      name: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
    },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 border-r border-white/5 bg-canvasSubtle/70 p-4 space-y-6 flex-shrink-0">
      {/* Brand */}
      <Link href="/dashboard" className="flex items-center gap-2.5 px-2">
        <div className="w-8 h-8 rounded-xl bg-surfaceElevated border border-white/10 shadow-neomorph-outset flex items-center justify-center text-sky-400">
          <Sparkles className="w-4 h-4" />
        </div>
        <span className="font-heading font-bold text-base text-white tracking-tight">
          Launch<span className="text-sky-400">Forge</span>
        </span>
      </Link>

      {/* Navigation */}
      <nav className="space-y-1.5 flex-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? "bg-surface text-sky-400 border border-white/10 shadow-neomorph-outset-sm font-semibold"
                  : "text-slate-400 hover:text-slate-200 hover:bg-surfaceElevated/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon className={`w-4 h-4 ${isActive ? "text-sky-400" : "text-slate-400"}`} />
                <span>{item.name}</span>
              </div>
              {item.badge && (
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Quick Docs Link */}
      <div className="p-4 rounded-2xl bg-surface border border-white/5 shadow-neomorph-outset-sm space-y-2">
        <p className="text-xs font-semibold text-white flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-sky-400" /> Commercial Docs
        </p>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Need to configure Stripe webhooks or swap AI models?
        </p>
        <Link
          href="/"
          target="_blank"
          className="inline-flex items-center gap-1 text-[11px] font-medium text-sky-400 hover:underline pt-1"
        >
          View Documentation <ExternalLink className="w-3 h-3" />
        </Link>
      </div>
    </aside>
  );
}
