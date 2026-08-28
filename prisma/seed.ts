import { PrismaClient, GlobalRole, TeamRole, SubscriptionStatus, BillingProvider, CreditTransactionType } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting LaunchForge database seeding...");

  // 1. Create or upsert demo user
  const demoUser = await prisma.user.upsert({
    where: { email: "demo@launchforge.dev" },
    update: {},
    create: {
      name: "Alex Dev",
      email: "demo@launchforge.dev",
      role: GlobalRole.SUPERADMIN,
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&crop=faces",
    },
  });

  console.log(`✅ Demo user created: ${demoUser.email} (${demoUser.id})`);

  // 2. Create demo team workspace
  const demoTeam = await prisma.team.upsert({
    where: { slug: "launchforge-team" },
    update: {},
    create: {
      name: "LaunchForge HQ",
      slug: "launchforge-team",
      avatar: "🚀",
    },
  });

  console.log(`✅ Demo team created: ${demoTeam.name} (${demoTeam.id})`);

  // 3. Link user as OWNER of team
  await prisma.membership.upsert({
    where: {
      userId_teamId: {
        userId: demoUser.id,
        teamId: demoTeam.id,
      },
    },
    update: {},
    create: {
      userId: demoUser.id,
      teamId: demoTeam.id,
      role: TeamRole.OWNER,
    },
  });

  // Set user's active team
  await prisma.user.update({
    where: { id: demoUser.id },
    data: { activeTeamId: demoTeam.id },
  });

  // 4. Initialize Credit Balance
  await prisma.creditBalance.upsert({
    where: { teamId: demoTeam.id },
    update: {},
    create: {
      teamId: demoTeam.id,
      amount: 100000, // 100k starting tokens
    },
  });

  // 5. Record initial credit log
  await prisma.creditTransaction.create({
    data: {
      teamId: demoTeam.id,
      amount: 100000,
      type: CreditTransactionType.BONUS,
      model: "system",
      metadata: { reason: "Welcome onboarding credit grant" },
    },
  });

  // 6. Create Demo Pro Subscription
  const now = new Date();
  const nextMonth = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000);

  await prisma.subscription.upsert({
    where: { teamId: demoTeam.id },
    update: {},
    create: {
      teamId: demoTeam.id,
      provider: BillingProvider.STRIPE,
      customerId: "cus_demo_12345",
      subscriptionId: "sub_demo_12345",
      priceId: "price_pro_monthly",
      planTier: "PRO",
      status: SubscriptionStatus.ACTIVE,
      currentPeriodStart: now,
      currentPeriodEnd: nextMonth,
      cancelAtPeriodEnd: false,
    },
  });

  console.log("🎉 Database seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error("❌ Error during database seeding:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
