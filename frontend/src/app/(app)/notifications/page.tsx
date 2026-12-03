import { notifications } from "@/lib/mock-data";

export default function NotificationsPage() {
  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Notifications</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">12 unread · 48 total · In-app, email, and push enabled</p>
        </div>
        <div className="flex gap-1.5">
          <button className="btn btn-secondary btn-sm">Mark all read</button>
          <button className="btn btn-ghost btn-sm">Preferences</button>
        </div>
      </div>

      <div className="flex gap-1">
        {["All", "Approvals", "Stock", "Site", "Deadlines"].map((f, i) => (
          <span
            key={f}
            className={`rounded-full px-2.5 py-1 text-[9px] font-semibold ${i === 0 ? "bg-brand-green text-white" : "bg-slate-100 text-slate-700"}`}
          >
            {f}
          </span>
        ))}
      </div>

      <div className="space-y-1">
        {notifications.map((n) => {
          const colors = {
            success: "bg-brand-green-50 border-brand-green-100",
            error: "bg-brand-red-50 border-brand-red-100",
            warning: "bg-brand-amber-50 border-brand-amber-100",
            info: "bg-blue-50 border-blue-200",
          };
          const iconBg = {
            success: "bg-brand-green text-white",
            error: "bg-brand-red text-white",
            warning: "bg-brand-amber text-slate-900",
            info: "bg-blue-500 text-white",
          };
          const icon = { success: "✓", error: "!", warning: "⚠", info: "ℹ" };

          return (
            <div
              key={n.id}
              className={`flex items-start gap-2.5 rounded-lg border p-2.5 ${colors[n.type]}`}
            >
              <div className={`flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-bold ${iconBg[n.type]}`}>
                {icon[n.type]}
              </div>
              <div className="flex-1">
                <div className="text-[11px] font-bold text-slate-900">{n.title}</div>
                <div className="mt-0.5 text-[9.5px] text-slate-600">{n.description}</div>
                <div className="mt-1 text-[8px] text-slate-500">{n.time} · Bole Skyview Tower</div>
              </div>
              {n.isNew && (
                <span className="text-[8px] font-bold text-brand-green">● NEW</span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
