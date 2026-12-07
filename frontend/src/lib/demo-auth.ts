"use client";

const storageKey = "simbatech-demo-auth-v1";

export type DemoSession = {
  id: string;
  device: string;
  startedAt: string;
  expiresAt: string;
  revokedAt?: string;
};

export type DemoAuthEvent = {
  id: string;
  action: string;
  occurredAt: string;
};

export type DemoOnboardingRecord = {
  organization: {
    name: string;
    email: string;
    phone: string;
    address: string;
    website: string;
    country: string;
    logoFileName: string;
  };
  owner: {
    name: string;
    email: string;
    username: string;
  };
  firstProject: {
    name: string;
    reference: string;
    type: string;
    description: string;
    client: string;
    location: string;
    contractReference: string;
    contractValue: number;
    currency: string;
    startDate: string;
    plannedFinish: string;
  };
  completedAt: string;
};

export type DemoAuthState = {
  version: 1;
  currentSessionId: string | null;
  sessions: DemoSession[];
  events: DemoAuthEvent[];
  onboarding?: DemoOnboardingRecord;
};

const emptyState: DemoAuthState = {
  version: 1,
  currentSessionId: null,
  sessions: [],
  events: [],
};

function isAuthState(value: unknown): value is DemoAuthState {
  if (!value || typeof value !== "object") return false;
  const state = value as Partial<DemoAuthState>;
  return state.version === 1 &&
    (state.currentSessionId === null || typeof state.currentSessionId === "string") &&
    Array.isArray(state.sessions) &&
    Array.isArray(state.events);
}

export function readDemoAuthState(): DemoAuthState {
  const saved = window.localStorage.getItem(storageKey);
  if (!saved) return { ...emptyState };
  const parsed: unknown = JSON.parse(saved);
  if (!isAuthState(parsed)) throw new Error("Saved demo sign-in data is invalid.");
  return parsed;
}

function saveDemoAuthState(state: DemoAuthState) {
  window.localStorage.setItem(storageKey, JSON.stringify(state));
}

function withEvent(state: DemoAuthState, action: string): DemoAuthState {
  return {
    ...state,
    events: [{
      id: crypto.randomUUID(),
      action,
      occurredAt: new Date().toISOString(),
    }, ...state.events].slice(0, 100),
  };
}

export function startDemoSession(): void {
  const previous = readDemoAuthState();
  const now = new Date();
  const session: DemoSession = {
    id: crypto.randomUUID(),
    device: "This browser",
    startedAt: now.toISOString(),
    expiresAt: new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString(),
  };
  const next = withEvent({
    ...previous,
    currentSessionId: session.id,
    sessions: [session, ...previous.sessions],
  }, "Demo sign-in");
  saveDemoAuthState(next);
}

export function endCurrentDemoSession(): void {
  const state = readDemoAuthState();
  const sessionId = state.currentSessionId;
  if (!sessionId) return;
  const next = withEvent({
    ...state,
    currentSessionId: null,
    sessions: state.sessions.map((session) =>
      session.id === sessionId ? { ...session, revokedAt: new Date().toISOString() } : session,
    ),
  }, "Demo sign-out");
  saveDemoAuthState(next);
}

export function revokeDemoSession(sessionId: string): void {
  const state = readDemoAuthState();
  const now = new Date().toISOString();
  const next = withEvent({
    ...state,
    currentSessionId: state.currentSessionId === sessionId ? null : state.currentSessionId,
    sessions: state.sessions.map((session) =>
      session.id === sessionId && !session.revokedAt ? { ...session, revokedAt: now } : session,
    ),
  }, "Demo session terminated");
  saveDemoAuthState(next);
}

export function saveDemoOnboarding(record: DemoOnboardingRecord): void {
  const state = readDemoAuthState();
  const next = withEvent({ ...state, onboarding: record }, "Demo organization registered");
  saveDemoAuthState(next);
}

export function recordDemoAuthEvent(action: string): void {
  saveDemoAuthState(withEvent(readDemoAuthState(), action));
}

export function getActiveDemoSessions(state: DemoAuthState): DemoSession[] {
  const now = Date.now();
  return state.sessions.filter((session) =>
    !session.revokedAt && new Date(session.expiresAt).getTime() > now,
  );
}
