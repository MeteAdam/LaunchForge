export function MarketingFAQ() {
  const faqs = [
    {
      q: "How does the AI Provider switching work?",
      a: "LaunchForge encapsulates AI streaming behind a dynamic factory. Set AI_PROVIDER=google, AI_PROVIDER=openai, or AI_PROVIDER=anthropic in your .env and the entire app adapts automatically without changing a single line of React or server code.",
    },
    {
      q: "Why dual billing with Stripe and Lemon Squeezy?",
      a: "Stripe provides the ultimate developer experience and lowest processing fees. Lemon Squeezy acts as a Merchant of Record, automatically handling international VAT, sales taxes, and invoicing compliance across 100+ countries.",
    },
    {
      q: "Can I self-host without monthly SaaS fees?",
      a: "Yes! By choosing NextAuth v5 (Auth.js) and PostgreSQL (via Supabase, Neon, or Docker), you own 100% of your user data and pay zero monthly vendor subscription costs for authentication or database limits.",
    },
    {
      q: "How does the token metering prevent race conditions?",
      a: "Before invoking the LLM, LaunchForge performs an atomic pre-check on the workspace credit balance. Upon stream completion, it uses a Prisma $transaction to deduct exact token consumption and records an immutable audit trail in CreditTransaction.",
    },
    {
      q: "What license do I receive upon purchase?",
      a: "You receive a lifetime commercial license to build unlimited personal and client projects. You may not resell LaunchForge as a competing boilerplate.",
    },
  ];

  return (
    <section id="faq" className="py-24 border-t border-white/5 bg-canvasSubtle/30">
      <div className="container max-w-4xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl sm:text-4xl font-bold font-heading text-white">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-400">
            Everything you need to know about the architecture, licensing, and deployment.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-surface border border-white/5 shadow-neomorph-outset-sm space-y-2"
            >
              <h3 className="text-base font-semibold text-white font-heading">
                {faq.q}
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
