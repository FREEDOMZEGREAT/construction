"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { formatCompact } from "@/lib/utils";
import { useDemoWorkspace } from "@/lib/demo-workspace";

type ProjectFilter = "All" | "Planning" | "Active" | "On Hold" | "Completed";

const filters: ProjectFilter[] = ["All", "Planning", "Active", "On Hold", "Completed"];

export default function ProjectsPage() {
  const { workspace, createProject } = useDemoWorkspace();
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const projects = useMemo(() => workspace.projects.filter((project) => {
    const matchesStatus = filter === "All" || project.status === filter;
    const query = search.trim().toLowerCase();
    const matchesSearch = !query ||
      `${project.name} ${project.ref} ${project.location} ${project.client || ""}`.toLowerCase().includes(query);
    return matchesStatus && matchesSearch;
  }), [workspace.projects, filter, search]);

  const counts = useMemo(() => ({
    All: workspace.projects.length,
    Planning: workspace.projects.filter((project) => project.status === "Planning").length,
    Active: workspace.projects.filter((project) => project.status === "Active").length,
    "On Hold": workspace.projects.filter((project) => project.status === "On Hold").length,
    Completed: workspace.projects.filter((project) => project.status === "Completed").length,
  }), [workspace.projects]);

  function handleCreateProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const data = new FormData(event.currentTarget);
    const contractValue = Number(data.get("contractValue"));
    if (!Number.isFinite(contractValue) || contractValue < 0) {
      setError("Enter a valid contract amount of zero or more.");
      return;
    }

    createProject({
      name: String(data.get("name")).trim(),
      type: String(data.get("type")),
      location: String(data.get("location")).trim(),
      client: String(data.get("client")).trim(),
      contractValue,
      startDate: String(data.get("startDate")),
      plannedFinish: String(data.get("plannedFinish")),
    });
    event.currentTarget.reset();
    setShowForm(false);
  }

  const activeCount = counts.Active + counts.Planning;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-xl font-extrabold tracking-tight text-slate-900">Projects</h1>
          <p className="mt-1 text-xs text-slate-500">
            {workspace.projects.length} projects · {activeCount} active or planning · {counts["On Hold"]} on hold
          </p>
        </div>
        <button type="button" onClick={() => setShowForm((open) => !open)} className="btn btn-primary self-start sm:self-auto">
          {showForm ? "Close form" : "+ New Project"}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreateProject} className="card grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-3">
          <div className="sm:col-span-2 lg:col-span-3">
            <h2 className="font-display text-base font-bold text-slate-900">Create project</h2>
            <p className="mt-1 text-xs text-slate-500">A project reference is generated automatically. Data is saved in this browser demo.</p>
          </div>
          <Field label="Project name"><input className="input" name="name" required maxLength={120} placeholder="e.g. Addis Ababa Office Block" /></Field>
          <Field label="Project type">
            <select className="input" name="type" defaultValue="Building">
              {["Building", "Road", "Bridge", "Infrastructure", "Other"].map((type) => <option key={type}>{type}</option>)}
            </select>
          </Field>
          <Field label="Client / employer"><input className="input" name="client" maxLength={120} placeholder="Client organization" /></Field>
          <Field label="Location"><input className="input" name="location" required maxLength={120} placeholder="City, region or site" /></Field>
          <Field label="Contract amount (ETB)"><input className="input" name="contractValue" type="number" min="0" step="0.01" required placeholder="0.00" /></Field>
          <Field label="Start date"><input className="input" name="startDate" type="date" /></Field>
          <Field label="Planned completion"><input className="input" name="plannedFinish" type="date" /></Field>
          {error && <p role="alert" className="text-sm text-brand-red-700 sm:col-span-2 lg:col-span-3">{error}</p>}
          <div className="flex gap-2 sm:col-span-2 lg:col-span-3">
            <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">Cancel</button>
            <button type="submit" className="btn btn-primary">Create project</button>
          </div>
        </form>
      )}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5" aria-label="Filter projects by status">
          {filters.map((status) => (
            <button
              type="button"
              key={status}
              onClick={() => setFilter(status)}
              aria-pressed={filter === status}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                filter === status ? "bg-brand-green text-white" : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              {status} · {counts[status]}
            </button>
          ))}
        </div>
        <input
          aria-label="Search projects"
          className="input max-w-sm"
          placeholder="Search projects, reference or location"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      <div className="overflow-x-auto rounded-lg">
        <div className="tbl min-w-[850px]">
          <table className="w-full">
            <thead>
              <tr>
                <th>Project</th><th>Reference</th><th>Type</th><th>Location</th><th>Client</th>
                <th className="text-right">Contract (ETB)</th><th>Progress</th><th>Status</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td><Link href={`/projects/${project.id}`} className="font-bold text-slate-900 hover:text-brand-green">{project.name}</Link></td>
                  <td className="font-mono text-xs text-slate-500">{project.ref}</td>
                  <td>{project.type}</td>
                  <td>{project.location}</td>
                  <td>{project.client || "—"}</td>
                  <td className="num font-bold">{formatCompact(project.contractValue)}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-14 overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full rounded-full bg-brand-green" style={{ width: `${Math.min(project.progress, 100)}%` }} />
                      </div>
                      <span className="text-xs text-slate-500">{project.progress}%</span>
                    </div>
                  </td>
                  <td><StatusBadge status={project.status} /></td>
                </tr>
              ))}
              {projects.length === 0 && (
                <tr><td colSpan={8} className="py-8 text-center text-sm text-slate-500">No projects match this search.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      <p className="text-xs text-slate-500">Project records and changes are stored locally in this demo browser.</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block space-y-1"><span className="label">{label}</span>{children}</label>;
}

function StatusBadge({ status }: { status: string }) {
  const style = status === "Active" ? "badge-active"
    : status === "Planning" ? "badge-pending"
    : status === "On Hold" ? "badge-hold"
    : status === "Completed" || status === "Closed" ? "badge-paid"
    : "badge-draft";
  return <span className={`badge ${style}`}>{status}</span>;
}
