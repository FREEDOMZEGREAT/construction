import { projects } from "@/lib/mock-data";
import { formatCurrency } from "@/lib/utils";

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id) || projects[0];

  const sectionProgress = [
    { name: "1. Preliminaries", planned: 100, actual: 100 },
    { name: "2. Substructure", planned: 100, actual: 96 },
    { name: "3. Superstructure", planned: 72, actual: 58 },
    { name: "4. Finishes", planned: 24, actual: 8 },
    { name: "5. MEP", planned: 18, actual: 12 },
    { name: "6. External Works", planned: 5, actual: 0 },
  ];

  return (
    <div className="space-y-3">
      <div className="card flex items-center justify-between p-3">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">{project.name}</h1>
            <span className="badge badge-active">Active</span>
            <span className="badge badge-draft">{project.ref}</span>
          </div>
          <p className="mt-1 text-[10px] text-slate-500">
            {project.type} · {project.location} · PM: Selam T. · Client: Bole Development Group
          </p>
        </div>
        <div className="text-right">
          <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">Contract Value</div>
          <div className="font-display text-lg font-extrabold text-slate-900">{formatCurrency(project.contractValue)}</div>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-2">
        <KpiCard label="Approved Budget" value="1,640K" delta="BOQ v3" />
        <KpiCard label="Actual Cost" value="1,410K" delta="86% used" deltaType="down" />
        <KpiCard label="Physical Progress" value="64%" delta="▲ vs 58%" deltaType="up" />
        <KpiCard label="Schedule Progress" value="71%" delta="Planned 73%" />
        <KpiCard label="Pending Approvals" value="3" delta="1 overdue" deltaType="warn" />
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2">
          <div className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-700">BOQ Section Progress</div>
          <div className="tbl">
            <table className="w-full">
              <thead>
                <tr>
                  <th>Section</th>
                  <th className="text-right">Planned</th>
                  <th className="text-right">Actual</th>
                  <th className="text-right">Variance</th>
                  <th>Progress</th>
                </tr>
              </thead>
              <tbody>
                {sectionProgress.map((s) => {
                  const variance = s.actual - s.planned;
                  return (
                    <tr key={s.name}>
                      <td>{s.name}</td>
                      <td className="num">{s.planned}%</td>
                      <td className="num">{s.actual}%</td>
                      <td className="num" style={{ color: variance < -10 ? "#C8102E" : variance < 0 ? "#B88A00" : "#0E7C3A", fontWeight: 700 }}>
                        {variance > 0 ? "+" : ""}{variance}%
                      </td>
                      <td>
                        <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-200">
                          <div className={`h-full rounded-full ${s.actual < 30 ? "bg-brand-red" : s.actual < 70 ? "bg-brand-amber" : "bg-brand-green"}`} style={{ width: `${s.actual}%` }} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        <div>
          <div className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-700">Recent Activity</div>
          <div className="card p-2.5">
            <ActivityItem title="Site report submitted" desc="Floor 8 columns pour · Y.A. · 2h ago" />
            <ActivityItem title="PO approved — Cement 800 bags" desc="PO-2026-118 · S.T. · 4h ago" />
            <ActivityItem title="Material issued — T16 steel" desc="1,200 kg to site · M.H. · 6h ago" />
            <ActivityItem title="BOQ revision v3 approved" desc="+73,200 ETB · S.T. · 1d ago" last />
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value, delta, deltaType }: { label: string; value: string; delta: string; deltaType?: "up" | "down" | "warn" }) {
  const deltaColor = deltaType === "up" ? "text-brand-green" : deltaType === "down" ? "text-brand-red" : deltaType === "warn" ? "text-brand-amber-700" : "text-slate-500";
  return (
    <div className="card p-2.5">
      <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">{label}</div>
      <div className="mt-1 font-display text-base font-extrabold tracking-tight text-slate-900 tnum">{value}</div>
      <div className={`mt-0.5 text-[9px] font-semibold ${deltaColor}`}>{delta}</div>
    </div>
  );
}

function ActivityItem({ title, desc, last }: { title: string; desc: string; last?: boolean }) {
  return (
    <div className={`py-1.5 text-[9.5px] ${last ? "" : "border-b border-slate-100"}`}>
      <div className="font-bold text-slate-900">{title}</div>
      <div className="text-[8.5px] text-slate-500">{desc}</div>
    </div>
  );
}
