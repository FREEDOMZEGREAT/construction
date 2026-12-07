"use client";

import { useEffect, useState } from "react";
import {
  permissionCatalog,
  roleDefinitions,
  type PermissionKey,
  type RoleKey,
} from "@/lib/rbac-catalog";

const storageKey = "simbatech-demo-role-permissions-v1";

type GrantsByRole = Record<RoleKey, PermissionKey[]>;

function permissionAllowedForRole(roleKey: RoleKey, permission: PermissionKey) {
  if (roleKey === "platform_super_admin") {
    return permissionCatalog.some((item) => item.key === permission && item.group === "Platform operations");
  }
  if (roleKey === "external_stakeholder") return permission === "shared_records.read";
  return true;
}

function createDefaultGrants(): GrantsByRole {
  return roleDefinitions.reduce((grants, role) => {
    grants[role.id] = [...role.permissions];
    return grants;
  }, {} as GrantsByRole);
}

function isGrantsByRole(value: unknown): value is GrantsByRole {
  if (!value || typeof value !== "object") return false;
  const grants = value as Record<string, unknown>;
  return roleDefinitions.every((role) => {
    const roleGrants = grants[role.id];
    return Array.isArray(roleGrants) && roleGrants.every((permission) => {
      if (typeof permission !== "string") return false;
      const catalogPermission = permissionCatalog.find((item) => item.key === permission);
      return catalogPermission !== undefined && permissionAllowedForRole(role.id, catalogPermission.key);
    });
  });
}

export function RolePermissionEditor() {
  const [selectedRole, setSelectedRole] = useState<RoleKey>("company_owner");
  const [grants, setGrants] = useState<GrantsByRole>(createDefaultGrants);
  const [storageReady, setStorageReady] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        if (isGrantsByRole(parsed)) {
          // Browser storage is only available after hydration.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setGrants(parsed);
        } else {
          setMessage("Saved role settings are invalid. Default role permissions are shown.");
        }
      }
    } catch (error) {
      console.error("Unable to load demo role permissions.", error);
      setMessage("Saved role settings could not be loaded. Default permissions are shown.");
    }
    setStorageReady(true);
  }, []);

  const role = roleDefinitions.find((definition) => definition.id === selectedRole) ?? roleDefinitions[1];
  const selectedPermissions = grants[selectedRole];

  function updatePermission(permission: PermissionKey, enabled: boolean) {
    setGrants((current) => ({
      ...current,
      [selectedRole]: enabled
        ? [...current[selectedRole], permission]
        : current[selectedRole].filter((granted) => granted !== permission),
    }));
    setDirty(true);
    setMessage("");
  }

  function save() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(grants));
      setDirty(false);
      setMessage("Role permissions saved in this browser demo.");
    } catch (error) {
      console.error("Unable to save demo role permissions.", error);
      setMessage("Role permissions could not be saved in browser storage.");
    }
  }

  function restoreDefaults() {
    setGrants(createDefaultGrants());
    setDirty(true);
    setMessage("Default permissions restored. Save to keep the change in this browser.");
  }

  if (!storageReady) {
    return <section className="card p-4 text-sm text-slate-500">Loading demo role permissions…</section>;
  }

  const groups = [...new Set(permissionCatalog.map((permission) => permission.group))];
  const platformRole = selectedRole === "platform_super_admin";
  const externalRole = selectedRole === "external_stakeholder";

  return (
    <section className="card space-y-4 p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="text-base font-bold text-slate-900">Roles & permissions</h2>
          <p className="mt-1 max-w-3xl text-xs leading-5 text-slate-500">
            Review the 13 predefined role templates and configure their permission grants.
            Changes here are demo settings only; the backend must enforce authorization on every request.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" className="btn btn-secondary btn-sm" onClick={restoreDefaults}>Restore defaults</button>
          <button type="button" className="btn btn-primary btn-sm" onClick={save} disabled={!dirty}>Save permissions</button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(220px,0.8fr)_minmax(0,2fr)]">
        <div className="space-y-3">
          <label className="block">
            <span className="label">Role template</span>
            <select
              className="input mt-1"
              value={selectedRole}
              onChange={(event) => setSelectedRole(event.target.value as RoleKey)}
            >
              {roleDefinitions.map((definition) => (
                <option key={definition.id} value={definition.id}>{definition.name}</option>
              ))}
            </select>
          </label>
          <div className="rounded-md bg-slate-50 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-900">{role.name}</span>
              <span className="badge badge-draft">{role.scope}</span>
            </div>
            <p className="mt-2 text-xs leading-5 text-slate-600">{role.description}</p>
            <p className="mt-3 text-[11px] text-slate-500">
              {selectedPermissions.length} of {permissionCatalog.length} permissions granted
            </p>
          </div>
        </div>

        <div className="max-h-[560px] space-y-4 overflow-y-auto pr-1">
          {groups.map((group) => (
            <fieldset key={group} className="rounded-md border border-slate-200 p-3">
              <legend className="px-1 text-xs font-bold text-slate-700">{group}</legend>
              <div className="space-y-1">
                {permissionCatalog.filter((permission) => permission.group === group).map((permission) => {
                  const checked = selectedPermissions.includes(permission.key);
                  const platformDataPermission = platformRole && !permissionAllowedForRole(selectedRole, permission.key);
                  const externalRestriction = externalRole && permission.key !== "shared_records.read";
                  return (
                    <label key={permission.key} className="flex items-start gap-2 rounded px-2 py-1.5 hover:bg-slate-50">
                      <input
                        type="checkbox"
                        className="mt-0.5 accent-emerald-700"
                        checked={checked}
                        onChange={(event) => updatePermission(permission.key, event.target.checked)}
                        disabled={platformDataPermission || externalRestriction}
                      />
                      <span className="min-w-0 flex-1 text-xs text-slate-700">{permission.label}</span>
                      {"sensitive" in permission && permission.sensitive && (
                        <span className="shrink-0 text-[9px] font-semibold uppercase tracking-wide text-amber-700">Sensitive</span>
                      )}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>
      </div>

      <div className="rounded-md border border-brand-amber-100 bg-brand-amber-50 px-3 py-2 text-xs leading-5 text-brand-amber-800">
        {platformRole
          ? "Platform support is separate from customer data access. Exceptional support access must be time-limited, approved by a different platform user, scoped, and audited."
          : externalRole
            ? "External users require an explicit project share and can view only the individual records shared with them."
            : "Auditor access is read-only by default. Financial and transaction permissions are marked sensitive and should be granted only when authorized."}
      </div>

      {message && (
        <p role="status" className="text-xs text-slate-600">{message}</p>
      )}
      {dirty && <p className="text-[11px] text-amber-700">Unsaved changes</p>}
      {!dirty && <p className="text-[11px] text-slate-400">Role configuration is stored in this browser only.</p>}
    </section>
  );
}
