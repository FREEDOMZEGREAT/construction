import { progressItems } from "@/lib/mock-data";

export default function ProgressPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Site Progress Measurement</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">Bole Skyview Tower · Period: 01–28 Nov 2026 · 18 BOQ items measured</p>
        </div>
        <div className="flex gap-1.5">
          <span className="badge badge-rejected">1 over-measurement</span>
          <button className="btn btn-primary btn-sm">+ New Measurement</button>
        </div>
      </div>

      <div className="tbl">
        <table className="w-full">
          <thead>
            <tr>
              <th className="w-10">#</th>
              <th>BOQ Item Description</th>
              <th className="text-right">Unit</th>
              <th className="text-right">Contract Qty</th>
              <th className="text-right">Prev. Cum.</th>
              <th className="text-right">This Period</th>
              <th className="text-right">Cumulative</th>
              <th className="text-right">% Complete</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {progressItems.map((item) => (
              <tr
                key={item.itemNo}
                className={item.status === "Over-measurement" ? "bg-brand-red-50" : ""}
              >
                <td className="font-mono text-[9px] text-slate-500">{item.itemNo}</td>
                <td className={item.status === "Over-measurement" ? "font-bold text-brand-red-700" : ""}>{item.description}</td>
                <td className="num">{item.unit}</td>
                <td className="num tnum">{item.contractQty}</td>
                <td className="num tnum">{item.prevCum}</td>
                <td className="num tnum font-semibold text-brand-green">{item.thisPeriod}</td>
                <td className="num tnum" style={{ color: item.pctComplete > 100 ? "#C8102E" : "#334155", fontWeight: 700 }}>
                  {item.cumulative}
                </td>
                <td className="num tnum" style={{ color: item.pctComplete > 100 ? "#C8102E" : item.pctComplete < 30 ? "#B88A00" : "#0E7C3A", fontWeight: 700 }}>
                  {item.pctComplete}%
                </td>
                <td>
                  <span className={`badge badge-${item.status === "Approved" ? "active" : item.status === "Over-measurement" ? "rejected" : "pending"}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-md border-l-2 border-brand-red bg-brand-red-50 px-3 py-2 text-[9.5px] text-brand-red-700">
        <div className="font-bold">Over-measurement detected: BOQ 3.2.3 (R6 mesh)</div>
        <div className="mt-0.5 text-slate-600">
          Cumulative measured 1,900 m² exceeds contract quantity 1,840 m² by 60 m² (3.3%).
          Further measurement blocked until variation is processed per FR-SITE-016.
        </div>
      </div>
    </div>
  );
}
