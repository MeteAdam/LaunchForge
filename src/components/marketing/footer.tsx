import Link from "next/link";
import { Terminal, Github, ShieldCheck, Heart } from "lucide-react";

export function MarketingFooter() {
  return (
    <footer className="border-t border-white/5 bg-canvasSubtle/60 py-12">
      <div className="container max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Brand & Status */}
          <div className="space-y-4 md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-surfaceElevated border border-white/10 shadow-neomorph-outset flex items-center justify-center text-sky-400">
                <Terminal className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold text-lg text-foreground tracking-tight">
                Launch<span className="text-sky-400">Forge</span>
              </span>
            </Link>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Enterprise Next.js 14 B2B SaaS Boilerplate with Multi-Provider AI streaming, NextAuth v5, Multi-Tenancy, and Dual Stripe/Lemon Squeezy billing.
            </p>

            {/* Operational Status Pill */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-white/5 shadow-neomorph-inset-sm text-[11px] text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>All Systems Operational • GitHub Pages Showcase</span>
            </div>
          </div>

          {/* Col 2: Resources & Code */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
              Resources & Stack
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a
                  href="https://github.com/MeteAdam/LaunchForge"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Github className="w-3.5 h-3.5" /> GitHub Repository
                </a>
              </li>
              <li>
                <Link href="#architecture" className="hover:text-white transition-colors">
                  Architecture Overview
                </Link>
              </li>
              <li>
                <Link href="#sandbox" className="hover:text-white transition-colors">
                  Interactive AI Sandbox
                </Link>
              </li>
              <li>
                <Link href="#calculator" className="hover:text-white transition-colors">
                  Time Savings Calculator
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Legal & Docs */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
              Legal & License
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <Link href="#pricing" className="hover:text-white transition-colors">
                  Commercial License
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li>
                <span className="text-slate-500 text-[11px]">MIT/Commercial Hybrid</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} LaunchForge SaaS Kit. Crafted for independent developers.</p>
          <div className="flex items-center gap-4 text-slate-400">
            <span>Next.js 14 App Router</span>
            <span>•</span>
            <span>TypeScript Strict</span>
            <span>•</span>
            <span>Dark Neomorphism</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
