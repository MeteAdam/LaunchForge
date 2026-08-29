import { auth } from "@/lib/auth";
import prisma from "@/lib/db";
import { TeamRole } from "@prisma/client";
import { redirect } from "next/navigation";

const isStaticExport =
  process.env.STATIC_EXPORT === "true" ||
  process.env.NEXT_PUBLIC_STATIC_EXPORT === "true";

const DEMO_WORKSPACE = {
  team: {
    id: "demo-team-id",
    name: "LaunchForge Demo Workspace",
    slug: "launchforge-demo",
    avatar: "⚡",
    createdAt: new Date(),
    updatedAt: new Date(),
    subscription: {
      id: "demo-sub-id",
      teamId: "demo-team-id",
      stripeCustomerId: "cus_demo123",
      stripeSubscriptionId: "sub_demo123",
      status: "active",
      planId: "pro",
      currentPeriodEnd: new Date(Date.now() + 30 * 86400000),
      cancelAtPeriodEnd: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    creditBalance: {
      id: "demo-credit-id",
      teamId: "demo-team-id",
      amount: 984250,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  },
  role: TeamRole.OWNER,
};

const DEMO_USER = {
  id: "demo-user-id",
  name: "Demo Developer",
  email: "demo@launchforge.dev",
  image: null,
  role: "ADMIN" as any,
  activeTeamId: "demo-team-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  memberships: [
    {
      id: "demo-mem-id",
      userId: "demo-user-id",
      teamId: "demo-team-id",
      role: TeamRole.OWNER,
      createdAt: new Date(),
      team: DEMO_WORKSPACE.team as any,
    },
  ],
};

export async function getCurrentSession() {
  if (isStaticExport) {
    return {
      user: {
        id: "demo-user-id",
        name: "Demo Developer",
        email: "demo@launchforge.dev",
        role: "ADMIN",
        activeTeamId: "demo-team-id",
        activeTeamRole: TeamRole.OWNER,
      },
      expires: new Date(Date.now() + 86400000).toISOString(),
    };
  }
  try {
    return await auth();
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  if (isStaticExport) {
    return DEMO_USER as any;
  }

  const session = await getCurrentSession();
  if (!session?.user?.id) return null;

  return await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      memberships: {
        include: {
          team: {
            include: {
              subscription: true,
              creditBalance: true,
            },
          },
        },
      },
    },
  });
}

export async function getRequiredSession() {
  if (isStaticExport) {
    return {
      user: {
        id: "demo-user-id",
        name: "Demo Developer",
        email: "demo@launchforge.dev",
      },
    };
  }
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session;
}

export async function getCurrentWorkspace() {
  if (isStaticExport) {
    return DEMO_WORKSPACE as any;
  }

  const user = await getCurrentUser();
  if (!user) return null;

  // 1. Try active team ID from user record
  if (user.activeTeamId) {
    const membership = user.memberships.find(
      (m: any) => m.teamId === user.activeTeamId
    );
    if (membership) {
      return {
        team: membership.team,
        role: membership.role,
      };
    }
  }

  // 2. Fallback to first membership
  if (user.memberships.length > 0) {
    const firstMembership = user.memberships[0];
    return {
      team: firstMembership.team,
      role: firstMembership.role,
    };
  }

  // 3. Provision default workspace if none exists
  const newTeam = await prisma.$transaction(async (tx) => {
    const team = await tx.team.create({
      data: {
        name: `${user.name || "My"}'s Workspace`,
        slug: `team-${user.id.slice(-6)}-${Date.now().toString(36)}`,
        avatar: "🚀",
      },
    });

    await tx.membership.create({
      data: {
        userId: user.id,
        teamId: team.id,
        role: TeamRole.OWNER,
      },
    });

    await tx.creditBalance.create({
      data: {
        teamId: team.id,
        amount: 50000,
      },
    });

    await tx.user.update({
      where: { id: user.id },
      data: { activeTeamId: team.id },
    });

    return await tx.team.findUnique({
      where: { id: team.id },
      include: {
        subscription: true,
        creditBalance: true,
      },
    });
  });

  return {
    team: newTeam!,
    role: TeamRole.OWNER,
  };
}

export async function requireTeamRole(
  allowedRoles: TeamRole[] = [TeamRole.OWNER, TeamRole.ADMIN]
) {
  const workspace = await getCurrentWorkspace();
  if (!workspace || !allowedRoles.includes(workspace.role)) {
    throw new Error("Unauthorized: Insufficient workspace permissions");
  }
  return workspace;
}
