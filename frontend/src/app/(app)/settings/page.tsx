export default function SettingsPage() {
  const users = [
    { name: "Selam Tadesse", email: "selam.t@simbatech.com", role: "Company Owner", status: "Active", initials: "ST" },
    { name: "Dawit Girmay", email: "dawit.g@simbatech.com", role: "Procurement Officer", status: "Active", initials: "DG" },
    { name: "Meron Haile", email: "meron.h@simbatech.com", role: "Quantity Surveyor", status: "Active", initials: "MH" },
    { name: "Yonas Alemu", email: "yonas.a@simbatech.com", role: "Site Engineer", status: "Active", initials: "YA" },
    { name: "Hanna Bekele", email: "hanna.b@simbatech.com", role: "Finance Officer", status: "Active", initials: "HB" },
    { name: "Abel Kebede", email: "abel.k@simbatech.com", role: "HR Officer", status: "Active", initials: "AK" },
    { name: "Tigist Worku", email: "tigist.w@simbatech.com", role: "Storekeeper", status: "Inactive", initials: "TW" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-lg font-extrabold tracking-tight text-slate-900">Users & Settings</h1>
          <p className="mt-0.5 text-[10px] text-slate-500">7 users · 6 active · 1 inactive · 4 roles configured</p>
        </div>
        <div className="flex gap-1.5">
          <button className="btn btn-secondary btn-sm">Export</button>
          <button className="btn btn-primary btn-sm">+ Invite User</button>
        </div>
      </div>

      <div className="tbl">
        <table className="w-full">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.email}>
                <td>
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-brand-green to-brand-green-500 text-[9px] font-bold text-white">
                      {u.initials}
                    </div>
                    <span className="font-bold text-slate-900">{u.name}</span>
                  </div>
                </td>
                <td className="text-[10px] text-slate-600">{u.email}</td>
                <td>{u.role}</td>
                <td>
                  <span className={`badge badge-${u.status === "Active" ? "active" : "draft"}`}>{u.status}</span>
                </td>
                <td>
                  <div className="flex gap-1">
                    <button className="btn btn-ghost btn-sm">Edit</button>
                    <button className="btn btn-ghost btn-sm">Permissions</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Org settings */}
      <div className="grid grid-cols-2 gap-2">
        <div className="card p-3">
          <div className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-700">Organization</div>
          <div className="space-y-2">
            <div>
              <label className="label">Company name</label>
              <input className="input mt-0.5" defaultValue="Simbatech Trading PLC" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="label">Default currency</label>
                <select className="input mt-0.5"><option>ETB (Ethiopian Birr)</option></select>
              </div>
              <div>
                <label className="label">Timezone</label>
                <select className="input mt-0.5"><option>Africa/Addis_Ababa (EAT)</option></select>
              </div>
            </div>
            <div>
              <label className="label">Date format</label>
              <select className="input mt-0.5"><option>YYYY-MM-DD (ISO)</option></select>
            </div>
          </div>
        </div>

        <div className="card p-3">
          <div className="mb-2 text-[9px] font-bold uppercase tracking-wider text-slate-700">Subscription</div>
          <div className="space-y-1.5 text-[10px]">
            <div className="flex justify-between"><span className="text-slate-500">Plan</span><span className="font-bold text-slate-900">Professional</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Users</span><span className="tnum">7 / 80</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Projects</span><span className="tnum">12 / 10 (over limit)</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Storage</span><span className="tnum">2.4 GB / 10 GB</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Renewal</span><span>22 Dec 2026</span></div>
            <div className="flex justify-between"><span className="text-slate-500">Monthly cost</span><span className="font-bold text-slate-900">ETB 12,500</span></div>
          </div>
          <button className="btn btn-tertiary btn-sm mt-3 w-full">Manage Subscription</button>
        </div>
      </div>
    </div>
  );
}
