"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { getActiveDemoSessions, readDemoAuthState } from "@/lib/demo-auth";

export function DemoSessionGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    try {
      const state = readDemoAuthState();
      const active = getActiveDemoSessions(state);
      if (state.currentSessionId && active.some((session) => session.id === state.currentSessionId)) {
        // Browser demo navigation only; this does not secure API or server data.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAuthorized(true);
      } else {
        router.replace("/login");
      }
    } catch (error) {
      console.error("Unable to validate browser demo session.", error);
      router.replace("/login");
    }
  }, [router]);

  if (!authorized) {
    return <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm text-slate-500">Checking demo session…</div>;
  }
  return children;
}
