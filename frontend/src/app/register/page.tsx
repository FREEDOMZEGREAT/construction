"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveDemoOnboarding } from "@/lib/demo-auth";

export default function RegisterPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    companyName: "",
    businessEmail: "",
    businessPhone: "",
    businessAddress: "",
    website: "",
    logoFileName: "",
    country: "Ethiopia",
    fullName: "",
    adminEmail: "",
    username: "",
    password: "",
    confirmPassword: "",
    projectName: "",
    projectType: "Building",
    projectDescription: "",
    client: "",
    location: "",
    contractReference: "",
    contractValue: "",
    currency: "ETB",
    startDate: "",
    plannedFinish: "",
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
      if (!/^[A-Za-z0-9._-]{3,64}$/.test(form.username)) {
        setError("Username must be 3–64 characters and use letters, numbers, dots, underscores or hyphens.");
        return;
      }
    }
    if (step === 3) {
      const contractValue = Number(form.contractValue);
      if (!Number.isFinite(contractValue) || contractValue < 0) {
        setError("Enter a valid contract amount of zero or more.");
        return;
      }
      if (form.startDate && form.plannedFinish && form.plannedFinish < form.startDate) {
        setError("Planned completion must be on or after the project start date.");
        return;
      }
    }
    if (step < 3) {
      setStep((current) => current + 1);
      return;
    }
    setLoading(true);
    try {
      saveDemoOnboarding({
        organization: {
          name: form.companyName.trim(),
          email: form.businessEmail.trim().toLowerCase(),
          phone: form.businessPhone.trim(),
          address: form.businessAddress.trim(),
          website: form.website.trim(),
          country: form.country,
          logoFileName: form.logoFileName,
        },
        owner: {
          name: form.fullName.trim(),
          email: form.adminEmail.trim().toLowerCase(),
          username: form.username.trim(),
        },
        firstProject: {
          name: form.projectName.trim(),
          reference: `PRJ-${new Date().getFullYear()}-${crypto.randomUUID().slice(0, 6).toUpperCase()}`,
          type: form.projectType,
          description: form.projectDescription.trim(),
          client: form.client.trim(),
          location: form.location.trim(),
          contractReference: form.contractReference.trim(),
          contractValue: Number(form.contractValue),
          currency: form.currency,
          startDate: form.startDate,
          plannedFinish: form.plannedFinish,
        },
        completedAt: new Date().toISOString(),
      });
      router.push("/onboarding-complete");
    } catch (reason) {
      console.error("Unable to save browser demo onboarding.", reason);
      setError("Your demo onboarding could not be saved in this browser. Check storage and try again.");
      setLoading(false);
    }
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
                  <span className="text-xs font-semibold text-slate-700">Business phone</span>
                  <input name="businessPhone" type="tel" autoComplete="tel" value={form.businessPhone} onChange={(e) => updateField("businessPhone", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="+251 ..." required />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Business address</span>
                  <input name="businessAddress" autoComplete="street-address" value={form.businessAddress} onChange={(e) => updateField("businessAddress", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="City, region" required />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Website (optional)</span>
                  <input name="website" type="url" autoComplete="url" value={form.website} onChange={(e) => updateField("website", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="https://example.com" />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Company logo (optional)</span>
                  <input name="logo" type="file" accept="image/png,image/jpeg,image/svg+xml" onChange={(e) => updateField("logoFileName", e.target.files?.[0]?.name ?? "")} className="mt-1 block w-full text-xs text-slate-600 file:mr-3 file:rounded-md file:border-0 file:bg-slate-100 file:px-3 file:py-2 file:text-xs file:font-semibold" />
                  <span className="mt-1 block text-[10px] text-slate-500">Demo stores the filename only; image upload needs backend storage.</span>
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
                  <span className="text-xs font-semibold text-slate-700">Username</span>
                  <input name="username" autoComplete="username" minLength={3} maxLength={64} pattern="[A-Za-z0-9._-]{3,64}" value={form.username} onChange={(e) => updateField("username", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="selam.tadesse" required />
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
                <p className="rounded-md bg-slate-50 px-3 py-2 text-xs text-slate-600">A unique project reference is generated automatically.</p>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Project name</span>
                  <input name="projectName" value={form.projectName} onChange={(e) => updateField("projectName", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="Bole Skyview Tower" required />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Client / employer</span>
                  <input name="client" value={form.client} onChange={(e) => updateField("client", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="Client organization" />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Project description</span>
                  <textarea name="projectDescription" maxLength={1000} value={form.projectDescription} onChange={(e) => updateField("projectDescription", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" rows={3} placeholder="Brief scope and objectives" />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Project type</span>
                  <select name="projectType" value={form.projectType} onChange={(e) => updateField("projectType", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green">
                    <option>Building</option>
                    <option>Road</option>
                    <option>Bridge</option>
                    <option>Infrastructure</option>
                    <option>Other</option>
                  </select>
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Location</span>
                  <input name="location" autoComplete="address-level2" value={form.location} onChange={(e) => updateField("location", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="Addis Ababa" required />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-slate-700">Contract reference</span>
                  <input name="contractReference" maxLength={100} value={form.contractReference} onChange={(e) => updateField("contractReference", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="Optional contract reference" />
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700">Currency</span>
                    <select name="currency" value={form.currency} onChange={(e) => updateField("currency", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green">
                      <option value="ETB">ETB</option><option value="USD">USD</option><option value="KES">KES</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700">Contract amount</span>
                    <input name="contractValue" type="number" min="0" step="0.01" value={form.contractValue} onChange={(e) => updateField("contractValue", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/15" placeholder="1,800,000" required />
                  </label>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700">Start date</span>
                    <input name="startDate" type="date" value={form.startDate} onChange={(e) => updateField("startDate", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green" />
                  </label>
                  <label className="block">
                    <span className="text-xs font-semibold text-slate-700">Planned completion</span>
                    <input name="plannedFinish" type="date" min={form.startDate || undefined} value={form.plannedFinish} onChange={(e) => updateField("plannedFinish", e.target.value)} className="mt-1 w-full rounded-md border border-slate-300 px-3 py-2 text-sm outline-none focus:border-brand-green" />
                  </label>
                </div>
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
