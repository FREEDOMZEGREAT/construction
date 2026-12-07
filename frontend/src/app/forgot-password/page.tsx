"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { recordDemoAuthEvent } from "@/lib/demo-auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      recordDemoAuthEvent("Demo password recovery requested");
      setMessage("If an account matches that address, a real service would send a secure reset link or verification code. This demo does not send email.");
      setError("");
    } catch (reason) {
      console.error("Unable to record demo password recovery.", reason);
      setError("The demo request could not be recorded in browser storage.");
      setMessage("");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4 p-6">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Account recovery</p>
          <h1 className="mt-1 font-display text-xl font-extrabold text-slate-900">Reset your password</h1>
          <p className="mt-2 text-sm text-slate-500">Enter your registered email. Responses do not reveal whether an account exists.</p>
        </div>
        <label className="block space-y-1">
          <span className="label">Email address</span>
          <input className="input" type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
        </label>
        <p className="rounded-md border border-brand-amber-100 bg-brand-amber-50 px-3 py-2 text-xs leading-5 text-brand-amber-700">
          Demo only: no message is sent. The backend must issue and validate single-use, expiring reset tokens.
        </p>
        {message && <p role="status" className="rounded-md bg-brand-green-50 px-3 py-2 text-xs text-brand-green-700">{message}</p>}
        {error && <p role="alert" className="rounded-md bg-brand-red-50 px-3 py-2 text-xs text-brand-red-700">{error}</p>}
        <button type="submit" className="btn btn-primary w-full">Request reset link</button>
        <p className="text-center text-xs text-slate-500"><Link href="/reset-password" className="font-semibold text-brand-green">Have a verification code?</Link></p>
        <p className="text-center text-xs text-slate-500"><Link href="/login" className="font-semibold text-brand-green">Back to sign in</Link></p>
      </form>
    </main>
  );
}
