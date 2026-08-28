# Multi-Provider AI Architecture Guide — LaunchForge

LaunchForge provides an enterprise-grade AI streaming layer powered by the **Vercel AI SDK**.

---

## 1. Zero Code Provider Switching

The AI factory in `src/lib/ai/index.ts` automatically selects the provider and model based on the `AI_PROVIDER` environment variable:

```typescript
// Controlled in .env
AI_PROVIDER="google"      // Loads @ai-sdk/google with gemini-1.5-flash
AI_PROVIDER="openai"      // Loads @ai-sdk/openai with gpt-4o-mini
AI_PROVIDER="anthropic"   // Loads @ai-sdk/anthropic with claude-3-5-sonnet
```

### Dynamic Model Resolution
```typescript
import { getAIModel, getAIProviderConfig } from "@/lib/ai";
import { streamText } from "ai";

const model = getAIModel(); // Dynamically instantiated

const result = streamText({
  model,
  messages,
  onFinish: async ({ usage }) => {
    // Deducts credits atomically
  },
});
```

---

## 2. Race-Condition-Free Token Metering

1. **Pre-Authorization Check (`/api/ai/chat`):**
   Before initiating connection with Google/OpenAI/Anthropic servers, `checkTeamCredits(teamId, 50)` verifies the workspace has available balance. If balance is exhausted, it returns an immediate `402 Payment Required` status.

2. **Atomic Deduction (`onFinish`):**
   Once the stream concludes, the exact token count (`usage.totalTokens`) is deducted within a Prisma database transaction:
   ```typescript
   await prisma.$transaction(async (tx) => {
     await tx.creditBalance.update({
       where: { teamId },
       data: { amount: { decrement: tokensUsed } },
     });
     await tx.creditTransaction.create({
       data: { teamId, amount: -tokensUsed, type: "AI_CHAT", model, metadata },
     });
   });
   ```
