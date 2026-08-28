import prisma from "@/lib/db";
import { CreditTransactionType } from "@prisma/client";

export class InsufficientCreditsError extends Error {
  constructor(message = "Insufficient AI credits remaining.") {
    super(message);
    this.name = "InsufficientCreditsError";
  }
}

/**
 * Checks if the team workspace has sufficient credits before calling the AI model.
 */
export async function checkTeamCredits(
  teamId: string,
  minRequired = 50
): Promise<{ sufficient: boolean; balance: number }> {
  let creditRecord = await prisma.creditBalance.findUnique({
    where: { teamId },
  });

  if (!creditRecord) {
    // Provision default free credits if not initialized
    creditRecord = await prisma.creditBalance.create({
      data: {
        teamId,
        amount: 50000,
      },
    });
  }

  return {
    sufficient: creditRecord.amount >= minRequired,
    balance: creditRecord.amount,
  };
}

/**
 * Atomically deducts credits from a team balance and logs a transaction record.
 * Executes within a database transaction to prevent race conditions.
 */
export async function deductCreditsAtomic({
  teamId,
  tokensUsed,
  model,
  metadata = {},
}: {
  teamId: string;
  tokensUsed: number;
  model: string;
  metadata?: Record<string, any>;
}) {
  if (tokensUsed <= 0) return;

  return await prisma.$transaction(async (tx) => {
    // 1. Decrement balance
    const updatedBalance = await tx.creditBalance.update({
      where: { teamId },
      data: {
        amount: {
          decrement: tokensUsed,
        },
      },
    });

    // 2. Log credit transaction audit
    await tx.creditTransaction.create({
      data: {
        teamId,
        amount: -tokensUsed,
        type: CreditTransactionType.AI_CHAT,
        model,
        metadata: {
          ...metadata,
          tokensUsed,
          remainingBalance: updatedBalance.amount,
        },
      },
    });

    return updatedBalance;
  });
}

/**
 * Grants credits to a team (e.g. from subscription renewal or top-up)
 */
export async function grantCredits({
  teamId,
  amount,
  type = CreditTransactionType.TOPUP,
  model = "system",
  metadata = {},
}: {
  teamId: string;
  amount: number;
  type?: CreditTransactionType;
  model?: string;
  metadata?: Record<string, any>;
}) {
  return await prisma.$transaction(async (tx) => {
    const updatedBalance = await tx.creditBalance.upsert({
      where: { teamId },
      update: {
        amount: {
          increment: amount,
        },
      },
      create: {
        teamId,
        amount,
      },
    });

    await tx.creditTransaction.create({
      data: {
        teamId,
        amount,
        type,
        model,
        metadata,
      },
    });

    return updatedBalance;
  });
}

export async function getTeamCreditBalance(teamId: string): Promise<number> {
  const credit = await prisma.creditBalance.findUnique({
    where: { teamId },
  });
  return credit?.amount ?? 0;
}
