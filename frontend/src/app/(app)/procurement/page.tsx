"use client";

import { useState, type FormEvent } from "react";
import { useDemoWorkspace } from "@/lib/demo-workspace";
import { rfqItems } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export default function ProcurementPage() {
  const { workspace, createMaterialRequest } = useDemoWorkspace();
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [message, setMessage] = useState("");

  function submitMaterialRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const quantity = Number(data.get("quantity"));
    if (!Number.isFinite(quantity) || quantity <= 0) {
      setMessage("Enter a quantity greater than zero.");
      return;
    }
    createMaterialRequest({
      project: String(data.get("project")),
      material: String(data.get("material")).trim(),
      quantity,
      unit: String(data.get("unit")).trim(),
      requiredDate: String(data.get("requiredDate")),
      reason: String(data.get("reason")).trim(),
    });
    form.reset();
    setShowRequestForm(false);
    setMessage("Material request submitted to the demo approvals inbox.");
  }

  return (
    <div className="space-y-4">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900">Procurement</h1>
          <p className="mt-1 text-xs text-slate-500">Material requests, suppliers and purchase workflows</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setShowRequestForm((open) => !open)} className="btn btn-primary">
            {showRequestForm ? "Close request" : "+ Material request"}
          </button>
        </div>
      </div>

      {message && <p role="status" className="rounded-md bg-brand-green-50 px-3 py-2 text-sm text-brand-green-700">{message}</p>}

      {showRequestForm && (
        <form onSubmit={submitMaterialRequest} className="card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className="font-display font-bold text-slate-900">Request materials</h2>
            <p className="mt-1 text-xs text-slate-500">Requests need approval before they can be procured or issued.</p>
          </div>
          <label className="block space-y-1">
            <span className="label">Project</span>
            <select className="input" name="project" required>
              {workspace.projects.map((project) => <option key={project.id}>{project.name}</option>)}
            </select>
          </label>
          <label className="block space-y-1"><span className="label">Requested material</span><input className="input" name="material" required maxLength={120} placeholder="Material name or specification" /></label>
          <label className="block space-y-1"><span className="label">Quantity</span><input className="input" name="quantity" type="number" min="0.001" step="0.001" required /></label>
          <label className="block space-y-1"><span className="label">Unit</span><input className="input" name="unit" required maxLength={20} placeholder="bag, kg, m³" /></label>
          <label className="block space-y-1"><span className="label">Required by</span><input className="input" name="requiredDate" type="date" required /></label>
          <label className="block space-y-1"><span className="label">Reason / work package</span><input className="input" name="reason" required maxLength={180} placeholder="Why is this material needed?" /></label>
          <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
            <button type="submit" className="btn btn-primary">Submit request for approval</button>
            <button type="button" onClick={() => setShowRequestForm(false)} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      <section>
        <h2 className="mb-2 text-sm font-bold text-slate-800">Material requests · {workspace.materialRequests.length}</h2>
        <div className="overflow-x-auto rounded-lg">
        <div className="tbl min-w-[690px]">
        <table className="w-full">
          <thead>
            <tr><th>Reference</th><th>Material</th><th>Project</th><th className="text-right">Qty</th><th>Required date</th><th>Status</th></tr>
          </thead>
          <tbody>
            {workspace.materialRequests.map((request) => (
              <tr key={request.id}>
                <td className="font-mono text-xs text-slate-500">{request.ref}</td>
                <td className="font-bold text-slate-900">{request.material}<div className="text-xs font-normal text-slate-500">{request.reason}</div></td>
                <td>{request.project}</td><td className="num">{formatNumber(request.quantity)} {request.unit}</td><td>{request.requiredDate}</td>
                <td><span className={`badge ${request.status === "Approved" ? "badge-active" : request.status === "Rejected" ? "badge-rejected" : request.status === "Returned" ? "badge-hold" : "badge-pending"}`}>{request.status}</span></td>
              </tr>
            ))}
            {workspace.materialRequests.length === 0 && <tr><td colSpan={6} className="py-6 text-center text-sm text-slate-500">No new material requests. Requests you submit will appear here.</td></tr>}
          </tbody>
        </table>
      </div>
      </div>
      </section>

      <section>
        <div className="mb-2 flex items-center justify-between">
          <div><h2 className="text-sm font-bold text-slate-800">Sample RFQ comparison</h2><p className="text-xs text-slate-500">Read-only sample data; supplier quotation workflow is not connected.</p></div>
          <span className="badge badge-pending">Sample · Under review</span>
        </div>
        <div className="overflow-x-auto rounded-lg">
        <div className="tbl min-w-[690px]">
          <table className="w-full">
            <thead>
              <tr><th>Item / Supplier</th><th className="text-right">National Cement</th><th className="text-right">Messebo</th><th className="text-right">Derba</th><th className="text-right">Habesha</th></tr>
            </thead>
            <tbody>{rfqItems.map((item, idx) => <ItemGroup key={idx} item={item} />)}</tbody>
          </table>
        </div>
        </div>
      </section>

      {/* Recommendations */}
      <div className="grid gap-3 md:grid-cols-3">
        {rfqItems.map((item, idx) => {
          const best = item.suppliers.find((s) => s.isBest);
          if (!best || best.total === 0) return null;
          return (
            <div key={idx} className="card border-brand-green bg-brand-green-50 p-2.5">
              <div className="text-[8px] font-bold uppercase tracking-wider text-brand-green-700">
                Recommended · Item {idx + 1}
              </div>
              <div className="mt-1 font-display text-sm font-extrabold text-slate-900">
                {best.name} · ETB {formatNumber(best.total)}
              </div>
              <div className="text-[9.5px] text-slate-700">
                {best.deliveryDays} days delivery · Best price
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ItemGroup({ item }: { item: typeof rfqItems[0] }) {
  return (
    <>
      <tr className="bg-slate-50 font-bold text-slate-900">
        <td colSpan={5}>{item.description}</td>
      </tr>
      <tr>
        <td className="pl-4 text-[8.5px] text-slate-500">Unit price (ETB)</td>
        {item.suppliers.map((s, i) => (
          <td key={i} className={`num tnum ${s.isBest ? "bg-brand-green-50 font-bold text-brand-green-700" : ""}`}>
            {s.unitPrice > 0 ? formatNumber(s.unitPrice) : "—"}
            {s.isBest && " ✓"}
          </td>
        ))}
      </tr>
      <tr>
        <td className="pl-4 text-[8.5px] text-slate-500">Delivery (days)</td>
        {item.suppliers.map((s, i) => (
          <td key={i} className={`num ${s.isBest ? "bg-brand-green-50 font-bold text-brand-green-700" : ""}`}>
            {s.deliveryDays > 0 ? s.deliveryDays : "—"}
          </td>
        ))}
      </tr>
      <tr>
        <td className="pl-4 text-[8.5px] text-slate-500">Total (ETB)</td>
        {item.suppliers.map((s, i) => (
          <td key={i} className={`num tnum ${s.isBest ? "bg-brand-green-50 font-bold text-brand-green-700" : ""}`}>
            {s.total > 0 ? formatNumber(s.total) : "—"}
            {s.isBest && " ✓"}
          </td>
        ))}
      </tr>
    </>
  );
}
