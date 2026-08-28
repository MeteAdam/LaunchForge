"use client";

import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Sparkles, Github, Mail, ArrowRight, Zap } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleDemoLogin = async () => {
    setIsLoading(true);
    await signIn("credentials", {
      email: "demo@launchforge.dev",
      callbackUrl: "/dashboard",
    });
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setIsLoading(true);
    await signIn("credentials", {
      email,
      callbackUrl: "/dashboard",
    });
  };

  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-canvas">
      <Card className="w-full max-w-md neomorph-card p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex items-center gap-2 group mb-2">
            <div className="w-10 h-10 rounded-xl bg-surfaceElevated border border-white/10 shadow-neomorph-outset flex items-center justify-center text-sky-400 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="font-heading font-bold text-xl text-white tracking-tight">
              Launch<span className="text-sky-400">Forge</span>
            </span>
          </Link>
          <h1 className="text-2xl font-bold font-heading text-white">Welcome Back</h1>
          <p className="text-xs text-slate-400">
            Sign in to access your multi-tenant workspace & AI copilot.
          </p>
        </div>

        {/* Quick Demo Access Button */}
        <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-500/20 shadow-neomorph-inset space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-sky-300 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-sky-400" /> Instant Demo Access
            </span>
            <span className="text-[10px] font-mono text-sky-400/80">No password required</span>
          </div>
          <Button
            onClick={handleDemoLogin}
            disabled={isLoading}
            size="sm"
            className="w-full text-xs font-semibold"
          >
            {isLoading ? "Signing In..." : "Continue as Demo User"}
          </Button>
        </div>

        {/* OAuth Buttons */}
        <div className="space-y-2">
          <Button
            variant="secondary"
            onClick={() => signIn("github", { callbackUrl: "/dashboard" })}
            className="w-full gap-2 text-xs"
          >
            <Github className="w-4 h-4" /> Continue with GitHub
          </Button>
          <Button
            variant="secondary"
            onClick={() => signIn("google", { callbackUrl: "/dashboard" })}
            className="w-full gap-2 text-xs"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            Continue with Google
          </Button>
        </div>

        <div className="relative flex items-center justify-center">
          <div className="border-t border-white/5 w-full" />
          <span className="bg-surface px-3 text-[11px] uppercase tracking-wider text-slate-500 absolute">
            Or with email
          </span>
        </div>

        {/* Email Magic Link / Credentials Form */}
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300">Email Address</label>
            <Input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              required
            />
          </div>

          <Button type="submit" disabled={isLoading} className="w-full gap-2">
            <Mail className="w-4 h-4" /> Sign In with Magic Link
          </Button>
        </form>

        <p className="text-center text-[11px] text-slate-500">
          By continuing, you agree to our Terms of Service & Privacy Policy.
        </p>
      </Card>
    </div>
  );
}
