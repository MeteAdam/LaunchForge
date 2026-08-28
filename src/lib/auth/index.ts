import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import GitHub from "next-auth/providers/github";
import Google from "next-auth/providers/google";
import Credentials from "next-auth/providers/credentials";
import prisma from "@/lib/db";
import { authConfig } from "./auth.config";
import { env } from "../../../env.mjs";

export const {
  handlers: { GET, POST },
  auth,
  signIn,
  signOut,
} = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  providers: [
    ...(env.AUTH_GITHUB_ID && env.AUTH_GITHUB_SECRET
      ? [
          GitHub({
            clientId: env.AUTH_GITHUB_ID,
            clientSecret: env.AUTH_GITHUB_SECRET,
          }),
        ]
      : []),
    ...(env.AUTH_GOOGLE_ID && env.AUTH_GOOGLE_SECRET
      ? [
          Google({
            clientId: env.AUTH_GOOGLE_ID,
            clientSecret: env.AUTH_GOOGLE_SECRET,
          }),
        ]
      : []),
    // Development & Demo Credentials provider
    Credentials({
      name: "Demo Access",
      credentials: {
        email: { label: "Email", type: "email", placeholder: "demo@launchforge.dev" },
      },
      async authorize(credentials) {
        if (!credentials?.email) return null;
        const email = String(credentials.email).toLowerCase();

        let user = await prisma.user.findUnique({
          where: { email },
          include: {
            memberships: {
              include: { team: true },
            },
          },
        });

        if (!user) {
          // Auto-provision demo/dev user with default workspace
          user = await prisma.$transaction(async (tx) => {
            const newUser = await tx.user.create({
              data: {
                email,
                name: email.split("@")[0],
                role: "USER",
              },
            });

            const newTeam = await tx.team.create({
              data: {
                name: `${newUser.name}'s Workspace`,
                slug: `${newUser.name}-${Date.now().toString(36)}`,
                avatar: "⚡",
              },
            });

            await tx.membership.create({
              data: {
                userId: newUser.id,
                teamId: newTeam.id,
                role: "OWNER",
              },
            });

            await tx.creditBalance.create({
              data: {
                teamId: newTeam.id,
                amount: 50000,
              },
            });

            return await tx.user.update({
              where: { id: newUser.id },
              data: { activeTeamId: newTeam.id },
              include: {
                memberships: {
                  include: { team: true },
                },
              },
            });
          });
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
          activeTeamId: user.activeTeamId,
        };
      },
    }),
  ],
});
