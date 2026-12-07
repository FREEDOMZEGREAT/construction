"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readDemoAuthState, type DemoOnboardingRecord } from "@/lib/demo-auth";

export default function OnboardingCompletePage() {
  const [record, setRecord] = useState<DemoOnboardingRecord | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const saved = readDemoAuthState().onboarding;
      if (saved) {
        // Browser storage is only available after hydration.
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setRecord(saved);
      }
    } catch (reason) {
      console.error("Unable to load demo onboarding.", reason);
      setError("The saved demo onboarding record could not be loaded.");
    }
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
      <section className="card w-full max-w-2xl space-y-5 p-6 sm:p-8">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Company onboarding</p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-slate-900">Registration details captured</h1>
          <p className="mt-2 text-sm text-slate-500">Your browser-only onboarding preview includes the company, owner, and first project.</p>
        </div>
        {error && <p role="alert" className="rounded-md bg-brand-red-50 px-3 py-2 text-sm text-brand-red-700">{error}</p>}
        {!record && !error && <p className="text-sm text-slate-500">Loading saved onboarding…</p>}
        {record && (
          <div className="grid gap-3 sm:grid-cols-2">
            <InfoCard title="Organization">
              <p>{record.organization.name}</p>
              <p>{record.organization.email}</p>
              <p>{record.organization.phone}</p>
              <p>{record.organization.address}</p>
              {record.organization.website && <p>{record.organization.website}</p>}
              <p>{record.organization.country}</p>
              {record.organization.logoFileName && <p>Logo filename: {record.organization.logoFileName}</p>}
            </InfoCard>
            <InfoCard title="Company owner">
              <p>{record.owner.name}</p>
              <p>{record.owner.email}</p>
              <p>Username: {record.owner.username}</p>
            </InfoCard>
            <InfoCard title="First project" className="sm:col-span-2">
              <p className="font-semibold">{record.firstProject.name} · {record.firstProject.reference}</p>
              <p>{record.firstProject.type} · {record.firstProject.location}</p>
              {record.firstProject.client && <p>Client: {record.firstProject.client}</p>}
              {record.firstProject.description && <p>{record.firstProject.description}</p>}
              {record.firstProject.contractReference && <p>Contract ref: {record.firstProject.contractReference}</p>}
              <p>Contract: {record.firstProject.currency} {record.firstProject.contractValue.toLocaleString()}</p>
              <p>{record.firstProject.startDate || "Start date not set"} – {record.firstProject.plannedFinish || "Completion date not set"}</p>
            </InfoCard>
          </div>
        )}
        <p className="rounded-md border border-brand-amber-100 bg-brand-amber-50 px-3 py-2 text-xs leading-5 text-brand-amber-700">
          Demo only: these details stay in this browser. No organization, login credential, email, or logo file was sent to a backend. Sign-in, verification, and tenant isolation require the API.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Link href="/login" className="btn btn-primary text-center">Continue to demo sign-in</Link>
          <Link href="/" className="btn btn-secondary text-center">Return to home</Link>
        </div>
      </section>
    </main>
  );
}

function InfoCard({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-md border border-slate-200 p-3 ${className}`}>
      <h2 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">{title}</h2>
      <div className="space-y-1 break-words text-sm text-slate-700">{children}</div>
    </div>
  );
}
