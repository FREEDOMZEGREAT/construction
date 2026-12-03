"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    companyName: "",
    businessEmail: "",
    country: "Ethiopia",
    fullName: "",
    adminEmail: "",
    password: "",
    confirmPassword: "",
    projectName: "",
    projectType: "Building",
    location: "",
    contractValue: "",
  });

  function updateField(field: keyof typeof form, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    setError("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (step === 2) {
      if (form.password.length < 8) {
        setError("Password must be at least 8 characters.");
        return;
      }
      if (form.password !== form.confirmPassword) {
        setError("Passwords do not match.");
        return;
      }
    }
    if (step < 3) {
      setStep((current) => current + 1);
      return;
    }
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 800);
  }

  return (
    <div className="flex min-h-screen items-center justify-center overflow-y-auto bg-slate-50 px-4 py-8 sm:px-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="mb-6 flex items-center justify-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-to-br from-brand-green to-brand-green-500 text-base font-black text-white">
            S
          </div>
          <span className="font-display text-lg font-extrabold text-slate-900">Simbatech Construct</span>
        </div>

        <div className="card p-5 sm:p-6">
          {/* Progress */}
          <div className="mb-5 flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold ${
                    s <= step ? "bg-brand-green text-white" : "bg-slate-200 text-slate-400"
                  }`}
                >
                  {s < step ? "✓" : s}
                </div>
                {s < 3 && <div className={`h-0.5 w-8 ${s < step ? "bg-brand-green" : "bg-slate-200"}`} />}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {step === 1 && (
              <div className="space-y-3">
                <h2 className="font-display text-lg font-extrabold text-slate-900">Company Information</h2>
                <p className="text-xs text-slate-500">Tell us about your construction company.</p>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Company name</span>
                  <input name="companyName" autoComplete="organization" value={form.companyName} onChange={(e) => updateField("companyName", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="Simbatech Trading PLC" required />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Business email</span>
                  <input name="businessEmail" type="email" autoComplete="email" value={form.businessEmail} onChange={(e) => updateField("businessEmail", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="info@simbatech.com" required />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Country</span>
                  <select name="country" value={form.country} onChange={(e) => updateField("country", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green">
                    <option>Ethiopia</option>
                    <option>Kenya</option>
                    <option>Other</option>
                  </select>
                </label>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-3">
                <h2 className="font-display text-lg font-extrabold text-slate-900">Admin Account</h2>
                <p className="text-xs text-slate-500">Create the first admin user for your organization.</p>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Full name</span>
                  <input name="fullName" autoComplete="name" value={form.fullName} onChange={(e) => updateField("fullName", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="Selam Tadesse" required />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Email</span>
                  <input name="adminEmail" type="email" autoComplete="email" value={form.adminEmail} onChange={(e) => updateField("adminEmail", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="selam.t@simbatech.com" required />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Password</span>
                  <div className="relative mt-1">
                    <input name="password" type={showPassword ? "text" : "password"} autoComplete="new-password" minLength={8} value={form.password} onChange={(e) => updateField("password", e.target.value)} className="w-full rounded-md border border-slate-300 px-3 py-2 pr-16 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="At least 8 characters" required />
                    <button type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? "Hide password" : "Show password"} className="absolute right-2 top-1/2 -translate-y-1/2 px-1 py-1 text-xs font-semibold text-slate-500">
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Confirm password</span>
                  <input name="confirmPassword" type={showPassword ? "text" : "password"} autoComplete="new-password" minLength={8} value={form.confirmPassword} onChange={(e) => updateField("confirmPassword", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="Repeat your password" required />
                </label>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-3">
                <h2 className="font-display text-lg font-extrabold text-slate-900">First Project</h2>
                <p className="text-xs text-slate-500">Create your first construction project. You can add more later.</p>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Project name</span>
                  <input name="projectName" value={form.projectName} onChange={(e) => updateField("projectName", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="Bole Skyview Tower" required />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Project type</span>
                  <select name="projectType" value={form.projectType} onChange={(e) => updateField("projectType", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green">
                    <option>Building</option>
                    <option>Road</option>
                    <option>Bridge</option>
                    <option>Infrastructure</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Location</span>
                  <input name="location" autoComplete="address-level2" value={form.location} onChange={(e) => updateField("location", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="Addis Ababa" required />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Contract value (ETB)</span>
                  <input name="contractValue" type="number" min="0" step="1" value={form.contractValue} onChange={(e) => updateField("contractValue", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="1,800,000" required />
                </label>
              </div>
            )}

            {error && (
              <p role="alert" className="mt-4 rounded-md border border-brand-red-100 bg-brand-red-50 px-3 py-2 text-xs text-brand-red-700">
                {error}
              </p>
            )}

            <div className="mt-5 flex gap-2">
              {step > 1 && (
                <button type="button" onClick={() => { setError(""); setStep((current) => current - 1); }} className="flex-1 rounded-md border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                  Back
                </button>
              )}
              <button
                type="submit"
                disabled={loading}
                className="flex-1 rounded-md bg-brand-green px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-green-500 disabled:opacity-60"
              >
                {loading ? "Creating…" : step < 3 ? "Continue" : "Create Account"}
              </button>
            </div>
          </form>

          <p className="mt-4 text-center text-xs text-slate-500">
            Already have an account?{" "}
            <button type="button" onClick={() => router.push("/login")} className="font-semibold text-brand-green">
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
