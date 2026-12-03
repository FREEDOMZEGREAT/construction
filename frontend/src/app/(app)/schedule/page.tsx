export default function SchedulePage() {
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const activities = [
    { name: "1. Preliminaries", dates: "15 Mar – 30 Mar · S.T.", start: 16.6, width: 4.2, color: "bg-brand-green", status: "Completed" },
    { name: "2. Substructure", dates: "01 Apr – 30 Jun · D.G.", start: 25, width: 25, color: "bg-brand-green", status: "Completed" },
    { name: "  2.1 Excavation", dates: "01 Apr – 20 Apr", start: 25, width: 5.5, color: "bg-brand-green-500", status: "Completed", sub: true },
    { name: "  2.2 Foundation concrete", dates: "21 Apr – 30 Jun", start: 30.5, width: 19.5, color: "bg-brand-green-500", status: "Completed", sub: true },
    { name: "3. Superstructure", dates: "01 Jul – 30 Nov · S.T. · DELAYED", start: 50, width: 33, color: "bg-brand-amber", status: "In Progress" },
    { name: "  3.1 Columns Floor 1-8", dates: "01 Jul – 28 Nov", start: 50, width: 33, color: "bg-brand-amber", status: "In Progress", sub: true },
    { name: "  3.2 Slabs Floor 1-8", dates: "15 Jul – 15 Dec · BEHIND", start: 54, width: 40, color: "bg-brand-red", status: "Delayed", sub: true },
    { name: "4. Finishes", dates: "01 Dec – 28 Feb · M.H.", start: 83, width: 17, color: "bg-slate-400", status: "Not Started" },
    { name: "5. MEP", dates: "15 Dec – 28 Feb · A.K.", start: 87, width: 13, color: "bg-slate-400", status: "Not Started" },
    { name: "6. External Works", dates: "01 Mar – 30 Apr · Y.A.", start: 100, width: 0, color: "bg-slate-400", status: "Not Started" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Project Schedule</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">Baseline v2 · 28 activities · 4 milestones · 14% behind plan</p>
        </div>
        <div className="flex gap-1.5">
          <span className="badge badge-active">Baseline v2</span>
          <span className="badge badge-pending">3 delayed</span>
          <button className="btn btn-primary btn-sm">+ Add Activity</button>
        </div>
      </div>

      {/* Gantt */}
      <div className="tbl">
        {/* Header */}
        <div className="grid grid-cols-[240px_1fr] border-b border-slate-200 bg-slate-100">
          <div className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-700">Activity</div>
          <div className="grid grid-cols-12">
            {months.map((m, i) => (
              <div key={m} className={`border-l border-slate-200 py-2 text-center text-[9px] font-bold text-slate-500 ${i === 10 ? "bg-brand-green-50" : ""}`}>
                {m}
              </div>
            ))}
          </div>
        </div>

        {/* Rows */}
        {activities.map((a, i) => (
          <div key={i} className="grid grid-cols-[240px_1fr] items-center border-b border-slate-100">
            <div className={`px-3 py-1.5 text-[9.5px] ${a.sub ? "pl-6" : "font-bold text-slate-900"}`}>
              {a.name}
              <div className="text-[8px] text-slate-500">{a.dates}</div>
            </div>
            <div className="relative h-6">
              {a.width > 0 && (
                <div
                  className={`absolute top-1.5 h-3 rounded ${a.color}`}
                  style={{ left: `${a.start}%`, width: `${a.width}%` }}
                />
              )}
              {/* Today marker */}
              {i === 4 && (
                <div className="absolute -top-1 bottom-0 w-0.5 bg-brand-red" style={{ left: "83%" }} />
              )}
            </div>
          </div>
        ))}

        {/* Legend */}
        <div className="flex gap-3 border-t border-slate-200 bg-slate-50 px-3 py-2 text-[8px] text-slate-600">
          <LegendItem color="bg-brand-green" label="Completed" />
          <LegendItem color="bg-brand-amber" label="In Progress" />
          <LegendItem color="bg-brand-red" label="Delayed" />
          <LegendItem color="bg-slate-400" label="Not Started" />
          <LegendItem color="bg-brand-red" label="Today" vertical />
        </div>
      </div>
    </div>
  );
}

function LegendItem({ color, label, vertical }: { color: string; label: string; vertical?: boolean }) {
  return (
    <div className="flex items-center gap-1">
      <div className={vertical ? "h-3 w-0.5 bg-brand-red" : `h-2 w-3 rounded ${color}`} />
      {label}
    </div>
  );
}
