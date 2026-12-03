export default function SiteReportsPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Daily Site Reports</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">Bole Skyview Tower · 28 reports this month · 26 approved · 2 pending</p>
        </div>
        <div className="flex gap-1.5">
          <button className="btn btn-secondary btn-sm">Export</button>
          <button className="btn btn-primary btn-sm">+ New Report</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {/* Form */}
        <div className="card p-3">
          <div className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-700">New Site Report</div>
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="label">Weather</label>
                <select className="input mt-0.5"><option>Sunny, 24°C</option></select>
              </div>
              <div>
                <label className="label">Workforce count</label>
                <input className="input mt-0.5" defaultValue="48" />
              </div>
            </div>
            <div>
              <label className="label">Workforce breakdown</label>
              <input className="input mt-0.5" defaultValue="12 masons, 24 laborers, 12 steel fixers" />
            </div>
            <div>
              <label className="label">Equipment used</label>
              <input className="input mt-0.5" defaultValue="Tower crane T1, concrete pump, 2 mixers" />
            </div>
            <div>
              <label className="label">Work activities</label>
              <textarea className="input mt-0.5" rows={3} defaultValue="Floor 8 columns concrete pour completed (12 columns, 18m³ grade 25). Rebar installation for floor 9 slab started on north wing." />
            </div>
            <div>
              <label className="label">Delays / challenges</label>
              <textarea className="input mt-0.5" rows={2} defaultValue="Crane downtime 90min (mechanical check). Concrete delivery 45min late." />
            </div>
            <div>
              <label className="label">Site photographs (4)</label>
              <div className="mt-1 grid grid-cols-5 gap-1">
                {[1, 2, 3, 4].map((n) => (
                  <div key={n} className="flex aspect-[4/3] items-center justify-center rounded bg-gradient-to-br from-slate-300 to-slate-200 text-[8px] text-slate-500">
                    Photo {n}
                  </div>
                ))}
                <div className="flex aspect-[4/3] items-center justify-center rounded border border-dashed border-slate-300 bg-slate-100 text-base font-bold text-slate-400">+</div>
              </div>
            </div>
            <div className="rounded-md border-l-2 border-brand-green bg-brand-green-50 px-2 py-1 text-[9px] font-bold text-brand-green-700">
              No safety incidents today
            </div>
          </div>
        </div>

        {/* Recent reports */}
        <div>
          <div className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-700">Recent Reports</div>
          <div className="tbl">
            <table className="w-full">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Site</th>
                  <th>Workforce</th>
                  <th>By</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { date: "28 Nov", site: "Tower A · F8", wf: 48, by: "Y.A.", status: "Pending" },
                  { date: "27 Nov", site: "Tower A · F8", wf: 46, by: "Y.A.", status: "Approved" },
                  { date: "26 Nov", site: "Tower A · F7", wf: 48, by: "Y.A.", status: "Approved" },
                  { date: "25 Nov", site: "Tower A · F7", wf: 44, by: "Y.A.", status: "Approved" },
                  { date: "24 Nov", site: "Tower A · F7", wf: 42, by: "Y.A.", status: "Approved" },
                  { date: "23 Nov", site: "Tower A · F6", wf: 40, by: "Y.A.", status: "Approved" },
                  { date: "22 Nov", site: "Tower A · F6", wf: 38, by: "Y.A.", status: "Approved" },
                ].map((r, i) => (
                  <tr key={i}>
                    <td className="text-[9px]">{r.date}</td>
                    <td>{r.site}</td>
                    <td className="num">{r.wf}</td>
                    <td className="text-[9px]">{r.by}</td>
                    <td>
                      <span className={`badge badge-${r.status === "Approved" ? "active" : "pending"}`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
