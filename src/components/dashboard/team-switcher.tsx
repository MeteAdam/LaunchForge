"use client";

import React, { useState } from "react";
import { ChevronsUpDown, Check, PlusCircle, Building2 } from "lucide-react";
import { TeamRole } from "@prisma/client";

interface TeamSwitcherProps {
  currentTeam: {
    id: string;
    name: string;
    slug: string;
    avatar?: string | null;
  };
  userMemberships: Array<{
    teamId: string;
    role: TeamRole;
    team: {
      id: string;
      name: string;
      slug: string;
      avatar?: string | null;
    };
  }>;
}

export function TeamSwitcher({ currentTeam, userMemberships }: TeamSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-surface border border-white/5 shadow-neomorph-outset-sm hover:bg-surfaceElevated transition-all active:shadow-neomorph-pressed"
      >
        <div className="w-6 h-6 rounded-lg bg-surfaceElevated border border-white/10 shadow-neomorph-inset flex items-center justify-center text-xs">
          {currentTeam.avatar || "⚡"}
        </div>
        <span className="text-xs font-semibold text-white max-w-[140px] truncate">
          {currentTeam.name}
        </span>
        <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute left-0 top-12 z-50 w-64 rounded-2xl bg-surface border border-white/10 shadow-neomorph-outset-lg p-2 space-y-1">
          <p className="px-2 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            Workspaces
          </p>
          {userMemberships.map((m) => {
            const isSelected = m.team.id === currentTeam.id;
            return (
              <div
                key={m.team.id}
                onClick={() => setIsOpen(false)}
                className={`flex items-center justify-between px-2.5 py-2 rounded-xl text-xs cursor-pointer transition-all ${
                  isSelected
                    ? "bg-surfaceElevated text-sky-400 font-semibold shadow-neomorph-inset"
                    : "text-slate-300 hover:bg-surfaceElevated/60"
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md bg-surface border border-white/10 flex items-center justify-center text-[10px]">
                    {m.team.avatar || "⚡"}
                  </div>
                  <span className="truncate max-w-[140px]">{m.team.name}</span>
                </div>
                {isSelected && <Check className="w-3.5 h-3.5 text-sky-400" />}
              </div>
            );
          })}

          <div className="pt-2 mt-1 border-t border-white/5">
            <button
              onClick={() => {
                alert("Create workspace modal triggered");
                setIsOpen(false);
              }}
              className="w-full flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-surfaceElevated/60 transition-all"
            >
              <PlusCircle className="w-3.5 h-3.5 text-sky-400" />
              <span>Create New Workspace</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
