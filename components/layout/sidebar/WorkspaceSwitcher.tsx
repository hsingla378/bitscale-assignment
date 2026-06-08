"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Check, ChevronsUpDown } from "lucide-react";
import { getInitials } from "@/lib/avatar";
import { cn } from "@/lib/utils";
import type { Workspace, WorkspaceMember } from "@/types/workspace";

interface WorkspaceSwitcherProps {
  workspaces: Workspace[];
  defaultWorkspaceId?: string;
}

const avatarSizeClasses = {
  sm: "h-6 w-6 text-[10px]",
  md: "h-8 w-8 text-xs",
} as const;

function MemberAvatar({
  member,
  size = "sm",
}: {
  member: WorkspaceMember;
  size?: "sm" | "md";
}) {
  if (member.avatarUrl) {
    return (
      <div
        className={cn(
          "relative shrink-0 overflow-hidden rounded-full bg-zinc-100",
          avatarSizeClasses[size],
        )}
      >
        <Image
          src={member.avatarUrl}
          alt=""
          fill
          className="object-cover"
          sizes="32px"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-[var(--accent-light)] font-semibold text-[var(--accent)]",
        avatarSizeClasses[size],
      )}
      aria-hidden="true"
    >
      {getInitials(member.name)}
    </div>
  );
}

function WorkspaceAvatarStack({
  members,
  size = "sm",
  maxVisible = 3,
}: {
  members: WorkspaceMember[];
  size?: "sm" | "md";
  maxVisible?: number;
}) {
  const visibleMembers = members.slice(0, maxVisible);

  if (visibleMembers.length === 0) {
    return null;
  }

  if (visibleMembers.length === 1) {
    return <MemberAvatar member={visibleMembers[0]} size={size} />;
  }

  const overlapClass =
    visibleMembers.length > 2
      ? size === "sm"
        ? "-ml-1.5"
        : "-ml-2"
      : size === "sm"
        ? "-ml-2"
        : "-ml-2.5";

  return (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {visibleMembers.map((member, index) => (
        <div
          key={member.id}
          className={cn(
            "rounded-full ring-2 ring-white",
            index > 0 && overlapClass,
          )}
          style={{ zIndex: index }}
        >
          <MemberAvatar member={member} size={size} />
        </div>
      ))}
    </div>
  );
}

export function WorkspaceSwitcher({
  workspaces,
  defaultWorkspaceId,
}: WorkspaceSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(
    defaultWorkspaceId ?? workspaces[0]?.id ?? "",
  );
  const containerRef = useRef<HTMLDivElement>(null);

  const activeWorkspace =
    workspaces.find((workspace) => workspace.id === activeId) ?? workspaces[0];

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (!activeWorkspace) {
    return null;
  }

  return (
    <div ref={containerRef} className="relative shrink-0 border-b border-[var(--border)]">
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="listbox"
        className="flex h-12 w-full items-center gap-2.5 px-4 transition-colors hover:bg-zinc-50/80"
      >
        <WorkspaceAvatarStack members={activeWorkspace.members} />
        <span className="min-w-0 flex-1 truncate text-left text-sm font-medium text-zinc-800">
          {activeWorkspace.name}
        </span>
        <ChevronsUpDown className="h-4 w-4 shrink-0 text-[#6B7280]" strokeWidth={1.75} />
      </button>

      {open && (
        <div className="absolute left-2 top-[calc(100%+4px)] z-50 w-[268px] overflow-hidden rounded-sm border border-[var(--border)] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.08)]">
          <div className="p-2">
            <p className="px-2 py-1.5 text-xs font-medium text-zinc-400">
              Workspaces
            </p>

            <ul role="listbox" aria-label="Workspaces" className="space-y-0.5">
              {workspaces.map((workspace) => {
                const isActive = workspace.id === activeId;

                return (
                  <li key={workspace.id} role="option" aria-selected={isActive}>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveId(workspace.id);
                        setOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center gap-2.5 rounded-sm px-2 py-2 text-left transition-colors",
                        isActive ? "bg-zinc-50" : "hover:bg-zinc-50/80",
                      )}
                    >
                      <WorkspaceAvatarStack members={workspace.members} size="md" />

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-zinc-800">
                          {workspace.name}
                        </p>
                        <p className="truncate text-xs text-zinc-400">
                          {workspace.email}
                        </p>
                      </div>

                      {workspace.isDefault && (
                        <span className="shrink-0 rounded-full bg-[var(--accent-light)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent)]">
                          Default
                        </span>
                      )}

                      {isActive && (
                        <Check
                          className="h-4 w-4 shrink-0 text-[var(--accent)]"
                          strokeWidth={2}
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="border-t border-[var(--border)] p-2">
            <button
              type="button"
              className="flex h-9 w-full items-center justify-center rounded-sm bg-[var(--surface-muted)] text-xs font-medium text-gray-900 transition-colors hover:bg-zinc-50"
            >
              Join a workspace
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
