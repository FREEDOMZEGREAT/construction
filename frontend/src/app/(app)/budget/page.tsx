import { budgetRows } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export default function BudgetPage() {
  const totals = budgetRows.reduce(
    (acc, r) => ({
      original: acc.original + r.original,
      approved: acc.approved + r.approved,
      committed: acc.committed + r.committed,
      actual: acc.actual + r.actual,
      remaining: acc.remaining + r.remaining,
      forecast: acc.forecast + r.forecast,
    }),
    { original: 0, approved: 0, committed: 0, actual: 0, remaining: 0, forecast: 0 }
  );

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Project Budget</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">Bole Skyview Tower · Approved v2 · Last revised 18 Nov 2026</p>
        </div>
        <div className="flex gap-1.5">
          <span className="badge badge-active">Budget v2 Approved</span>
          <button className="btn btn-secondary btn-sm">Export Excel</button>
          <button className="btn btn-primary btn-sm">Submit Revision</button>
        </div>
      </div>

      <div className="tbl">
        <table className="w-full">
          <thead>
            <tr>
              <th>Cost Category</th>
              <th className="text-right">Original</th>
              <th className="text-right">Approved</th>
              <th className="text-right">Committed</th>
              <th className="text-right">Actual</th>
              <th className="text-right">Remaining</th>
              <th className="text-right">Forecast</th>
            </tr>
          </thead>
          <tbody>
            {budgetRows.map((r) => (
              <tr key={r.category}>
                <td className="font-bold text-slate-900">{r.category}</td>
                <td className="num text-slate-500">{formatNumber(r.original)}</td>
                <td className="num tnum">{formatNumber(r.approved)}</td>
                <td className="num tnum">{formatNumber(r.committed)}</td>
                <td className="num tnum" style={{ color: r.actual > r.approved ? "#C8102E" : "#334155", fontWeight: r.actual > r.approved ? 700 : 400 }}>
                  {formatNumber(r.actual)}
                </td>
                <td className="num tnum" style={{ color: r.remaining < 0 ? "#C8102E" : "#0E7C3A", fontWeight: 600 }}>
                  {formatNumber(r.remaining)}
                </td>
                <td className="num tnum">{formatNumber(r.forecast)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-slate-300 bg-slate-50 font-bold text-slate-900">
              <td>TOTAL (ETB)</td>
              <td className="num">{formatNumber(totals.original)}</td>
              <td className="num">{formatNumber(totals.approved)}</td>
              <td className="num">{formatNumber(totals.committed)}</td>
              <td className="num">{formatNumber(totals.actual)}</td>
              <td className="num" style={{ color: "#0E7C3A" }}>{formatNumber(totals.remaining)}</td>
              <td className="num" style={{ color: "#B88A00" }}>{formatNumber(totals.forecast)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-md border-l-2 border-brand-red bg-brand-red-50 px-3 py-2 text-[9.5px] text-brand-red-700">
          <div className="font-bold">Budget overrun: Site Overhead</div>
          <div className="mt-0.5 text-slate-600">
            Actual ETB 108,800 exceeds approved ETB 90,000 by ETB 18,800 (21%). Submit a budget revision per FR-BUD-015.
          </div>
        </div>
        <div className="rounded-md border-l-2 border-brand-amber bg-brand-amber-50 px-3 py-2 text-[9.5px] text-brand-amber-700">
          <div className="font-bold">Forecast exceeds approved by 0.3%</div>
          <div className="mt-0.5 text-slate-600">
            Forecast ETB 1,780,700 vs approved ETB 1,775,000. Monitor Site Overhead and Subcontracting.
          </div>
        </div>
      </div>
    </div>
  );
}
