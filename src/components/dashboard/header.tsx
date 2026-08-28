import React from "react";
import { getCurrentWorkspace, getCurrentUser } from "@/lib/auth/session";
import { TeamSwitcher } from "./team-switcher";
import { Zap, User, LogOut } from "lucide-react";
import Link from "next/link";

export async function DashboardHeader() {
  const user = await getCurrentUser();
  const workspace = await getCurrentWorkspace();

  const creditBalance = workspace?.team.creditBalance?.amount ?? 50000;

  return (
    <header className="h-16 border-b border-white/5 bg-canvas/80 backdrop-blur-md px-4 sm:px-8 flex items-center justify-between">
      {/* Workspace Switcher */}
      <div className="flex items-center gap-4">
        {workspace && user && (
          <TeamSwitcher
            currentTeam={workspace.team}
            userMemberships={user.memberships}
          />
        )}
      </div>

      {/* User Status & Credit Counter */}
      <div className="flex items-center gap-3">
        {/* Token Balance Pill */}
        <Link
          href="/dashboard/billing"
          className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-surfaceElevated border border-white/5 shadow-neomorph-inset hover:border-white/10 transition-colors"
        >
          <Zap className="w-3.5 h-3.5 text-amber-400" />
          <span className="text-xs font-mono text-slate-300">
            {creditBalance.toLocaleString()} credits
          </span>
        </Link>

        {/* User Profile Avatar */}
        <div className="flex items-center gap-2 pl-2">
          <div className="w-8 h-8 rounded-xl bg-surfaceElevated border border-white/10 shadow-neomorph-outset flex items-center justify-center text-slate-300">
            {user?.image ? (
              <img
                src={user.image}
                alt={user.name || "User"}
                className="w-full h-full rounded-xl object-cover"
              />
            ) : (
              <User className="w-4 h-4 text-slate-400" />
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
