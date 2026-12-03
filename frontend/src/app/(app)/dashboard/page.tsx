import { kpis, projects, organization } from "@/lib/mock-data";
import { formatCompact } from "@/lib/utils";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="space-y-3">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">
            Company Dashboard
          </h1>
          <p className="mt-0.5 text-[10px] text-slate-500">
            {organization.name} · {organization.activeProjects} active projects · Last updated 09:42 EAT
          </p>
        </div>
        <div className="flex gap-1.5">
          <button className="btn btn-secondary btn-sm">Export</button>
          <button className="btn btn-primary btn-sm">+ New Project</button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-2">
        <KpiCard label="Active Projects" value={String(kpis.activeProjects)} delta="▲ 2 vs last month" deltaType="up" />
        <KpiCard label="Total Contract Value" value={kpis.totalContractValue} delta="▲ ETB 380K" deltaType="up" />
        <KpiCard label="Budget Utilization" value={`${kpis.budgetUtilization}%`} delta="▼ 4% over plan" deltaType="down" />
        <KpiCard label="Pending Approvals" value={String(kpis.pendingApprovals)} delta="2 overdue" deltaType="warn" />
      </div>

      {/* Projects table + Alerts */}
      <div className="grid grid-cols-3 gap-2">
        <div className="col-span-2">
          <div className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-700">
            Active Projects
          </div>
          <div className="tbl">
            <table className="w-full">
              <thead>
                <tr>
                  <th>Project</th>
                  <th>Status</th>
                  <th className="text-right">Contract</th>
                  <th className="text-right">Budget</th>
                  <th>Progress</th>
                  <th>PM</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((p) => (
                  <tr key={p.id}>
                    <td>
                      <Link href={`/projects/${p.id}`} className="font-bold text-slate-900 hover:text-brand-green">
                        {p.name}
                      </Link>
                      <div className="text-[8px] text-slate-500">{p.type} · {p.location}</div>
                    </td>
                    <td>
                      <span className={`badge badge-${p.status === "Active" ? "active" : p.status === "On Hold" ? "pending" : "draft"}`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="num">{formatCompact(p.contractValue)}</td>
                    <td className="num" style={{ color: p.budgetUsed > 90 ? "#C8102E" : p.budgetUsed > 80 ? "#B88A00" : "#0E7C3A", fontWeight: 600 }}>
                      {p.budgetUsed}%
                    </td>
                    <td>
                      <div className="flex items-center gap-1">
                        <div className="h-1.5 w-12 overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full rounded-full ${p.progress < 30 ? "bg-brand-red" : p.progress < 70 ? "bg-brand-amber" : "bg-brand-green"}`}
                            style={{ width: `${p.progress}%` }}
                          />
                        </div>
                        <span className="text-[8px] text-slate-500">{p.progress}%</span>
                      </div>
                    </td>
                    <td className="text-[10px]">{p.pm}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Alerts panel */}
        <div>
          <div className="mb-1.5 text-[9px] font-bold uppercase tracking-wider text-slate-700">Alerts</div>
          <div className="card space-y-1.5 p-2">
            <Alert color="red" title="Budget overrun" desc="Bole Skyview · 86% used" />
            <Alert color="amber" title="Low stock" desc="Cement OPC 42.5 · Kaliti" />
            <Alert color="amber" title="Approval overdue" desc="PO-2026-118 · 3 days" />
            <Alert color="green" title="Site report filed" desc="Adama · Today 08:14" />
          </div>
        </div>
      </div>
    </div>
  );
}

function KpiCard({ label, value, delta, deltaType }: { label: string; value: string; delta: string; deltaType: "up" | "down" | "warn" }) {
  const deltaColor = deltaType === "up" ? "text-brand-green" : deltaType === "down" ? "text-brand-red" : "text-brand-amber-700";
  return (
    <div className="card p-2.5">
      <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">{label}</div>
      <div className="mt-1 font-display text-xl font-extrabold tracking-tight text-slate-900 tnum">{value}</div>
      <div className={`mt-0.5 text-[9px] font-semibold ${deltaColor}`}>{delta}</div>
    </div>
  );
}

function Alert({ color, title, desc }: { color: "red" | "amber" | "green"; title: string; desc: string }) {
  const colors = {
    red: "bg-brand-red-50 border-l-brand-red text-brand-red-700",
    amber: "bg-brand-amber-50 border-l-brand-amber text-brand-amber-700",
    green: "bg-brand-green-50 border-l-brand-green text-brand-green-700",
  };
  return (
    <div className={`rounded-r-md border-l-2 px-2 py-1.5 text-[9.5px] ${colors[color]}`}>
      <div className="font-bold">{title}</div>
      <div className="text-slate-600">{desc}</div>
    </div>
  );
}
