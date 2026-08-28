import React from "react";
import { getCurrentWorkspace, getCurrentUser } from "@/lib/auth/session";
import { AIChatInterface } from "@/components/dashboard/ai-chat-interface";
import { getAIProviderConfig } from "@/lib/ai";

export default async function DashboardAIChatPage() {
  const user = await getCurrentUser();
  const workspace = await getCurrentWorkspace();
  const providerConfig = getAIProviderConfig();

  const creditBalance = workspace?.team.creditBalance?.amount ?? 50000;

  return (
    <div className="w-full">
      <AIChatInterface
        initialBalance={creditBalance}
        activeProviderName={providerConfig.displayName}
        teamName={workspace?.team.name || "LaunchForge Workspace"}
      />
    </div>
  );
}
