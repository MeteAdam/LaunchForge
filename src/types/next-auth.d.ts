import { DefaultSession } from "next-auth";
import { GlobalRole, TeamRole } from "@prisma/client";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: GlobalRole;
      activeTeamId?: string | null;
      activeTeamRole?: TeamRole | null;
    } & DefaultSession["user"];
  }

  interface User {
    role?: GlobalRole;
    activeTeamId?: string | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: GlobalRole;
    activeTeamId?: string | null;
    activeTeamRole?: TeamRole | null;
  }
}
