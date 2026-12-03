export default function ReportsPage() {
  const reportGroups = [
    {
      title: "BOQ & Budget",
      color: "border-brand-green",
      reports: ["BOQ Report", "Budget Report", "Actual vs Budget", "Cost Variance"],
    },
    {
      title: "Procurement & Materials",
      color: "border-blue-500",
      reports: ["Procurement Report", "Stock Report", "Material Consumption", "Supplier Comparison"],
    },
    {
      title: "Site & Schedule",
      color: "border-brand-amber",
      reports: ["Site Progress", "Schedule Variance", "Daily Site Log"],
    },
    {
      title: "Finance & Payments",
      color: "border-brand-red",
      reports: ["Contractor Payments", "Expense Report", "Cash Flow Summary"],
    },
    {
      title: "Workforce & Equipment",
      color: "border-brand-green-500",
      reports: ["Workforce Report", "Equipment Utilization", "Maintenance Log"],
    },
    {
      title: "Recently Generated",
      color: "border-slate-500",
      reports: ["BOQ v3 — 28 Nov (PDF)", "Budget v2 — 27 Nov (XLSX)", "Cost Var — 26 Nov (PDF)"],
    },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Reports Center</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">15 report types · Filter by project, period, or category</p>
        </div>
        <div className="flex gap-1.5">
          <select className="rounded-md border border-slate-300 bg-white px-2 py-1 text-[10px]">
            <option>All Projects</option>
          </select>
          <select className="rounded-md border border-slate-300 bg-white px-2 py-1 text-[10px]">
            <option>This Month</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {reportGroups.map((group) => (
          <div key={group.title} className={`card border-t-2 ${group.color} p-2.5`}>
            <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">{group.title}</div>
            <div className="mt-1.5 font-display text-sm font-bold text-slate-900">{group.title}</div>
            <div className="mt-2 space-y-0.5">
              {group.reports.map((r) => (
                <div key={r} className="flex items-center justify-between border-b border-slate-100 py-1 text-[9.5px] last:border-0">
                  {r}
                  <span className="text-slate-400">→</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
