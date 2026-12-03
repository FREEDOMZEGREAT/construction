import { boqSections, boqSummary } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export default function BoqPage() {
  const activeSection = boqSections[2]; // Superstructure

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Bill of Quantities</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">Bole Skyview Tower · 142 items · 8 sections · v3 Approved</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="badge badge-active">v3 Approved</span>
          <select className="rounded-md border border-slate-300 bg-white px-2 py-1 text-[10px]">
            <option>Version 3 (Current)</option>
            <option>Version 2</option>
            <option>Version 1 (Original)</option>
          </select>
          <button className="btn btn-secondary btn-sm">Import Excel</button>
          <button className="btn btn-primary btn-sm">Submit for Approval</button>
        </div>
      </div>

      {/* 3-pane layout */}
      <div className="grid grid-cols-[140px_1fr_120px] gap-2">
        {/* Section tree */}
        <div className="card p-2">
          <div className="mb-1.5 text-[8px] font-bold uppercase tracking-wider text-slate-700">Sections</div>
          {boqSections.map((s) => (
            <div
              key={s.id}
              className={`rounded px-1.5 py-1 text-[9.5px] ${s.id === "s3" ? "bg-brand-green-50 font-bold text-brand-green-700" : "text-slate-500"}`}
            >
              {s.name}
            </div>
          ))}
          <div className="mt-2 border-t border-slate-200 pt-1.5 text-[9.5px] font-semibold text-brand-green">
            + Add section
          </div>
        </div>

        {/* Items table */}
        <div className="tbl">
          <table className="w-full">
            <thead>
              <tr>
                <th className="w-10">#</th>
                <th>Description</th>
                <th className="text-right">Unit</th>
                <th className="text-right">Qty</th>
                <th className="text-right">Rate</th>
                <th className="text-right">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-brand-green-50 font-bold text-slate-900">
                <td></td>
                <td>3.2 Reinforcement Steel</td>
                <td></td>
                <td></td>
                <td></td>
                <td className="num">2,018,420</td>
              </tr>
              {activeSection.items.map((item) => (
                <tr key={item.id}>
                  <td className="font-mono text-[9px] text-slate-500">{item.itemNo}</td>
                  <td>{item.description}</td>
                  <td className="num">{item.unit}</td>
                  <td className="num tnum">{formatNumber(item.qty)}</td>
                  <td className="num tnum">{formatNumber(item.rate)}</td>
                  <td className="num tnum font-bold text-slate-900">{formatNumber(item.total)}</td>
                </tr>
              ))}
              <tr className="cursor-pointer text-brand-green-700">
                <td className="font-mono">+</td>
                <td colSpan={5} className="font-semibold">Add line item to section 3.2</td>
              </tr>
              <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold text-slate-900">
                <td></td>
                <td>Section 3.2 Subtotal</td>
                <td></td>
                <td></td>
                <td></td>
                <td className="num">2,037,230</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Summary panel */}
        <div className="rounded-lg bg-slate-900 p-2.5 text-white">
          <div className="mb-2 text-[8px] font-bold uppercase tracking-wider text-white/60">BOQ Summary</div>

          <div className="border-b border-white/10 pb-1.5 mb-1.5">
            <div className="text-[8.5px] text-white/60">Original (v1)</div>
            <div className="font-mono text-[11px] text-white/80">{formatNumber(boqSummary.original)}</div>
          </div>

          <div className="border-b border-white/10 pb-1.5 mb-1.5">
            <div className="text-[8.5px] text-white/60">Revised (v3)</div>
            <div className="font-mono text-[11px] font-bold text-brand-amber">{formatNumber(boqSummary.revised)}</div>
            <div className="text-[8px] text-brand-green-500">▲ +{formatNumber(boqSummary.variance)} ({boqSummary.variancePct}%)</div>
          </div>

          <div className="pb-1.5 mb-1.5">
            <div className="text-[8.5px] text-white/60">Total items</div>
            <div className="font-mono text-[11px]">{boqSummary.totalItems}</div>
          </div>

          <div className="pb-1.5 mb-1.5">
            <div className="text-[8.5px] text-white/60">Sections</div>
            <div className="font-mono text-[11px]">{boqSummary.sections}</div>
          </div>

          <div className="border-t border-white/10 pt-1.5">
            <div className="text-[8.5px] text-white/60">Status</div>
            <div className="text-[10px] font-bold text-brand-green-500">● Approved v3</div>
          </div>
          <div className="mt-1 text-[8px] text-white/50">Last approved 22 Nov by S.T.</div>
        </div>
      </div>
    </div>
  );
}
