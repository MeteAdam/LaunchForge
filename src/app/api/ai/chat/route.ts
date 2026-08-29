import { streamText } from "ai";
import { getCurrentWorkspace, getCurrentSession } from "@/lib/auth/session";
import { getAIModel, getAIProviderConfig } from "@/lib/ai";
import { checkTeamCredits, deductCreditsAtomic } from "@/lib/ai/credit-manager";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const session = await getCurrentSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const workspace = await getCurrentWorkspace();
    if (!workspace) {
      return NextResponse.json({ error: "Workspace context not found" }, { status: 404 });
    }

    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json({ error: "Invalid messages payload" }, { status: 400 });
    }

    const teamId = workspace.team.id;

    // 1. Atomic Pre-authorization Balance Check
    const { sufficient, balance } = await checkTeamCredits(teamId, 50);
    if (!sufficient) {
      return NextResponse.json(
        {
          error: "Insufficient AI credits remaining in this workspace.",
          code: "INSUFFICIENT_CREDITS",
          balance,
        },
        { status: 402 }
      );
    }

    // 2. Resolve Active Model (Gemini / OpenAI / Anthropic dynamically)
    const providerConfig = getAIProviderConfig();
    const model = getAIModel();

    // 3. Stream LLM Generation
    const result = await streamText({
      model,
      system:
        "You are LaunchForge AI Copilot, a high-performance software engineering and SaaS product assistant. Provide clean, well-formatted markdown responses.",
      messages,
      async onFinish({ usage }: { usage: any }) {
        const totalTokens = usage?.totalTokens || 100;

        // 4. Atomic Credit Deduction inside Prisma Transaction
        await deductCreditsAtomic({
          teamId,
          tokensUsed: totalTokens,
          model: `${providerConfig.provider}:${providerConfig.defaultModel}`,
          metadata: {
            promptTokens: usage.promptTokens,
            completionTokens: usage.completionTokens,
            userId: session.user.id,
          },
        });
      },
    });

    return result.toDataStreamResponse();
  } catch (error: any) {
    console.error("❌ AI Chat Route Handler Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to generate AI response" },
      { status: 500 }
    );
  }
}
