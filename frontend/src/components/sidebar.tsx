"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarGroups, currentUser, organization } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useDemoWorkspace } from "@/lib/demo-workspace";

const iconMap: Record<string, string> = {
  grid: "▦",
  building: "🏗",
  check: "✓",
  table: "▦",
  dollar: "$",
  calendar: "📅",
  bag: "🛒",
  cube: "📦",
  file: "📄",
  trending: "📈",
  receipt: "🧾",
  bar: "📊",
  bell: "🔔",
  gear: "⚙",
};

export function Sidebar() {
  const pathname = usePathname();
  const { workspace } = useDemoWorkspace();

  return (
    <aside className="flex w-14 flex-shrink-0 flex-col bg-slate-900 text-white sm:w-16 lg:w-[210px]">
      {/* Brand */}
      <div className="flex items-center gap-2 border-b border-white/8 px-3.5 py-3">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-brand-green to-brand-green-500 text-xs font-black">
          S
        </div>
        <span className="hidden font-display text-xs font-extrabold lg:inline">Simbatech</span>
        <div className="ml-auto hidden h-4 w-1 rounded bg-gradient-to-b from-brand-green via-brand-amber to-brand-red lg:block" />
      </div>

      {/* Org switcher */}
      <div className="flex items-center justify-center border-b border-white/6 px-1 py-2 text-[10px] lg:justify-between lg:px-3.5">
        <span className="hidden truncate font-bold text-white lg:inline">{organization.name}</span>
        <span className="text-white/40" aria-hidden="true">▾</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-2">
        {sidebarGroups.map((group) => (
          <div key={group.label}>
            <div className="hidden px-1.5 pb-1 pt-2.5 text-[7.5px] font-bold uppercase tracking-wider text-white/35 lg:block">
              {group.label}
            </div>
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              const badge = item.href === "/projects"
                ? String(workspace.projects.length)
                : item.href === "/approvals"
                  ? String(workspace.approvals.filter((approval) => approval.status === "Pending").length)
                  : item.badge;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative mb-0.5 flex items-center justify-center gap-2 rounded px-1 py-2 text-[10px] transition-colors lg:justify-start lg:px-2 lg:py-1.5",
                    active
                      ? "bg-brand-green/25 font-bold text-white"
                      : "text-white/70 hover:bg-white/5"
                  )}
                >
                  {active && <div className="absolute left-0 h-5 w-0.5 rounded-r bg-brand-green" />}
                  <span aria-hidden="true" className="text-sm opacity-80 lg:text-[10px]">{iconMap[item.icon] || "•"}</span>
                  <span className="hidden lg:inline">{item.label}</span>
                  {badge && (
                    <span
                      className={cn(
                        "hidden rounded-full px-1.5 py-0.5 text-[7px] font-bold lg:ml-auto lg:inline",
                        item.badgeType === "red"
                          ? "bg-brand-red text-white"
                          : "bg-brand-amber text-slate-900"
                      )}
                    >
                      {badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="flex items-center justify-center gap-2 border-t border-white/8 px-1 py-2.5 lg:justify-start lg:px-3.5">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-green to-brand-green-500 text-[9px] font-bold text-white">
          {currentUser.initials}
        </div>
        <div className="hidden min-w-0 text-[10px] lg:block">
          <div className="font-bold text-white">{currentUser.name}</div>
          <div className="text-white/50">{currentUser.role}</div>
        </div>
      </div>
    </aside>
  );
}
