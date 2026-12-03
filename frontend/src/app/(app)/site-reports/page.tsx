"use client";

import { useRef, useState } from "react";
import { useDemoWorkspace } from "@/lib/demo-workspace";

export default function SiteReportsPage() {
  const { workspace, addSiteReport, decideApproval } = useDemoWorkspace();
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedFiles, setSelectedFiles] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  function saveReport(form: HTMLFormElement | null, asDraft: boolean) {
    if (!form) return;
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    addSiteReport({
      date: String(values.get("date")),
      site: String(values.get("site")).trim(),
      weather: String(values.get("weather")),
      workforce: Number(values.get("workforce")),
      workforceBreakdown: String(values.get("workforceBreakdown")).trim(),
      visitors: String(values.get("visitors")).trim(),
      equipment: String(values.get("equipment")).trim(),
      materials: String(values.get("materials")).trim(),
      activities: String(values.get("activities")).trim(),
      delays: String(values.get("delays")).trim(),
      safetyIncident: String(values.get("safetyIncident")).trim(),
      remarks: String(values.get("remarks")).trim(),
      attachmentNames: selectedFiles,
    }, asDraft);
    form.reset();
    setSelectedFiles([]);
    setMessage(asDraft ? "Report saved as a draft in this browser." : "Report submitted to the demo approvals inbox.");
  }

  const pendingApproval = (report: (typeof workspace.siteReports)[number]) =>
    workspace.approvals.find((approval) =>
      approval.status === "Pending" &&
      (approval.ref === report.approvalRef || approval.siteReportId === report.id),
    );

  return (
    <div className="space-y-4">
      <div>
        <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900">Daily Site Reports</h1>
        <p className="mt-1 text-xs text-slate-500">
          {workspace.siteReports.length} reports · {workspace.siteReports.filter((report) => report.status === "Approved").length} approved · {workspace.siteReports.filter((report) => report.status === "Pending").length} pending
        </p>
      </div>

      <div className="grid items-start gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)]">
        <form ref={formRef} onSubmit={(event) => { event.preventDefault(); saveReport(formRef.current, true); }} className="card space-y-3 p-4">
          <div>
            <h2 className="font-display font-bold text-slate-900">New daily report</h2>
            <p className="mt-1 text-xs text-slate-500">Record the conditions and work completed at the site.</p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Report date"><input className="input" type="date" name="date" required defaultValue={new Date().toISOString().slice(0, 10)} /></Field>
            <Field label="Site / location"><input className="input" name="site" required maxLength={100} placeholder="Tower A · Floor 8" /></Field>
            <Field label="Weather">
              <select className="input" name="weather"><option>Sunny</option><option>Partly cloudy</option><option>Cloudy</option><option>Rain</option><option>Other</option></select>
            </Field>
            <Field label="Workforce count"><input className="input" type="number" name="workforce" min="0" step="1" required defaultValue="0" /></Field>
          </div>
          <Field label="Workforce breakdown"><input className="input" name="workforceBreakdown" maxLength={200} placeholder="e.g. 12 masons, 24 laborers" /></Field>
          <Field label="Site visitors"><input className="input" name="visitors" maxLength={200} placeholder="Visitors and organization" /></Field>
          <Field label="Work activities and progress"><textarea className="input" name="activities" rows={3} required maxLength={2000} placeholder="Describe completed and ongoing work" /></Field>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Equipment used"><textarea className="input" name="equipment" rows={2} placeholder="Equipment on site" /></Field>
            <Field label="Materials received / consumed"><textarea className="input" name="materials" rows={2} placeholder="Material and quantity" /></Field>
            <Field label="Delays / challenges"><textarea className="input" name="delays" rows={2} placeholder="Describe delays or enter None" /></Field>
            <Field label="Safety incidents"><textarea className="input" name="safetyIncident" rows={2} placeholder="Describe incidents or enter None" /></Field>
          </div>
          <Field label="Visitors and remarks"><textarea className="input" name="remarks" rows={2} placeholder="Site visitors, decisions or other notes" /></Field>
          <label className="block space-y-1">
            <span className="label">Site photographs</span>
            <input
              className="input"
              type="file"
              accept="image/*"
              multiple
              onChange={(event) => setSelectedFiles(Array.from(event.target.files ?? []).map((file) => file.name))}
            />
            <span className="block text-xs text-slate-500">
              {selectedFiles.length ? `${selectedFiles.length} file name(s) selected.` : "Image content is not uploaded in demo mode; file names only are recorded."}
            </span>
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="btn btn-secondary">Save draft</button>
            <button type="button" onClick={() => saveReport(formRef.current, false)} className="btn btn-primary">Submit for review</button>
            {message && <span role="status" className="self-center text-xs text-brand-green-700">{message}</span>}
          </div>
        </form>

        <section>
          <h2 className="mb-2 text-sm font-bold text-slate-800">Recent reports</h2>
          <div className="space-y-2">
            {workspace.siteReports.map((report) => {
              const approval = pendingApproval(report);
              return (
                <article key={report.id} className="card p-3">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{report.site}</h3>
                      <p className="mt-1 text-xs text-slate-500">{report.date} · {report.weather} · {report.workforce} workers</p>
                    </div>
                    <span className={`badge ${report.status === "Approved" ? "badge-active" : report.status === "Pending" ? "badge-pending" : "badge-draft"}`}>{report.status}</span>
                  </div>
                  <p className="mt-3 text-sm text-slate-700">{report.activities}</p>
                  <p className="mt-2 text-xs text-slate-500">Equipment: {report.equipment || "—"} · Materials: {report.materials || "—"}</p>
                  {report.attachmentNames.length > 0 && <p className="mt-1 text-xs text-slate-500">Photo files: {report.attachmentNames.join(", ")}</p>}
                  {approval && (
                    <div className="mt-3 flex gap-2 border-t border-slate-100 pt-3">
                      <button type="button" onClick={() => decideApproval(approval.ref, "Rejected")} className="btn btn-danger btn-sm">Return</button>
                      <button type="button" onClick={() => decideApproval(approval.ref, "Approved")} className="btn btn-primary btn-sm">Approve</button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>
      </div>
      <p className="text-xs text-slate-500">Reports and review status are browser-demo data. Photo storage, revision history and authorization are not connected to a backend.</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block space-y-1"><span className="label">{label}</span>{children}</label>;
}
