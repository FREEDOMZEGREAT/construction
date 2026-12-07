"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { recordDemoAuthEvent } from "@/lib/demo-auth";

export default function ResetPasswordPage() {
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (password !== confirmation) {
      setError("Passwords do not match.");
      return;
    }
    try {
      recordDemoAuthEvent("Demo password reset form submitted");
      setMessage("This demo cannot validate the code or change a password. No password was stored.");
      setError("");
      setPassword("");
      setConfirmation("");
      setCode("");
    } catch (reason) {
      console.error("Unable to record demo password reset.", reason);
      setError("The demo request could not be recorded in browser storage.");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4 p-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Account recovery</p>
          <h1 className="mt-1 font-display text-xl font-extrabold text-slate-900">Choose a new password</h1>
          <p className="mt-2 text-sm text-slate-500">Enter the one-time code from your reset message.</p>
        </div>
        <label className="block space-y-1">
          <span className="label">Verification code</span>
          <input className="input" autoComplete="one-time-code" value={code} onChange={(event) => setCode(event.target.value)} required minLength={6} maxLength={128} />
        </label>
        <label className="block space-y-1">
          <span className="label">New password</span>
          <input className="input" type="password" autoComplete="new-password" value={password} onChange={(event) => setPassword(event.target.value)} required minLength={8} />
        </label>
        <label className="block space-y-1">
          <span className="label">Confirm new password</span>
          <input className="input" type="password" autoComplete="new-password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} required minLength={8} />
        </label>
        <p className="rounded-md border border-brand-amber-100 bg-brand-amber-50 px-3 py-2 text-xs leading-5 text-brand-amber-700">
          Demo only: the code cannot be verified here, and your password is never persisted. Real reset links must be issued and validated by the backend.
        </p>
        {message && <p role="status" className="rounded-md bg-slate-100 px-3 py-2 text-xs text-slate-700">{message}</p>}
        {error && <p role="alert" className="rounded-md bg-brand-red-50 px-3 py-2 text-xs text-brand-red-700">{error}</p>}
        <button type="submit" className="btn btn-primary w-full">Validate code and reset password</button>
        <p className="text-center text-xs text-slate-500"><Link href="/login" className="font-semibold text-brand-green">Back to sign in</Link></p>
      </form>
    </main>
  );
}
