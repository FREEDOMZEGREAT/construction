"use client";

import { useMemo, useState, type FormEvent } from "react";
import { formatNumber } from "@/lib/utils";
import { useDemoWorkspace } from "@/lib/demo-workspace";

export default function MaterialsPage() {
  const { workspace, receiveMaterial, issueMaterial } = useDemoWorkspace();
  const [movementType, setMovementType] = useState<"Receipt" | "Issue">("Receipt");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const totalValue = useMemo(
    () => workspace.warehouseItems.reduce((sum, item) => sum + item.value, 0),
    [workspace.warehouseItems],
  );
  const critical = workspace.warehouseItems.filter((item) => item.status === "Critical").length;
  const low = workspace.warehouseItems.filter((item) => item.status === "Low").length;

  function submitMovement(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const code = String(data.get("material"));
    const quantity = Number(data.get("quantity"));
    const project = String(data.get("project")).trim();
    setError("");
    setMessage("");
    try {
      if (movementType === "Receipt") receiveMaterial(code, quantity, project);
      else issueMaterial(code, quantity, project);
      setMessage(`${movementType} recorded. The demo stock balance and movement history have been updated.`);
      form.reset();
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "The stock movement could not be recorded.");
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900">Materials & warehouse</h1>
          <p className="mt-1 text-xs text-slate-500">Kaliti Main Warehouse · {workspace.warehouseItems.length} tracked materials · {critical} critical · {low} low stock</p>
        </div>
        <p className="text-sm font-bold text-slate-700">Stock value: ETB {formatNumber(totalValue)}</p>
      </div>

      <form onSubmit={submitMovement} className="card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-4">
          <h2 className="font-display font-bold text-slate-900">Record a stock movement</h2>
          <p className="mt-1 text-xs text-slate-500">Receipts increase stock. Issues are blocked when available stock is insufficient.</p>
        </div>
        <label className="block space-y-1">
          <span className="label">Movement</span>
          <select className="input" value={movementType} onChange={(event) => setMovementType(event.target.value === "Issue" ? "Issue" : "Receipt")}>
            <option value="Receipt">Receipt</option>
            <option value="Issue">Issue to project</option>
          </select>
        </label>
        <label className="block space-y-1">
          <span className="label">Material</span>
          <select className="input" name="material" required>
            {workspace.warehouseItems.map((item) => (
              <option key={item.code} value={item.code}>{item.name} · {formatNumber(item.available)} {item.unit}</option>
            ))}
          </select>
        </label>
        <label className="block space-y-1">
          <span className="label">Quantity</span>
          <input className="input" type="number" name="quantity" min="0.001" step="0.001" required />
        </label>
        <label className="block space-y-1">
          <span className="label">Project / destination</span>
          <select className="input" name="project" required>
            {workspace.projects.map((project) => <option key={project.id}>{project.name}</option>)}
          </select>
        </label>
        <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-4">
          <button type="submit" className="btn btn-primary">Record {movementType.toLowerCase()}</button>
          {error && <span role="alert" className="text-sm text-brand-red-700">{error}</span>}
          {message && <span role="status" className="text-sm text-brand-green-700">{message}</span>}
        </div>
      </form>

      <div className="overflow-x-auto rounded-lg">
        <div className="tbl min-w-[790px]">
          <table className="w-full">
            <thead>
              <tr><th>Material</th><th>Code</th><th>Unit</th><th className="text-right">Available</th><th className="text-right">Reserved</th><th className="text-right">Minimum</th><th className="text-right">Value (ETB)</th><th>Status</th></tr>
            </thead>
            <tbody>
              {workspace.warehouseItems.map((item) => (
                <tr key={item.code}>
                  <td className="font-bold text-slate-900">{item.name}</td>
                  <td className="font-mono text-xs text-slate-500">{item.code}</td>
                  <td>{item.unit}</td>
                  <td className={`num font-bold ${item.status === "Critical" ? "text-brand-red-700" : item.status === "Low" ? "text-brand-amber-700" : ""}`}>{formatNumber(item.available)}</td>
                  <td className="num">{formatNumber(item.reserved)}</td>
                  <td className="num">{formatNumber(item.minimum)}</td>
                  <td className="num">{formatNumber(item.value)}</td>
                  <td><span className={`badge ${item.status === "Critical" ? "badge-rejected" : item.status === "Low" ? "badge-pending" : "badge-active"}`}>{item.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div>
        <h2 className="mb-2 text-sm font-bold text-slate-800">Stock movement history</h2>
        <div className="overflow-x-auto rounded-lg">
          <div className="tbl min-w-[560px]">
            <table className="w-full">
              <thead><tr><th>Date</th><th>Type</th><th>Material</th><th>Project / destination</th><th className="text-right">Quantity</th></tr></thead>
              <tbody>
                {workspace.stockMovements.map((movement) => (
                  <tr key={movement.id}>
                    <td>{movement.date}</td>
                    <td><span className={`badge ${movement.type === "Receipt" ? "badge-active" : "badge-pending"}`}>{movement.type}</span></td>
                    <td>{movement.material}</td>
                    <td>{movement.project}</td>
                    <td className="num">{movement.type === "Issue" ? "−" : "+"}{formatNumber(movement.quantity)}</td>
                  </tr>
                ))}
                {workspace.stockMovements.length === 0 && <tr><td colSpan={5} className="text-center text-slate-500">No stock movements recorded.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <p className="text-xs text-slate-500">Inventory transactions are demo-only. Posted stock transactions and tenant-scoped audit history require the backend.</p>
    </div>
  );
}
