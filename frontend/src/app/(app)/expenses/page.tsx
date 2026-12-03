import { expenses } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export default function ExpensesPage() {
  const total = expenses.reduce((s, e) => s + e.amount, 0);
  const approved = expenses.filter((e) => e.status === "Approved").reduce((s, e) => s + e.amount, 0);
  const pending = expenses.filter((e) => e.status === "Pending").reduce((s, e) => s + e.amount, 0);

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Project Expenses</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">Bole Skyview Tower · November 2026 · {expenses.length} expenses recorded</p>
        </div>
        <div className="flex gap-1.5">
          <button className="btn btn-secondary btn-sm">Export</button>
          <button className="btn btn-primary btn-sm">+ Record Expense</button>
        </div>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <KpiCard label="Total This Month" value={`ETB ${formatNumber(total)}`} delta="▲ 12% vs Oct" deltaType="up" />
        <KpiCard label="Approved" value={`ETB ${formatNumber(approved)}`} delta="87% of total" />
        <KpiCard label="Pending Approval" value={`ETB ${formatNumber(pending)}`} delta="3 expenses" deltaType="warn" />
        <KpiCard label="Budget Impact" value="86%" delta="Over by 4%" deltaType="down" />
      </div>

      <div className="tbl">
        <table className="w-full">
          <thead>
            <tr>
              <th>Ref</th>
              <th>Description</th>
              <th>Category</th>
              <th className="text-right">Amount</th>
              <th className="text-right">Date</th>
              <th>Payee</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {expenses.map((e) => (
              <tr key={e.ref}>
                <td className="font-mono text-[9px] text-slate-500">{e.ref}</td>
                <td className="font-bold text-slate-900">{e.description}</td>
                <td>{e.category}</td>
                <td className="num tnum font-bold">{formatNumber(e.amount)}</td>
                <td className="num text-[9px]">{e.date}</td>
                <td className="text-[9px]">{e.payee}</td>
                <td>
                  <span className={`badge badge-${e.status === "Approved" ? "active" : e.status === "Pending" ? "pending" : "rejected"}`}>
                    {e.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function KpiCard({ label, value, delta, deltaType }: { label: string; value: string; delta: string; deltaType?: "up" | "down" | "warn" }) {
  const deltaColor = deltaType === "up" ? "text-brand-green" : deltaType === "down" ? "text-brand-red" : deltaType === "warn" ? "text-brand-amber-700" : "text-slate-500";
  return (
    <div className="card p-2.5">
      <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">{label}</div>
      <div className="mt-1 font-display text-sm font-extrabold text-slate-900 tnum">{value}</div>
      <div className={`mt-0.5 text-[9px] font-semibold ${deltaColor}`}>{delta}</div>
    </div>
  );
}
