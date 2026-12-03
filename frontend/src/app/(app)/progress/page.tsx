"use client";

import { useState, type FormEvent } from "react";
import { useDemoWorkspace } from "@/lib/demo-workspace";

export default function ProgressPage() {
  const { workspace, addProgressMeasurement } = useDemoWorkspace();
  const [message, setMessage] = useState("");
  const overMeasurements = workspace.progressItems.filter((item) => item.cumulative > item.contractQty);

  function submitMeasurement(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    try {
      addProgressMeasurement(String(data.get("itemNo")), Number(data.get("quantity")));
      setMessage("Measurement recorded and added to the demo approvals inbox.");
      form.reset();
    } catch (reason) {
      setMessage(reason instanceof Error ? reason.message : "The measurement could not be recorded.");
    }
  }

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900">Site Progress Measurement</h1>
        <p className="mt-1 text-xs text-slate-500">Bole Skyview Tower · Quantity measured against BOQ items</p>
      </div>

      <form onSubmit={submitMeasurement} className="card grid gap-3 p-4 sm:grid-cols-[minmax(0,1fr)_180px_auto] sm:items-end">
        <label className="block space-y-1">
          <span className="label">BOQ item</span>
          <select className="input" name="itemNo" required>
            {workspace.progressItems.map((item) => (
              <option key={item.itemNo} value={item.itemNo}>
                {item.itemNo} · {item.description} ({item.unit}, {item.contractQty} contract)
              </option>
            ))}
          </select>
        </label>
        <label className="block space-y-1">
          <span className="label">Quantity measured</span>
          <input className="input" name="quantity" type="number" min="0.001" step="0.001" required />
        </label>
        <button type="submit" className="btn btn-primary">Submit measurement</button>
        {message && <p role="status" className="text-sm text-slate-600 sm:col-span-3">{message}</p>}
      </form>

      <div className="overflow-x-auto rounded-lg">
        <div className="tbl min-w-[920px]">
          <table className="w-full">
            <thead>
              <tr><th>BOQ item</th><th>Description</th><th>Unit</th><th className="text-right">Contract qty</th><th className="text-right">Previous</th><th className="text-right">This period</th><th className="text-right">Cumulative</th><th className="text-right">Complete</th><th>Status</th></tr>
            </thead>
            <tbody>
              {workspace.progressItems.map((item) => (
                <tr key={item.itemNo} className={item.status === "Over-measurement" ? "bg-brand-red-50" : ""}>
                  <td className="font-mono text-xs text-slate-500">{item.itemNo}</td>
                  <td className={item.status === "Over-measurement" ? "font-bold text-brand-red-700" : ""}>{item.description}</td>
                  <td>{item.unit}</td>
                  <td className="num">{item.contractQty}</td>
                  <td className="num">{item.cumulative - item.thisPeriod}</td>
                  <td className="num font-semibold text-brand-green-700">{item.thisPeriod}</td>
                  <td className={`num font-bold ${item.pctComplete > 100 ? "text-brand-red-700" : ""}`}>{item.cumulative}</td>
                  <td className={`num font-bold ${item.pctComplete > 100 ? "text-brand-red-700" : ""}`}>{item.pctComplete}%</td>
                  <td><span className={`badge ${item.status === "Approved" ? "badge-active" : item.status === "Over-measurement" ? "badge-rejected" : "badge-pending"}`}>{item.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {overMeasurements.length > 0 && (
        <div className="rounded-md border-l-2 border-brand-red bg-brand-red-50 px-3 py-2 text-sm text-brand-red-700">
          <div className="font-bold">Over-measurement needs authorization</div>
          <ul className="mt-1 list-inside list-disc text-slate-700">
            {overMeasurements.map((item) => (
              <li key={item.itemNo}>{item.itemNo}: {item.cumulative} {item.unit} exceeds contract quantity {item.contractQty} by {item.cumulative - item.contractQty}.</li>
            ))}
          </ul>
          <p className="mt-1 text-xs text-slate-600">These quantities are flagged and cannot be approved as contract work until a variation is authorized.</p>
        </div>
      )}
      <p className="text-xs text-slate-500">Measurements are saved in the browser demo. Supporting evidence uploads and server-side variation authorization are not connected.</p>
    </div>
  );
}
