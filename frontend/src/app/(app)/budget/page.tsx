"use client";

import { useMemo, useState, type FormEvent } from "react";
import { formatNumber } from "@/lib/utils";
import { useDemoWorkspace } from "@/lib/demo-workspace";

export default function BudgetPage() {
  const { workspace, requestBudgetRevision } = useDemoWorkspace();
  const [showRevisionForm, setShowRevisionForm] = useState(false);
  const [message, setMessage] = useState("");

  const totals = useMemo(
    () => workspace.budgetRows.reduce(
      (acc, row) => ({
        original: acc.original + row.original,
        approved: acc.approved + row.approved,
        committed: acc.committed + row.committed,
        actual: acc.actual + row.actual,
        remaining: acc.remaining + row.remaining,
        forecast: acc.forecast + row.forecast,
      }),
      { original: 0, approved: 0, committed: 0, actual: 0, remaining: 0, forecast: 0 },
    ),
    [workspace.budgetRows],
  );

  function submitRevision(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const amount = Number(values.get("amount"));
    if (!Number.isFinite(amount) || amount < 0) {
      setMessage("Enter an approved budget amount of zero or more.");
      return;
    }
    requestBudgetRevision(
      String(values.get("category")),
      amount,
      String(values.get("reason")).trim(),
    );
    setMessage("Revision submitted to the demo approvals inbox. The approved budget is unchanged until approval.");
    setShowRevisionForm(false);
    form.reset();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900">Project Budget</h1>
          <p className="mt-1 text-xs text-slate-500">Bole Skyview Tower · Original, approved, committed and actual costs</p>
        </div>
        <button type="button" onClick={() => setShowRevisionForm((open) => !open)} className="btn btn-primary self-start sm:self-auto">
          {showRevisionForm ? "Close form" : "Submit budget revision"}
        </button>
      </div>

      {message && <p role="status" className="rounded-md bg-brand-green-50 px-3 py-2 text-sm text-brand-green-700">{message}</p>}

      {showRevisionForm && (
        <form onSubmit={submitRevision} className="card grid gap-3 p-4 sm:grid-cols-3">
          <div className="sm:col-span-3">
            <h2 className="font-display font-bold text-slate-900">Request a revised category budget</h2>
            <p className="mt-1 text-xs text-slate-500">The requested figure becomes approved only after an authorized reviewer approves it.</p>
          </div>
          <label className="block space-y-1">
            <span className="label">Cost category</span>
            <select className="input" name="category" required>
              {workspace.budgetRows.map((row) => <option key={row.category}>{row.category}</option>)}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="label">Requested approved budget (ETB)</span>
            <input className="input" name="amount" type="number" min="0" step="0.01" required />
          </label>
          <label className="block space-y-1">
            <span className="label">Reason for revision</span>
            <input className="input" name="reason" maxLength={180} required placeholder="Explain the change" />
          </label>
          <div className="flex gap-2 sm:col-span-3">
            <button type="submit" className="btn btn-primary">Submit for approval</button>
            <button type="button" onClick={() => setShowRevisionForm(false)} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      <div className="overflow-x-auto rounded-lg">
        <div className="tbl min-w-[790px]">
          <table className="w-full">
            <thead>
              <tr><th>Cost category</th><th className="text-right">Original</th><th className="text-right">Approved</th><th className="text-right">Committed</th><th className="text-right">Actual</th><th className="text-right">Remaining</th><th className="text-right">Forecast</th></tr>
            </thead>
            <tbody>
              {workspace.budgetRows.map((row) => (
                <tr key={row.category}>
                  <td className="font-bold text-slate-900">{row.category}</td>
                  <td className="num text-slate-500">{formatNumber(row.original)}</td>
                  <td className="num">{formatNumber(row.approved)}</td>
                  <td className="num">{formatNumber(row.committed)}</td>
                  <td className={`num font-semibold ${row.actual > row.approved ? "text-brand-red-700" : ""}`}>{formatNumber(row.actual)}</td>
                  <td className={`num font-semibold ${row.remaining < 0 ? "text-brand-red-700" : "text-brand-green-700"}`}>{formatNumber(row.remaining)}</td>
                  <td className="num">{formatNumber(row.forecast)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold text-slate-900">
                <td>TOTAL (ETB)</td><td className="num">{formatNumber(totals.original)}</td><td className="num">{formatNumber(totals.approved)}</td><td className="num">{formatNumber(totals.committed)}</td><td className="num">{formatNumber(totals.actual)}</td><td className="num">{formatNumber(totals.remaining)}</td><td className="num">{formatNumber(totals.forecast)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        {workspace.budgetRows.filter((row) => row.actual > row.approved).map((row) => (
          <div key={row.category} className="rounded-md border-l-2 border-brand-red bg-brand-red-50 px-3 py-2 text-sm text-brand-red-700">
            <div className="font-bold">Budget overrun: {row.category}</div>
            <div className="mt-0.5 text-slate-600">
              Actual ETB {formatNumber(row.actual)} exceeds approved ETB {formatNumber(row.approved)} by ETB {formatNumber(row.actual - row.approved)}.
            </div>
          </div>
        ))}
        {workspace.budgetRows.every((row) => row.actual <= row.approved) && (
          <div className="rounded-md border-l-2 border-brand-green bg-brand-green-50 px-3 py-2 text-sm text-brand-green-700">
            <div className="font-bold">All categories are within approved budget.</div>
          </div>
        )}
      </div>
      <p className="text-xs text-slate-500">Budget changes are simulated and stored locally. Approval policies and financial posting require the backend.</p>
    </div>
  );
}
