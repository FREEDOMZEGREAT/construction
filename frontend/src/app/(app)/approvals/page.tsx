import { approvals } from "@/lib/mock-data";

export default function ApprovalsPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Approvals Inbox</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">5 pending · 2 overdue · Selam T.</p>
        </div>
        <div className="flex gap-1">
          {["All · 5", "PO · 1", "MR · 1", "BUD · 1", "EXP · 1", "DSR · 1"].map((f, i) => (
            <span
              key={f}
              className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${i === 0 ? "bg-brand-green text-white" : "bg-slate-100 text-slate-700"}`}
            >
              {f}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-1.5">
        {approvals.map((a) => (
          <div
            key={a.ref}
            className={`card flex items-center gap-3 p-2.5 ${a.overdue ? "border-l-2 border-l-brand-red" : "border-l-2 border-l-brand-amber"}`}
          >
            <span className={`badge badge-${a.type === "PO" ? "pending" : a.type === "MR" ? "pending" : a.type === "BUD" ? "active" : a.type === "EXP" ? "draft" : "pending"}`} style={{ fontSize: "8px" }}>
              {a.type}
            </span>
            <div className="flex-1">
              <div className="text-[11px] font-bold text-slate-900">{a.ref} · {a.title}</div>
              <div className="text-[9px] text-slate-500">{a.project} · Submitted by {a.submitter} · {a.age} ago</div>
            </div>
            <div className="text-right font-mono text-[11px] font-bold text-slate-900">{a.amount}</div>
            <div className={`text-[8px] font-bold ${a.overdue ? "text-brand-red-700" : "text-slate-500"}`}>
              ● {a.age}{a.overdue ? " OVER" : ""}
            </div>
            <div className="flex gap-1">
              <button className="btn btn-ghost btn-sm">Return</button>
              <button className="btn btn-danger btn-sm">Reject</button>
              <button className="btn btn-primary btn-sm">Approve</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
