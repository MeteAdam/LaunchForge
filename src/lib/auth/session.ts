import { auth } from "@/lib/auth";
import prisma from "@/lib/db";
import { TeamRole } from "@prisma/client";
import { redirect } from "next/navigation";

export async function getCurrentSession() {
  return await auth();
}

export async function getCurrentUser() {
  const session = await auth();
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
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }
  return session;
}

export async function getCurrentWorkspace() {
  const user = await getCurrentUser();
  if (!user) return null;

  // 1. Try active team ID from user record
  if (user.activeTeamId) {
    const membership = user.memberships.find(
      (m) => m.teamId === user.activeTeamId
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

export async function requireTeamRole(allowedRoles: TeamRole[] = [TeamRole.OWNER, TeamRole.ADMIN]) {
  const workspace = await getCurrentWorkspace();
  if (!workspace || !allowedRoles.includes(workspace.role)) {
    throw new Error("Unauthorized: Insufficient workspace permissions");
  }
  return workspace;
}
