import React from "react";
import { Card } from "@/components/ui/card";
import { Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function VerifyRequestPage() {
  return (
    <div className="flex min-h-screen items-center justify-center p-4 bg-canvas">
      <Card className="w-full max-w-md neomorph-card p-8 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-surfaceElevated shadow-neomorph-outset flex items-center justify-center text-sky-400 mx-auto border border-white/5">
          <Mail className="w-8 h-8" />
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl font-bold font-heading text-white">Check Your Email</h1>
          <p className="text-xs text-slate-400 leading-relaxed">
            A secure magic sign-in link has been sent to your email address. Click the link to log in immediately.
          </p>
        </div>

        <div className="pt-4 border-t border-white/5">
          <Link href="/login">
            <Button variant="secondary" size="sm" className="w-full">
              Back to Sign In
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
