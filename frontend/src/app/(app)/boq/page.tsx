"use client";

import { useMemo, useState, type FormEvent } from "react";
import { formatNumber } from "@/lib/utils";
import { useDemoWorkspace } from "@/lib/demo-workspace";

export default function BoqPage() {
  const { workspace, addBoqItem } = useDemoWorkspace();
  const [activeSectionId, setActiveSectionId] = useState("s3");
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState("");
  const activeSection = workspace.boqSections.find((section) => section.id === activeSectionId) ?? workspace.boqSections[0];
  const visibleTotal = useMemo(
    () => workspace.boqSections.reduce((sum, section) => sum + section.total, 0),
    [workspace.boqSections],
  );
  const allItems = workspace.boqSections.reduce((count, section) => count + section.items.length, 0);

  function submitItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const qty = Number(values.get("quantity"));
    const rate = Number(values.get("rate"));
    const description = String(values.get("description")).trim();
    const unit = String(values.get("unit")).trim();
    if (!description || !unit || !Number.isFinite(qty) || qty <= 0 || !Number.isFinite(rate) || rate < 0) {
      setMessage("Enter a description, unit, quantity greater than zero, and valid non-negative unit rate.");
      return;
    }

    addBoqItem(activeSection.id, {
      description,
      unit,
      qty,
      rate,
    });
    form.reset();
    setMessage("BOQ line item added to the current demo revision.");
    setShowForm(false);
  }

  function exportCsv() {
    const rows = [
      ["Section", "Item number", "Description", "Unit", "Quantity", "Unit rate", "Total"],
      ...workspace.boqSections.flatMap((section) =>
        section.items.map((item) => [
          section.name,
          item.itemNo,
          item.description,
          item.unit,
          String(item.qty),
          String(item.rate),
          String(item.total),
        ]),
      ),
    ];
    const csv = rows.map((row) => row.map((field) => `"${field.replaceAll('"', '""')}"`).join(",")).join("\r\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "simbatech-boq-demo.csv";
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900">Bill of Quantities</h1>
          <p className="mt-1 text-xs text-slate-500">Bole Skyview Tower · {allItems} visible line items · Demo revision</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge badge-active">Sample approved v3</span>
          <button type="button" onClick={exportCsv} className="btn btn-secondary">Export CSV</button>
          <button type="button" onClick={() => { setShowForm((open) => !open); setMessage(""); }} className="btn btn-primary">
            {showForm ? "Close form" : "+ Add line item"}
          </button>
        </div>
      </div>

      {message && <p role="status" className="rounded-md bg-brand-green-50 px-3 py-2 text-sm text-brand-green-700">{message}</p>}

      {showForm && (
        <form onSubmit={submitItem} className="card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="block space-y-1 sm:col-span-2"><span className="label">Description</span><input className="input" name="description" required maxLength={200} placeholder="Describe the work item" /></label>
          <label className="block space-y-1"><span className="label">Unit</span><input className="input" name="unit" required maxLength={20} placeholder="m³, kg, pcs" /></label>
          <label className="block space-y-1"><span className="label">Quantity</span><input className="input" name="quantity" type="number" min="0.001" step="0.001" required /></label>
          <label className="block space-y-1"><span className="label">Unit rate (ETB)</span><input className="input" name="rate" type="number" min="0" step="0.01" required /></label>
          <p className="self-end text-xs text-slate-500">Line total is calculated as quantity × unit rate.</p>
          <div className="flex gap-2 sm:col-span-2 lg:col-span-4">
            <button type="submit" className="btn btn-primary">Add line item</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      <div className="grid gap-3 xl:grid-cols-[190px_minmax(0,1fr)_210px]">
        <aside className="card p-3">
          <h2 className="card-title mb-2">BOQ sections</h2>
          <div className="flex gap-1 overflow-x-auto xl:flex-col">
            {workspace.boqSections.map((section) => (
              <button
                type="button"
                key={section.id}
                onClick={() => setActiveSectionId(section.id)}
                aria-pressed={section.id === activeSection.id}
                className={`min-w-max rounded-md px-2.5 py-2 text-left text-xs ${
                  section.id === activeSection.id ? "bg-brand-green-50 font-bold text-brand-green-700" : "text-slate-600 hover:bg-slate-50"
                }`}
              >
                {section.name}
                <span className="ml-1 text-[10px] text-slate-400">({section.items.length})</span>
              </button>
            ))}
          </div>
        </aside>

        <div className="overflow-x-auto rounded-lg">
          <div className="tbl min-w-[690px]">
            <table className="w-full">
              <thead>
                <tr><th>Item no.</th><th>Description</th><th className="text-right">Unit</th><th className="text-right">Quantity</th><th className="text-right">Rate (ETB)</th><th className="text-right">Total (ETB)</th></tr>
              </thead>
              <tbody>
                <tr className="bg-brand-green-50 font-bold text-slate-900">
                  <td></td><td>{activeSection.name}</td><td></td><td></td><td></td><td className="num">{formatNumber(activeSection.total)}</td>
                </tr>
                {activeSection.items.map((item) => (
                  <tr key={item.id}>
                    <td className="font-mono text-xs text-slate-500">{item.itemNo}</td>
                    <td>{item.description}</td>
                    <td className="num">{item.unit}</td>
                    <td className="num">{formatNumber(item.qty)}</td>
                    <td className="num">{formatNumber(item.rate)}</td>
                    <td className="num font-bold text-slate-900">{formatNumber(item.total)}</td>
                  </tr>
                ))}
                {activeSection.items.length === 0 && (
                  <tr><td colSpan={6} className="py-8 text-center text-sm text-slate-500">No visible line items in this section yet. Add one to start building the BOQ.</td></tr>
                )}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold text-slate-900">
                  <td></td><td>Section total</td><td></td><td></td><td></td><td className="num">{formatNumber(activeSection.total)}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <aside className="rounded-lg bg-slate-900 p-4 text-white">
          <h2 className="card-title text-white/70">Demo BOQ summary</h2>
          <div className="mt-4 border-b border-white/10 pb-3">
            <div className="text-xs text-white/60">Visible section totals</div>
            <div className="mt-1 font-mono text-lg font-bold">{formatNumber(visibleTotal)} ETB</div>
          </div>
          <div className="mt-3 border-b border-white/10 pb-3">
            <div className="text-xs text-white/60">Sections shown</div>
            <div className="mt-1 font-mono text-base font-bold">{workspace.boqSections.length}</div>
          </div>
          <div className="mt-3">
            <div className="text-xs text-white/60">Line items shown</div>
            <div className="mt-1 font-mono text-base font-bold">{allItems}</div>
          </div>
          <p className="mt-4 text-[11px] leading-5 text-white/50">
            Demo edits are saved in this browser. BOQ approvals, revision history and Excel import require the backend workflow.
          </p>
        </aside>
      </div>
    </div>
  );
}
