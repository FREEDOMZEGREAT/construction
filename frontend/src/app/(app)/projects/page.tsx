import { projects } from "@/lib/mock-data";
import { formatCompact } from "@/lib/utils";
import Link from "next/link";

export default function ProjectsPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Projects</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">12 projects · 10 active · 1 on hold · 1 completed</p>
        </div>
        <div className="flex gap-1.5">
          <button className="btn btn-secondary btn-sm">Export</button>
          <button className="btn btn-primary btn-sm">+ New Project</button>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex gap-1">
        {["All · 12", "Active · 10", "On Hold · 1", "Completed · 1", "Draft · 0"].map((f, i) => (
          <span
            key={f}
            className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${i === 0 ? "bg-brand-green text-white" : "bg-slate-100 text-slate-700"}`}
          >
            {f}
          </span>
        ))}
      </div>

      <div className="tbl">
        <table className="w-full">
          <thead>
            <tr>
              <th>Project</th>
              <th>Reference</th>
              <th>Type</th>
              <th>Location</th>
              <th>PM</th>
              <th className="text-right">Contract</th>
              <th className="text-right">Budget Used</th>
              <th>Progress</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td>
                  <Link href={`/projects/${p.id}`} className="font-bold text-slate-900 hover:text-brand-green">
                    {p.name}
                  </Link>
                </td>
                <td className="font-mono text-[9px] text-slate-500">{p.ref}</td>
                <td>{p.type}</td>
                <td>{p.location}</td>
                <td className="text-[10px]">{p.pm}</td>
                <td className="num font-bold">{formatCompact(p.contractValue)}</td>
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
                <td>
                  <span className={`badge badge-${p.status === "Active" ? "active" : p.status === "On Hold" ? "pending" : "draft"}`}>
                    {p.status}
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
