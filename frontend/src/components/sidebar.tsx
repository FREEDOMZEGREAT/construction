"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { sidebarGroups, currentUser, organization } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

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

  return (
    <aside className="flex w-[210px] flex-shrink-0 flex-col bg-slate-900 text-white">
      {/* Brand */}
      <div className="flex items-center gap-2 border-b border-white/8 px-3.5 py-3">
        <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-brand-green to-brand-green-500 text-xs font-black">
          S
        </div>
        <span className="font-display text-xs font-extrabold">Simbatech</span>
        <div className="ml-auto h-4 w-1 rounded bg-gradient-to-b from-brand-green via-brand-amber to-brand-red" />
      </div>

      {/* Org switcher */}
      <div className="flex items-center justify-between border-b border-white/6 px-3.5 py-2 text-[10px]">
        <span className="font-bold text-white">{organization.name}</span>
        <span className="text-white/40">▾</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-2 py-2">
        {sidebarGroups.map((group) => (
          <div key={group.label}>
            <div className="px-1.5 pb-1 pt-2.5 text-[7.5px] font-bold uppercase tracking-wider text-white/35">
              {group.label}
            </div>
            {group.items.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "mb-0.5 flex items-center gap-2 rounded px-2 py-1.5 text-[10px] transition-colors",
                    active
                      ? "bg-brand-green/25 font-bold text-white"
                      : "text-white/70 hover:bg-white/5"
                  )}
                >
                  {active && <div className="absolute left-0 h-5 w-0.5 rounded-r bg-brand-green" />}
                  <span className="text-[10px] opacity-60">{iconMap[item.icon] || "•"}</span>
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={cn(
                        "ml-auto rounded-full px-1.5 py-0.5 text-[7px] font-bold",
                        item.badgeType === "red"
                          ? "bg-brand-red text-white"
                          : "bg-brand-amber text-slate-900"
                      )}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="flex items-center gap-2 border-t border-white/8 px-3.5 py-2.5">
        <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-brand-green to-brand-green-500 text-[9px] font-bold text-white">
          {currentUser.initials}
        </div>
        <div className="text-[10px]">
          <div className="font-bold text-white">{currentUser.name}</div>
          <div className="text-white/50">{currentUser.role}</div>
        </div>
      </div>
    </aside>
  );
}
