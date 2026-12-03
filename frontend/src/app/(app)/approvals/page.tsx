"use client";

import { useMemo, useState } from "react";
import { useDemoWorkspace, type DemoApproval } from "@/lib/demo-workspace";

type ApprovalFilter = "All" | DemoApproval["type"];

const filters: ApprovalFilter[] = ["All", "PO", "MR", "BUD", "EXP", "DSR"];

export default function ApprovalsPage() {
  const { workspace, decideApproval } = useDemoWorkspace();
  const [filter, setFilter] = useState<ApprovalFilter>("All");
  const approvals = useMemo(
    () => workspace.approvals.filter((approval) => filter === "All" || approval.type === filter),
    [workspace.approvals, filter],
  );
  const pendingCount = workspace.approvals.filter((approval) => approval.status === "Pending").length;
  const overdueCount = workspace.approvals.filter((approval) => approval.status === "Pending" && approval.overdue).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900">Approvals Inbox</h1>
          <p className="mt-1 text-xs text-slate-500">{pendingCount} pending · {overdueCount} overdue · demo approval queue</p>
        </div>
        <div className="flex flex-wrap gap-1.5" aria-label="Filter approvals by type">
          {filters.map((type) => {
            const count = type === "All"
              ? workspace.approvals.length
              : workspace.approvals.filter((approval) => approval.type === type).length;
            return (
              <button
                type="button"
                key={type}
                onClick={() => setFilter(type)}
                aria-pressed={filter === type}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                  filter === type ? "bg-brand-green text-white" : "bg-white text-slate-600 ring-1 ring-slate-200"
                }`}
              >
                {type} · {count}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-2">
        {approvals.map((approval) => (
          (() => {
            const progressItem = approval.progressItemNo
              ? workspace.progressItems.find((item) => item.itemNo === approval.progressItemNo)
              : undefined;
            const overLimit = Boolean(progressItem && progressItem.cumulative > progressItem.contractQty);
            return (
              <article
                key={approval.ref}
                className={`card flex flex-col gap-3 border-l-2 p-3 sm:flex-row sm:items-center ${
                  approval.overdue && approval.status === "Pending" ? "border-l-brand-red" : "border-l-brand-amber"
                }`}
              >
                <span className="badge badge-pending self-start">{approval.type}</span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-sm font-bold text-slate-900">{approval.ref} · {approval.title}</h2>
                  <p className="mt-1 text-xs text-slate-500">{approval.project} · Submitted by {approval.submitter} · {approval.age} ago</p>
                  {overLimit && <p className="mt-1 text-xs font-semibold text-brand-red-700">Over-measurement: variation authorization is required before approval.</p>}
                </div>
                <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <span className="font-mono text-sm font-bold text-slate-900">{approval.amount}</span>
                  <span className={`badge ${approval.status === "Approved" ? "badge-active" : approval.status === "Rejected" ? "badge-rejected" : approval.status === "Returned" ? "badge-hold" : "badge-pending"}`}>
                    {approval.status}
                  </span>
                </div>
                {approval.status === "Pending" && (
                  <div className="flex shrink-0 gap-1.5">
                    <button type="button" onClick={() => decideApproval(approval.ref, "Returned")} className="btn btn-secondary btn-sm">Return</button>
                    <button type="button" onClick={() => decideApproval(approval.ref, "Rejected")} className="btn btn-danger btn-sm">Reject</button>
                    {!overLimit && <button type="button" onClick={() => decideApproval(approval.ref, "Approved")} className="btn btn-primary btn-sm">Approve</button>}
                  </div>
                )}
              </article>
            );
          })()
        ))}
        {approvals.length === 0 && <p className="card p-8 text-center text-sm text-slate-500">No approvals in this category.</p>}
      </div>
      <p className="text-xs text-slate-500">Approval actions update the local demo state only; real role checks and audit events require the backend.</p>
    </div>
  );
}
