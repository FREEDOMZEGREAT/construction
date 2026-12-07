"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  endCurrentDemoSession,
  getActiveDemoSessions,
  readDemoAuthState,
  recordDemoAuthEvent,
  revokeDemoSession,
  type DemoAuthEvent,
  type DemoAuthState,
  type DemoSession,
} from "@/lib/demo-auth";

export function SessionManagement() {
  const router = useRouter();
  const [state, setState] = useState<DemoAuthState | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  function reload() {
    try {
      setState(readDemoAuthState());
      setError("");
    } catch (reason) {
      console.error("Unable to load browser demo sessions.", reason);
      setError("Session information could not be loaded from browser storage.");
    }
  }

  useEffect(() => {
    reload();
  }, []);

  function terminate(session: DemoSession) {
    try {
      revokeDemoSession(session.id);
      setMessage("Demo session terminated in this browser.");
      reload();
      if (state?.currentSessionId === session.id) router.push("/login");
    } catch (reason) {
      console.error("Unable to terminate browser demo session.", reason);
      setError("The demo session could not be terminated.");
    }
  }

  function requestMfaSetup() {
    try {
      recordDemoAuthEvent("Demo MFA setup requested");
      setMessage("MFA setup cannot be completed here. No authenticator secret or verification code was stored.");
      reload();
    } catch (reason) {
      console.error("Unable to record demo MFA setup.", reason);
      setError("The demo MFA request could not be recorded.");
    }
  }

  const activeSessions = state ? getActiveDemoSessions(state) : [];
  const recentEvents = state?.events.slice(0, 8) ?? [];

  return (
    <section className="card space-y-4 p-4">
      <div>
        <h2 className="text-base font-bold text-slate-900">Sign-in security & sessions</h2>
        <p className="mt-1 text-xs leading-5 text-slate-500">
          Review and terminate browser demo sessions. Authentication activity below is illustrative and stored locally.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-md border border-slate-200 p-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Multi-factor authentication</h3>
              <p className="mt-1 text-xs text-slate-500">Optional MFA enrollment requires a verified authenticator challenge.</p>
            </div>
            <span className="badge badge-draft">Not enabled</span>
          </div>
          <button type="button" className="btn btn-secondary btn-sm mt-3" onClick={requestMfaSetup}>Start setup</button>
        </div>

        <div className="rounded-md border border-slate-200 p-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-slate-800">Active sessions</h3>
            <span className="text-xs text-slate-500">{activeSessions.length}</span>
          </div>
          {!state && !error && <p className="mt-2 text-xs text-slate-500">Loading session information…</p>}
          {activeSessions.length === 0 && state && <p className="mt-2 text-xs text-slate-500">No active browser demo sessions.</p>}
          <div className="mt-2 space-y-2">
            {activeSessions.map((session) => (
              <div key={session.id} className="flex flex-col gap-2 rounded bg-slate-50 p-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 text-xs">
                  <div className="font-semibold text-slate-800">
                    {session.device}{session.id === state?.currentSessionId ? " · Current" : ""}
                  </div>
                  <div className="text-slate-500">Started {new Date(session.startedAt).toLocaleString()}</div>
                  <div className="text-slate-500">Expires {new Date(session.expiresAt).toLocaleDateString()}</div>
                </div>
                <button type="button" className="btn btn-ghost btn-sm self-start sm:self-auto" onClick={() => terminate(session)}>Terminate</button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-md border border-slate-200 p-3">
        <h3 className="text-sm font-bold text-slate-800">Recent authentication activity</h3>
        <div className="mt-2 divide-y divide-slate-100">
          {recentEvents.length === 0 && <p className="py-2 text-xs text-slate-500">No demo authentication events yet.</p>}
          {recentEvents.map((event) => <EventRow key={event.id} event={event} />)}
        </div>
      </div>

      <p className="rounded-md border border-brand-amber-100 bg-brand-amber-50 px-3 py-2 text-xs leading-5 text-brand-amber-700">
        These are browser-only demonstrations, not authenticated server sessions. Token rotation, reset verification, rate limiting, MFA enforcement, account activation, and security audit events require the backend.
      </p>
      {message && <p role="status" className="text-xs text-slate-600">{message}</p>}
      {error && <p role="alert" className="text-xs text-brand-red-700">{error}</p>}
    </section>
  );
}

function EventRow({ event }: { event: DemoAuthEvent }) {
  return (
    <div className="flex flex-col gap-0.5 py-2 text-xs sm:flex-row sm:items-center sm:justify-between">
      <span className="font-medium text-slate-700">{event.action}</span>
      <time className="text-slate-500" dateTime={event.occurredAt}>{new Date(event.occurredAt).toLocaleString()}</time>
    </div>
  );
}
