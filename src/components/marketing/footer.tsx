import Link from "next/link";
import { Sparkles, Github, Twitter } from "lucide-react";

export function MarketingFooter() {
  return (
    <footer className="border-t border-white/5 bg-canvas py-12">
      <div className="container max-w-7xl mx-auto px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-surfaceElevated border border-white/10 shadow-neomorph-outset flex items-center justify-center text-sky-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <span className="font-heading font-bold text-foreground tracking-tight">
            Launch<span className="text-sky-400">Forge</span>
          </span>
          <span className="text-xs text-muted-foreground ml-2">
            © {new Date().getFullYear()} LaunchForge Inc. Built for makers.
          </span>
        </div>

        <div className="flex items-center gap-6 text-xs text-slate-400">
          <Link href="#features" className="hover:text-white transition-colors">
            Features
          </Link>
          <Link href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </Link>
          <Link href="https://github.com/MeteAdam/LaunchForge" target="_blank" className="hover:text-white transition-colors flex items-center gap-1">
            <Github className="w-3.5 h-3.5" /> GitHub
          </Link>
        </div>
      </div>
    </footer>
  );
}
