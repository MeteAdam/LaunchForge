"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Terminal, ArrowRight, Github, ShieldCheck } from "lucide-react";

export function MarketingNavbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-canvas/80 backdrop-blur-xl">
      <div className="container max-w-7xl mx-auto flex h-16 items-center justify-between px-4 sm:px-8">
        {/* Brand Logo with Tactile Badge */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-2xl bg-surfaceElevated border border-white/10 shadow-neomorph-outset flex items-center justify-center text-sky-400 group-hover:scale-105 transition-transform">
            <Terminal className="w-5 h-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading font-bold text-lg text-foreground tracking-tight leading-none">
              Launch<span className="text-sky-400">Forge</span>
            </span>
            <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mt-1">
              SaaS Starter Kit
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-surface/60 p-1.5 rounded-full border border-white/5 shadow-neomorph-inset-sm">
          <Link
            href="#sandbox"
            className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-surfaceElevated/80 transition-all"
          >
            Live Sandbox
          </Link>
          <Link
            href="#architecture"
            className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-surfaceElevated/80 transition-all"
          >
            Architecture
          </Link>
          <Link
            href="#features"
            className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-surfaceElevated/80 transition-all"
          >
            Stack & Features
          </Link>
          <Link
            href="#calculator"
            className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-surfaceElevated/80 transition-all"
          >
            ROI Calculator
          </Link>
          <Link
            href="#pricing"
            className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-surfaceElevated/80 transition-all"
          >
            Pricing
          </Link>
          <Link
            href="#faq"
            className="px-4 py-1.5 rounded-full text-xs font-medium text-slate-300 hover:text-white hover:bg-surfaceElevated/80 transition-all"
          >
            FAQ
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com/MeteAdam/LaunchForge"
            target="_blank"
            rel="noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm text-xs font-medium text-slate-300 hover:text-white hover:border-white/15 transition-all"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
          </a>

          <Link href="/login">
            <Button variant="ghost" size="sm" className="text-xs text-slate-300 hover:text-white">
              Sign In
            </Button>
          </Link>

          <Link href="#pricing">
            <Button size="sm" className="text-xs font-semibold gap-1.5 shadow-neomorph-outset-sm">
              Get Code <ArrowRight className="w-3.5 h-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
