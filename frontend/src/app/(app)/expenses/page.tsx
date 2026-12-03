"use client";

import { useMemo, useState, type FormEvent } from "react";
import { formatNumber } from "@/lib/utils";
import { useDemoWorkspace } from "@/lib/demo-workspace";

export default function ExpensesPage() {
  const { workspace, addExpense } = useDemoWorkspace();
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");

  const totals = useMemo(() => ({
    total: workspace.expenses.reduce((sum, expense) => sum + expense.amount, 0),
    approved: workspace.expenses.filter((expense) => expense.status === "Approved").reduce((sum, expense) => sum + expense.amount, 0),
    pending: workspace.expenses.filter((expense) => expense.status === "Pending").reduce((sum, expense) => sum + expense.amount, 0),
  }), [workspace.expenses]);

  function submitExpense(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const amount = Number(data.get("amount"));
    if (!Number.isFinite(amount) || amount <= 0) {
      setMessage("Enter an expense amount greater than zero.");
      return;
    }
    addExpense({
      description: String(data.get("description")).trim(),
      category: String(data.get("category")),
      amount,
      date: String(data.get("date")),
      payee: String(data.get("payee")).trim(),
    });
    form.reset();
    setShowForm(false);
    setMessage("Expense recorded as pending and sent to the demo approvals inbox.");
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900">Project Expenses</h1>
          <p className="mt-1 text-xs text-slate-500">Bole Skyview Tower · {workspace.expenses.length} expenses recorded</p>
        </div>
        <button type="button" onClick={() => setShowForm((open) => !open)} className="btn btn-primary self-start sm:self-auto">
          {showForm ? "Close form" : "+ Record expense"}
        </button>
      </div>
      {message && <p role="status" className="rounded-md bg-brand-green-50 px-3 py-2 text-sm text-brand-green-700">{message}</p>}

      {showForm && (
        <form onSubmit={submitExpense} className="card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className="font-display font-bold text-slate-900">Record project expense</h2>
            <p className="mt-1 text-xs text-slate-500">New expenses remain pending until an approver reviews them.</p>
          </div>
          <Field label="Description"><input className="input" name="description" required maxLength={140} placeholder="What was purchased or paid for?" /></Field>
          <Field label="Cost category">
            <select className="input" name="category" required>
              {["Materials", "Labor", "Equipment", "Subcontracting", "Transportation", "Site Overhead", "Admin Overhead"].map((category) => <option key={category}>{category}</option>)}
            </select>
          </Field>
          <Field label="Amount (ETB)"><input className="input" name="amount" type="number" min="0.01" step="0.01" required /></Field>
          <Field label="Date"><input className="input" name="date" type="date" required defaultValue={new Date().toISOString().slice(0, 10)} /></Field>
          <Field label="Payee"><input className="input" name="payee" required maxLength={120} placeholder="Supplier or recipient" /></Field>
          <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
            <button type="submit" className="btn btn-primary">Submit for approval</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid gap-3 sm:grid-cols-3">
        <KpiCard label="Total recorded" value={`ETB ${formatNumber(totals.total)}`} />
        <KpiCard label="Approved" value={`ETB ${formatNumber(totals.approved)}`} />
        <KpiCard label="Pending approval" value={`ETB ${formatNumber(totals.pending)}`} />
      </div>

      <div className="overflow-x-auto rounded-lg">
        <div className="tbl min-w-[720px]">
          <table className="w-full">
            <thead><tr><th>Reference</th><th>Description</th><th>Category</th><th className="text-right">Amount (ETB)</th><th>Date</th><th>Payee</th><th>Status</th></tr></thead>
            <tbody>
              {workspace.expenses.map((expense) => (
                <tr key={expense.ref}>
                  <td className="font-mono text-xs text-slate-500">{expense.ref}</td>
                  <td className="font-bold text-slate-900">{expense.description}</td>
                  <td>{expense.category}</td>
                  <td className="num font-bold">{formatNumber(expense.amount)}</td>
                  <td>{expense.date}</td>
                  <td>{expense.payee}</td>
                  <td><span className={`badge ${expense.status === "Approved" ? "badge-active" : expense.status === "Pending" ? "badge-pending" : "badge-rejected"}`}>{expense.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-xs text-slate-500">Approving a newly submitted expense updates demo actuals. Backend accounting integration and audit records are not configured.</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block space-y-1"><span className="label">{label}</span>{children}</label>;
}

function KpiCard({ label, value }: { label: string; value: string }) {
  return <div className="card p-4"><div className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</div><div className="mt-2 font-display text-lg font-extrabold text-slate-900">{value}</div></div>;
}
