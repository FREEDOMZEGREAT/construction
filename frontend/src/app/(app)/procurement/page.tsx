import { rfqItems } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export default function ProcurementPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">RFQ Comparison</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">3 items · 4 suppliers invited · Closes 30 Nov 2026</p>
        </div>
        <div className="flex gap-1.5">
          <span className="badge badge-pending">Under Review</span>
          <button className="btn btn-secondary btn-sm">Save Draft</button>
          <button className="btn btn-primary btn-sm">Create PO</button>
        </div>
      </div>

      <div className="tbl">
        <table className="w-full">
          <thead>
            <tr>
              <th>Item / Supplier</th>
              <th className="text-right">National Cement</th>
              <th className="text-right">Messebo</th>
              <th className="text-right">Derba</th>
              <th className="text-right">Habesha</th>
            </tr>
          </thead>
          <tbody>
            {rfqItems.map((item, idx) => (
              <ItemGroup key={idx} item={item} />
            ))}
          </tbody>
        </table>
      </div>

      {/* Recommendations */}
      <div className="grid grid-cols-3 gap-2">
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
