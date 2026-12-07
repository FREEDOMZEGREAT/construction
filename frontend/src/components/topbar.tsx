"use client";

import { currentUser } from "@/lib/mock-data";
import { usePathname } from "next/navigation";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { endCurrentDemoSession } from "@/lib/demo-auth";

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/projects": "Projects",
  "/approvals": "Approvals",
  "/boq": "Bill of Quantities",
  "/budget": "Budget",
  "/schedule": "Schedule",
  "/procurement": "Procurement",
  "/materials": "Materials",
  "/site-reports": "Site Reports",
  "/progress": "Progress",
  "/expenses": "Expenses",
  "/reports": "Reports",
  "/notifications": "Notifications",
  "/settings": "Users & Settings",
};

export function Topbar() {
  const pathname = usePathname();
  const router = useRouter();
  const pageTitle = pageTitles[pathname] ?? (pathname.startsWith("/projects/") ? "Project Details" : "Workspace");

  return (
    <header className="flex h-12 flex-shrink-0 items-center gap-2 border-b border-slate-200 bg-white px-2.5 sm:gap-3 sm:px-4">
      <div className="min-w-0 truncate text-[10px] text-slate-500 sm:text-xs">
        <span className="hidden text-slate-400 sm:inline">Simbatech Trading PLC / </span>
        <strong className="font-bold text-slate-900">{pageTitle}</strong>
      </div>

      <Link href="/projects" className="ml-auto flex min-h-8 min-w-0 items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 text-[10px] text-slate-500 hover:bg-slate-100 sm:ml-auto sm:w-[200px] sm:px-2.5">
        <span aria-hidden="true">🔍</span>
        <span className="truncate">Browse projects</span>
      </Link>

      <Link aria-label="Notifications" href="/notifications" className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-brand-amber-50 text-brand-amber-700">
        🔔
      </Link>

      <Link aria-label="Settings" href="/settings" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-100 text-slate-600">
        ⚙
      </Link>

      <Link aria-label={`Current user: ${currentUser.name}`} href="/settings" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-green to-brand-green-500 text-[10px] font-bold text-white">
        {currentUser.initials}
      </Link>
      <button
        type="button"
        onClick={() => {
          try {
            endCurrentDemoSession();
            router.push("/login");
          } catch (error) {
            console.error("Unable to end browser demo session.", error);
          }
        }}
        className="rounded-md px-2 py-1 text-[10px] font-semibold text-slate-600 hover:bg-slate-100"
      >
        Sign out
      </button>
    </header>
  );
}
