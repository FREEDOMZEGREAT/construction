"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { startDemoSession } from "@/lib/demo-auth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      startDemoSession();
      router.push("/dashboard");
    } catch (reason) {
      console.error("Unable to start browser demo session.", reason);
      setError("A demo session could not be started. Check browser storage and try again.");
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Branded left panel */}
      <div
        className="relative hidden w-2/5 flex-col justify-center px-10 text-white lg:flex"
        style={{ background: "linear-gradient(155deg, #0F1B2D 0%, #1A2D4A 60%, #0F1B2D 100%)" }}
      >
        <div className="absolute left-0 top-0 h-full w-1.5 bg-gradient-to-b from-brand-green via-brand-amber to-brand-red" />
        <div className="mb-10 flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br from-brand-green to-brand-green-500 text-sm font-black">
            S
          </div>
          <span className="font-display text-base font-extrabold">Simbatech Construct</span>
        </div>
        <div className="mb-3 text-xs uppercase tracking-[0.2em] text-brand-amber">Welcome back</div>
        <h1 className="font-display text-4xl font-black leading-none tracking-tight">
          Build with
          <br />
          <span className="text-brand-green-500">clarity.</span>
        </h1>
        <p className="mt-4 max-w-sm text-sm text-white/70">
          One connected system for BOQ, budget, procurement, materials, site reports and project cost control.
        </p>
        <div className="mt-10 flex gap-4 font-mono text-[9px] uppercase tracking-wider text-white/40">
          <span>20 Modules</span>
          <span>·</span>
          <span>10 Roles</span>
          <span>·</span>
          <span>Ethiopia</span>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 items-center justify-center px-6 py-10 sm:px-10">
        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <div className="mb-8 flex items-center gap-2.5 lg:hidden">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-brand-green to-brand-green-500 text-base font-black text-white">
              S
            </div>
            <span className="font-display text-base font-extrabold text-slate-900">Simbatech Construct</span>
          </div>
          <h2 className="font-display text-xl font-extrabold text-slate-900">Sign in to your workspace</h2>
          <p className="mt-1 text-sm text-slate-500">Enter an email or username and password to continue.</p>

          <p className="mt-4 rounded-md border border-brand-amber-100 bg-brand-amber-50 px-3 py-2 text-xs leading-5 text-brand-amber-700">
            Demo sign-in only: credentials are not verified or sent to a server. Do not enter a real password.
          </p>

          <div className="mt-6 space-y-3">
            <label className="block">
              <span className="text-xs font-semibold text-slate-700">Email or username</span>
              <input
                type="text"
                name="username"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                placeholder="selam.t@simbatechconstruct.com"
                className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15"
              />
            </label>
            <label className="block">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-700">Password</span>
                <Link
                    href="/forgot-password"
                    onClick={() => setError("")}
                    className="text-xs font-semibold text-brand-green"
                  >
                    Forgot?
                  </Link>
              </div>
              <div className="relative mt-1">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="••••••••••••"
                  className="w-full rounded-md border border-slate-300 px-3 py-2 pr-16 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-1 py-1 text-xs font-semibold text-slate-500"
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </label>
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-md border border-brand-red-100 bg-brand-red-50 px-3 py-2 text-xs text-brand-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full rounded-md bg-brand-green px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-green-500 disabled:opacity-60"
          >
            {loading ? "Starting demo…" : "Continue to demo"}
          </button>

          <p className="mt-5 text-center text-xs text-slate-500">
            New to Simbatech?{" "}
            <button type="button" onClick={() => router.push("/register")} className="font-semibold text-brand-green">
              Register your company
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
