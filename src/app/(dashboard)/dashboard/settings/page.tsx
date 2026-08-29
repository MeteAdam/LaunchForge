import React from "react";
import { getCurrentWorkspace, getCurrentUser } from "@/lib/auth/session";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Users, Building2, Shield, Key } from "lucide-react";

export default async function DashboardSettingsPage() {
  const user = await getCurrentUser();
  const workspace = await getCurrentWorkspace();

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-bold font-heading text-white">
          Workspace Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-400">
          Manage team members, organization details, and security roles.
        </p>
      </div>

      {/* Team Details */}
      <Card className="neomorph-card p-6 space-y-6">
        <div className="flex items-center gap-3 pb-3 border-b border-white/5">
          <Building2 className="w-5 h-5 text-sky-400" />
          <div>
            <h2 className="text-base font-semibold text-white font-heading">
              Organization Profile
            </h2>
            <p className="text-xs text-slate-400">Update your workspace brand name and URL identifier.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300">Workspace Name</label>
            <Input defaultValue={workspace?.team.name} />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300">Slug Identifier</label>
            <Input defaultValue={workspace?.team.slug} disabled />
          </div>
        </div>

        <div className="flex justify-end">
          <Button size="sm">Save Changes</Button>
        </div>
      </Card>

      {/* Team Members & Invitations */}
      <Card className="neomorph-card p-6 space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-white/5">
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-sky-400" />
            <div>
              <h2 className="text-base font-semibold text-white font-heading">
                Team Members & Roles
              </h2>
              <p className="text-xs text-slate-400">RBAC permissions enforced across API routes.</p>
            </div>
          </div>
          <Button size="sm" variant="secondary">Invite Member</Button>
        </div>

        <div className="space-y-3">
          {user?.memberships.map((m: any) => (
            <div
              key={m.id}
              className="flex items-center justify-between p-3.5 rounded-xl bg-surfaceElevated border border-white/5 text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-surface border border-white/10 flex items-center justify-center font-bold text-sky-400">
                  {user.name?.[0] || "U"}
                </div>
                <div>
                  <p className="font-semibold text-white">{user.name}</p>
                  <p className="text-[11px] text-slate-400">{user.email}</p>
                </div>
              </div>
              <Badge variant="default">{m.role}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
