import { warehouseItems } from "@/lib/mock-data";
import { formatNumber } from "@/lib/utils";

export default function MaterialsPage() {
  const totalValue = warehouseItems.reduce((sum, i) => sum + i.value, 0);
  const critical = warehouseItems.filter((i) => i.status === "Critical").length;
  const low = warehouseItems.filter((i) => i.status === "Low").length;

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Kaliti Main Warehouse</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">
            42 materials tracked · {critical} critical · {low} low · Last count 15 Nov 2026
          </p>
        </div>
        <div className="flex gap-1.5">
          <span className="badge badge-rejected">{critical} Critical</span>
          <span className="badge badge-pending">{low} Low</span>
          <button className="btn btn-tertiary btn-sm">+ Receive</button>
          <button className="btn btn-primary btn-sm">+ Issue</button>
        </div>
      </div>

      <div className="tbl">
        <table className="w-full">
          <thead>
            <tr>
              <th>Material</th>
              <th>Code</th>
              <th className="text-right">Unit</th>
              <th className="text-right">Available</th>
              <th className="text-right">Reserved</th>
              <th className="text-right">Minimum</th>
              <th className="text-right">Value (ETB)</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {warehouseItems.map((item) => (
              <tr key={item.code}>
                <td className="font-bold text-slate-900">{item.name}</td>
                <td className="font-mono text-[9px] text-slate-500">{item.code}</td>
                <td className="num">{item.unit}</td>
                <td className="num tnum" style={{ color: item.status === "Critical" ? "#C8102E" : item.status === "Low" ? "#B88A00" : "#334155", fontWeight: 700 }}>
                  {formatNumber(item.available)}
                </td>
                <td className="num tnum">{formatNumber(item.reserved)}</td>
                <td className="num tnum">{formatNumber(item.minimum)}</td>
                <td className="num tnum">{formatNumber(item.value)}</td>
                <td>
                  <span className={`badge badge-${item.status === "Critical" ? "rejected" : item.status === "Low" ? "pending" : "active"}`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary + Movements */}
      <div className="grid grid-cols-2 gap-2">
        <div>
          <div className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-700">Recent Stock Movements</div>
          <div className="tbl">
            <table className="w-full">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Material</th>
                  <th className="text-right">Qty</th>
                  <th>User</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="text-[9px]">28 Nov</td>
                  <td><span className="badge badge-pending" style={{fontSize: "7.5px"}}>Issue</span></td>
                  <td>T16 Steel → Bole Skyview</td>
                  <td className="num tnum text-brand-red">-1,200</td>
                  <td className="text-[9px]">S.T.</td>
                </tr>
                <tr>
                  <td className="text-[9px]">27 Nov</td>
                  <td><span className="badge badge-active" style={{fontSize: "7.5px"}}>Receipt</span></td>
                  <td>Cement ← PO-2026-114</td>
                  <td className="num tnum text-brand-green">+400</td>
                  <td className="text-[9px]">D.G.</td>
                </tr>
                <tr>
                  <td className="text-[9px]">26 Nov</td>
                  <td><span className="badge badge-pending" style={{fontSize: "7.5px"}}>Transfer</span></td>
                  <td>Sand → Bole Site</td>
                  <td className="num tnum text-brand-amber-700">-8</td>
                  <td className="text-[9px]">M.H.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-700">Warehouse Summary</div>
          <div className="grid grid-cols-2 gap-2">
            <div className="card p-2.5">
              <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">Total Stock Value</div>
              <div className="mt-1 font-display text-base font-extrabold text-slate-900 tnum">
                ETB {formatNumber(totalValue)}
              </div>
              <div className="text-[9px] text-slate-500">8 SKUs shown</div>
            </div>
            <div className="card p-2.5">
              <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">Pending Receipts</div>
              <div className="mt-1 font-display text-base font-extrabold text-slate-900">3</div>
              <div className="text-[9px] text-slate-500">ETB 369,600</div>
            </div>
          </div>
          <div className="mt-2 rounded-md border-l-2 border-brand-red bg-brand-red-50 px-2 py-1.5 text-[9.5px] text-brand-red-700">
            <div className="font-bold">2 critical stockouts</div>
            <div className="text-slate-600">Cement + Sand below minimum. Issue blocked.</div>
          </div>
        </div>
      </div>
    </div>
  );
}
