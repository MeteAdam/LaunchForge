"use client";

import React, { useState, useRef, useEffect } from "react";
import { useChat } from "ai/react";
import { Sparkles, Send, Bot, User, AlertCircle, RefreshCw, Zap } from "lucide-react";

interface AIChatInterfaceProps {
  initialBalance?: number;
  activeProviderName?: string;
  teamName?: string;
}

export function AIChatInterface({
  initialBalance = 50000,
  activeProviderName = "Google Gemini 1.5 Flash",
  teamName = "LaunchForge Workspace",
}: AIChatInterfaceProps) {
  const [balance, setBalance] = useState(initialBalance);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    input,
    handleInputChange,
    handleSubmit,
    isLoading,
    error,
    reload,
  } = useChat({
    api: "/api/ai/chat",
    onError(err) {
      if (err.message.includes("402") || err.message.includes("credits")) {
        setErrorMessage("Credit limit reached. Please upgrade your subscription.");
      } else {
        setErrorMessage(err.message || "An error occurred while streaming response.");
      }
    },
    onFinish() {
      // Refresh estimated balance deduction
      setBalance((prev) => Math.max(0, prev - 350));
    },
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex flex-col h-[calc(100vh-140px)] w-full max-w-5xl mx-auto rounded-2xl bg-surface border border-white/5 shadow-neomorph-outset p-4 sm:p-6">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-4 border-b border-white/5 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-surfaceElevated shadow-neomorph-outset flex items-center justify-center text-primary">
            <Sparkles className="w-5 h-5 text-sky-400" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-foreground flex items-center gap-2">
              LaunchForge AI Copilot
              <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-surfaceElevated border border-white/5 text-slate-300">
                {activeProviderName}
              </span>
            </h2>
            <p className="text-xs text-muted-foreground">{teamName}</p>
          </div>
        </div>

        {/* Token Balance Badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surfaceElevated border border-white/5 shadow-neomorph-inset">
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-xs font-mono text-slate-300">
            {balance.toLocaleString()} credits
          </span>
        </div>
      </div>

      {/* Message List */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center p-8 space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-surfaceElevated shadow-neomorph-outset flex items-center justify-center text-sky-400 mb-2">
              <Bot className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">
              How can LaunchForge AI help your SaaS today?
            </h3>
            <p className="text-xs text-muted-foreground max-w-md">
              Ask anything about architecture, code refactoring, database schemas, or marketing copy. Responses are token-metered in real time.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg mt-4">
              {[
                "Write a Prisma migration for team invitation tokens",
                "Explain Stripe idempotency key best practices",
                "Create a Next.js Server Action for user profile updates",
                "Draft a high-converting Product Hunt launch post",
              ].map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    handleInputChange({
                      target: { value: suggestion },
                    } as any);
                  }}
                  className="text-left text-xs p-3 rounded-xl bg-surfaceElevated/60 hover:bg-surfaceElevated border border-white/5 hover:border-white/10 text-slate-300 transition-all active:shadow-neomorph-pressed"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 ${
                msg.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {msg.role !== "user" && (
                <div className="w-8 h-8 rounded-lg bg-surfaceElevated shadow-neomorph-outset flex-shrink-0 flex items-center justify-center text-sky-400">
                  <Bot className="w-4 h-4" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-slate-800 text-slate-100 shadow-neomorph-outset-sm border border-slate-700"
                    : "bg-surfaceElevated text-slate-200 shadow-neomorph-inset border border-white/5"
                }`}
              >
                <div className="whitespace-pre-wrap font-sans">{msg.content}</div>
              </div>
              {msg.role === "user" && (
                <div className="w-8 h-8 rounded-lg bg-slate-800 shadow-neomorph-outset flex-shrink-0 flex items-center justify-center text-slate-300">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))
        )}

        {isLoading && (
          <div className="flex gap-3 justify-start items-center text-xs text-slate-400">
            <div className="w-8 h-8 rounded-lg bg-surfaceElevated shadow-neomorph-outset flex-shrink-0 flex items-center justify-center text-sky-400 animate-pulse">
              <Sparkles className="w-4 h-4" />
            </div>
            <span className="flex items-center gap-1">
              Generating response... <span className="animate-ping inline-block w-1.5 h-1.5 rounded-full bg-sky-400" />
            </span>
          </div>
        )}

        {errorMessage && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-red-950/40 border border-red-800/40 text-red-300 text-xs">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Box */}
      <form onSubmit={handleSubmit} className="mt-4 pt-3 border-t border-white/5">
        <div className="relative flex items-center">
          <input
            value={input}
            onChange={handleInputChange}
            placeholder="Type your prompt... (Token metered)"
            disabled={isLoading}
            className="w-full px-4 py-3.5 pr-14 text-sm rounded-xl bg-surfaceElevated border border-white/5 text-slate-100 placeholder-slate-500 shadow-neomorph-inset focus:outline-none focus:ring-1 focus:ring-sky-500/50 transition-all"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="absolute right-2 p-2 rounded-lg bg-sky-500 hover:bg-sky-400 disabled:opacity-40 disabled:hover:bg-sky-500 text-slate-950 font-medium transition-all shadow-neomorph-outset active:shadow-neomorph-pressed flex items-center justify-center"
          >
            {isLoading ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
