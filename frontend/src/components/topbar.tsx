"use client";

import { currentUser } from "@/lib/mock-data";

export function Topbar({ breadcrumb }: { breadcrumb: React.ReactNode }) {
  return (
    <header className="flex h-11 flex-shrink-0 items-center gap-3 border-b border-slate-200 bg-white px-4">
      <div className="text-[10px] text-slate-500">{breadcrumb}</div>

      <div className="ml-auto flex w-[200px] items-center gap-1.5 rounded-md border border-slate-200 bg-slate-100 px-2.5 py-1 text-[10px] text-slate-400">
        <span>🔍</span>
        <span>Search…</span>
        <kbd className="ml-auto rounded bg-slate-200 px-1 text-[8px]">⌘K</kbd>
      </div>

      <button className="relative flex h-7 w-7 items-center justify-center rounded-md bg-brand-amber-50 text-brand-amber-700">
        🔔
        <span className="absolute -right-0.5 -top-0.5 flex h-3 w-3 items-center justify-center rounded-full border-1.5 border-white bg-brand-red text-[7px] font-bold text-white">
          5
        </span>
      </button>

      <button className="flex h-7 w-7 items-center justify-center rounded-md bg-slate-100 text-slate-600">
        ⚙
      </button>

      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-green to-brand-green-500 text-[10px] font-bold text-white">
        {currentUser.initials}
      </div>
    </header>
  );
}
