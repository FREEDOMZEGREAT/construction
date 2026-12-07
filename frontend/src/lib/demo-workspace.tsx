"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  approvals as initialApprovals,
  boqSections as initialBoqSections,
  budgetRows as initialBudgetRows,
  expenses as initialExpenses,
  progressItems as initialProgressItems,
  projects as initialProjects,
  warehouseItems as initialWarehouseItems,
  type Approval,
  type BoqItem,
  type BudgetRow,
  type Expense,
  type ProgressItem,
  type Project,
  type WarehouseItem,
} from "@/lib/mock-data";
import { roleDefinitions, type RoleKey } from "@/lib/rbac-catalog";

const storageKey = "simbatech-construct-demo-v1";

export type BoqSection = {
  id: string;
  name: string;
  total: number;
  items: BoqItem[];
};

export type DemoProject = Project & {
  client?: string;
  description?: string;
  contractReference?: string;
  currency?: string;
  startDate?: string;
  plannedFinish?: string;
  branch?: string;
  costCenter?: string;
  archivedAt?: string;
};

export type DemoOrganization = {
  name: string;
  email: string;
  phone: string;
  address: string;
  website: string;
  country: string;
  currency: string;
  timeZone: string;
  dateFormat: string;
  language: string;
  logoFileName: string;
};

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  role: RoleKey;
  status: "Active" | "Inactive" | "Pending";
};

export type OrganizationUnit = {
  id: string;
  name: string;
  code?: string;
  location?: string;
};

export type ProjectSite = {
  id: string;
  projectId: string;
  name: string;
  location: string;
};

export type ProjectTeamMember = {
  id: string;
  projectId: string;
  userId: string;
  role: RoleKey;
};

export type ProjectStakeholder = {
  id: string;
  projectId: string;
  name: string;
  email: string;
  type: "Client" | "Consultant" | "Subcontractor" | "Supplier" | "Other";
};

export type ProjectActivity = {
  id: string;
  projectId: string;
  action: string;
  summary: string;
  occurredAt: string;
};

export type DemoApproval = Approval & {
  status: "Pending" | "Approved" | "Rejected" | "Returned";
  budgetCategory?: string;
  revisedBudget?: number;
  expenseRef?: string;
  materialRequestRef?: string;
  siteReportId?: string;
  progressItemNo?: string;
};

export type SiteReport = {
  id: string;
  date: string;
  site: string;
  weather: string;
  workforce: number;
  workforceBreakdown: string;
  visitors: string;
  equipment: string;
  materials: string;
  activities: string;
  delays: string;
  safetyIncident: string;
  remarks: string;
  attachmentNames: string[];
  approvalRef?: string;
  status: "Draft" | "Pending" | "Approved";
};

export type MaterialRequest = {
  id: string;
  ref: string;
  project: string;
  material: string;
  quantity: number;
  unit: string;
  requiredDate: string;
  reason: string;
  status: "Pending" | "Approved" | "Rejected" | "Returned";
};

export type StockMovement = {
  id: string;
  date: string;
  type: "Receipt" | "Issue";
  material: string;
  quantity: number;
  project: string;
};

export type WorkspaceState = {
  organization: DemoOrganization;
  users: DemoUser[];
  departments: OrganizationUnit[];
  branches: OrganizationUnit[];
  costCenters: OrganizationUnit[];
  projects: DemoProject[];
  projectSites: ProjectSite[];
  projectTeamMembers: ProjectTeamMember[];
  projectStakeholders: ProjectStakeholder[];
  projectActivities: ProjectActivity[];
  boqSections: BoqSection[];
  budgetRows: BudgetRow[];
  warehouseItems: WarehouseItem[];
  approvals: DemoApproval[];
  expenses: Expense[];
  progressItems: ProgressItem[];
  siteReports: SiteReport[];
  stockMovements: StockMovement[];
  materialRequests: MaterialRequest[];
  version: 1;
};

type NewProject = Pick<DemoProject, "name" | "type" | "location" | "contractValue"> &
  Partial<Pick<DemoProject, "client" | "description" | "contractReference" | "currency" | "startDate" | "plannedFinish" | "branch" | "costCenter">>;

type NewSiteReport = Omit<SiteReport, "id" | "status">;
type NewMaterialRequest = Omit<MaterialRequest, "id" | "ref" | "status">;

type WorkspaceContextValue = {
  workspace: WorkspaceState;
  hydrated: boolean;
  persistenceError: string;
  createProject: (input: NewProject) => DemoProject;
  updateProject: (id: string, updates: Partial<Pick<DemoProject, "name" | "type" | "location" | "client" | "description" | "contractReference" | "contractValue" | "currency" | "startDate" | "plannedFinish" | "status">>) => void;
  archiveProject: (id: string) => void;
  addProjectSite: (projectId: string, name: string, location: string) => void;
  addProjectTeamMember: (projectId: string, userId: string, role: RoleKey) => void;
  addProjectStakeholder: (projectId: string, name: string, email: string, type: ProjectStakeholder["type"]) => void;
  updateOrganization: (organization: DemoOrganization) => void;
  addOrganizationUnit: (kind: "departments" | "branches" | "costCenters", input: Omit<OrganizationUnit, "id">) => void;
  inviteUser: (input: Pick<DemoUser, "name" | "email" | "role">) => void;
  setUserRole: (id: string, role: RoleKey) => void;
  setUserStatus: (id: string, status: DemoUser["status"]) => void;
  addBoqItem: (sectionId: string, input: Omit<BoqItem, "id" | "itemNo" | "total">) => void;
  createMaterialRequest: (request: NewMaterialRequest) => void;
  requestBudgetRevision: (category: string, amount: number, reason: string) => void;
  receiveMaterial: (code: string, quantity: number, project: string) => void;
  issueMaterial: (code: string, quantity: number, project: string) => void;
  addSiteReport: (report: NewSiteReport, asDraft: boolean) => void;
  addProgressMeasurement: (itemNo: string, quantity: number) => void;
  addExpense: (input: Omit<Expense, "ref" | "status">) => void;
  decideApproval: (ref: string, decision: "Approved" | "Rejected" | "Returned") => void;
  resetDemoData: () => void;
};

const initialState: WorkspaceState = {
  organization: {
    name: "Simbatech Trading PLC",
    email: "info@simbatech.com",
    phone: "+251 11 000 0000",
    address: "Addis Ababa, Ethiopia",
    website: "",
    country: "Ethiopia",
    currency: "ETB",
    timeZone: "Africa/Addis_Ababa",
    dateFormat: "YYYY-MM-DD",
    language: "English",
    logoFileName: "",
  },
  users: [
    { id: "u1", name: "Netsanet Degu", email: "netsanet.d@simbatechconstruct.com", role: "company_owner", status: "Active" },
    { id: "u2", name: "Dawit Girmay", email: "dawit.g@simbatech.com", role: "procurement_officer", status: "Active" },
    { id: "u3", name: "Meron Haile", email: "meron.h@simbatech.com", role: "quantity_surveyor", status: "Active" },
    { id: "u4", name: "Yonas Alemu", email: "yonas.a@simbatech.com", role: "project_engineer", status: "Active" },
    { id: "u5", name: "Hanna Bekele", email: "hanna.b@simbatech.com", role: "finance_officer", status: "Active" },
    { id: "u6", name: "Abel Kebede", email: "abel.k@simbatech.com", role: "hr_workforce_officer", status: "Active" },
    { id: "u7", name: "Tigist Worku", email: "tigist.w@simbatech.com", role: "storekeeper", status: "Inactive" },
  ],
  departments: [
    { id: "department-1", name: "Construction" },
    { id: "department-2", name: "Finance" },
  ],
  branches: [
    { id: "branch-1", name: "Addis Ababa Head Office", location: "Addis Ababa" },
  ],
  costCenters: [
    { id: "cost-center-1", code: "CC-001", name: "General Projects" },
  ],
  projects: initialProjects.map((project) => ({ ...project })),
  projectSites: initialProjects.map((project) => ({
    id: `${project.id}-site-1`,
    projectId: project.id,
    name: "Primary Site",
    location: project.location,
  })),
  projectTeamMembers: [],
  projectStakeholders: [],
  projectActivities: [],
  boqSections: initialBoqSections.map((section) => ({
    ...section,
    items: section.items.map((item) => ({ ...item })),
  })) as BoqSection[],
  budgetRows: initialBudgetRows.map((row) => ({ ...row })),
  warehouseItems: initialWarehouseItems.map((item) => ({ ...item })),
  approvals: initialApprovals.map((approval) => ({
    ...approval,
    status: "Pending",
    siteReportId: approval.ref === "DSR-28Nov" ? "report-1" : undefined,
  })),
  expenses: initialExpenses.map((expense) => ({ ...expense })),
  progressItems: initialProgressItems.map((item) => ({ ...item })),
  siteReports: [
    { id: "report-1", date: "2026-11-28", site: "Tower A · F8", weather: "Sunny", workforce: 48, workforceBreakdown: "12 masons, 24 laborers, 12 steel fixers", visitors: "", equipment: "Tower crane T1", materials: "Concrete, reinforcement steel", activities: "Floor 8 columns concrete pour completed.", delays: "Crane downtime 90 minutes.", safetyIncident: "None", remarks: "", attachmentNames: [], approvalRef: "DSR-28Nov", status: "Pending" },
    { id: "report-2", date: "2026-11-27", site: "Tower A · F8", weather: "Partly cloudy", workforce: 46, workforceBreakdown: "Site team", visitors: "", equipment: "Tower crane T1", materials: "Rebar", activities: "Rebar installation continued on floor 8.", delays: "None", safetyIncident: "None", remarks: "", attachmentNames: [], status: "Approved" },
  ],
  stockMovements: [
    { id: "movement-1", date: "2026-11-28", type: "Issue", material: "T16 Reinforcement Steel", quantity: 1200, project: "Bole Skyview" },
    { id: "movement-2", date: "2026-11-27", type: "Receipt", material: "OPC 42.5 Cement", quantity: 400, project: "Bole Skyview" },
  ],
  materialRequests: [],
  version: 1,
};

function normalizeWorkspaceState(value: unknown): WorkspaceState | null {
  if (!value || typeof value !== "object") return null;
  const state = value as Partial<WorkspaceState>;
  if (
    state.version !== 1 ||
    !Array.isArray(state.projects) ||
    !Array.isArray(state.boqSections) ||
    !Array.isArray(state.budgetRows) ||
    !Array.isArray(state.warehouseItems) ||
    !Array.isArray(state.approvals) ||
    !Array.isArray(state.expenses) ||
    !Array.isArray(state.progressItems) ||
    !Array.isArray(state.siteReports) ||
    !Array.isArray(state.stockMovements) ||
    !Array.isArray(state.materialRequests)
  ) return null;

  const savedOrganization = state.organization && typeof state.organization === "object"
    ? { ...initialState.organization, ...state.organization }
    : initialState.organization;
  return {
    ...initialState,
    ...state,
    organization: savedOrganization,
    users: Array.isArray(state.users) ? state.users : initialState.users,
    departments: Array.isArray(state.departments) ? state.departments : initialState.departments,
    branches: Array.isArray(state.branches) ? state.branches : initialState.branches,
    costCenters: Array.isArray(state.costCenters) ? state.costCenters : initialState.costCenters,
    projectSites: Array.isArray(state.projectSites) ? state.projectSites : initialState.projectSites,
    projectTeamMembers: Array.isArray(state.projectTeamMembers) ? state.projectTeamMembers : [],
    projectStakeholders: Array.isArray(state.projectStakeholders) ? state.projectStakeholders : [],
    projectActivities: Array.isArray(state.projectActivities) ? state.projectActivities : [],
  };
}

function createReference(prefix: string, sequence: number) {
  return `${prefix}-${new Date().getFullYear()}-${String(sequence).padStart(3, "0")}`;
}

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export function DemoWorkspaceProvider({ children }: { children: ReactNode }) {
  const [workspace, setWorkspace] = useState(initialState);
  const [hydrated, setHydrated] = useState(false);
  const [persistenceError, setPersistenceError] = useState("");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed: unknown = JSON.parse(saved);
        const restored = normalizeWorkspaceState(parsed);
        if (restored) {
          // Browser storage is only available after hydration; restore it once before mutations.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setWorkspace(restored);
        } else {
          setPersistenceError("Saved demo data is invalid. The sample workspace has been restored.");
        }
      }
    } catch (error) {
      console.error("Unable to load saved demo workspace.", error);
      setPersistenceError("Saved demo data could not be loaded. Changes may not persist in this browser.");
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(workspace));
    } catch (error) {
      console.error("Unable to save demo workspace.", error);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- Surface storage failures to the demo UI.
      setPersistenceError("Browser storage is unavailable. Changes will be lost when this page closes.");
    }
  }, [hydrated, workspace]);

  const createProject = useCallback((input: NewProject) => {
    const existingReferences = new Set(workspace.projects.map((project) => project.ref));
    let sequence = workspace.projects.length + 1;
    let ref = createReference("PRJ", sequence);
    while (existingReferences.has(ref)) {
      sequence += 1;
      ref = createReference("PRJ", sequence);
    }
    const id = crypto.randomUUID();
    const project: DemoProject = {
      ...input,
      id,
      ref,
      pm: "You",
      budgetUsed: 0,
      progress: 0,
      status: "Planning",
      currency: input.currency ?? workspace.organization.currency,
    };
    setWorkspace((current) => ({
      ...current,
      projects: [project, ...current.projects],
      projectSites: [{
        id: crypto.randomUUID(),
        projectId: id,
        name: "Primary Site",
        location: project.location,
      }, ...current.projectSites],
      projectActivities: [{
        id: crypto.randomUUID(),
        projectId: id,
        action: "Project created",
        summary: `${project.ref} created in the browser demo.`,
        occurredAt: new Date().toISOString(),
      }, ...current.projectActivities],
    }));
    return project;
  }, [workspace.organization.currency, workspace.projects]);

  const updateProject = useCallback((
    id: string,
    updates: Partial<Pick<DemoProject, "name" | "type" | "location" | "client" | "description" | "contractReference" | "contractValue" | "currency" | "startDate" | "plannedFinish" | "status">>,
  ) => {
    setWorkspace((current) => {
      const project = current.projects.find((item) => item.id === id);
      if (!project || project.archivedAt) throw new Error("Project is not available for editing.");
      const updatedProject = { ...project, ...updates };
      return {
        ...current,
        projects: current.projects.map((item) => item.id === id ? updatedProject : item),
        projectActivities: [{
          id: crypto.randomUUID(),
          projectId: id,
          action: "Project details updated",
          summary: `Updated ${Object.keys(updates).join(", ")}.`,
          occurredAt: new Date().toISOString(),
        }, ...current.projectActivities],
      };
    });
  }, []);

  const archiveProject = useCallback((id: string) => {
    setWorkspace((current) => {
      const project = current.projects.find((item) => item.id === id);
      if (!project) throw new Error("Project could not be found.");
      if (project.archivedAt) return current;
      const archivedAt = new Date().toISOString();
      return {
        ...current,
        projects: current.projects.map((item) =>
          item.id === id ? { ...item, status: "Closed", archivedAt } : item,
        ),
        projectActivities: [{
          id: crypto.randomUUID(),
          projectId: id,
          action: "Project archived",
          summary: `${project.ref} was archived and retained for historical reporting.`,
          occurredAt: archivedAt,
        }, ...current.projectActivities],
      };
    });
  }, []);

  const addProjectSite = useCallback((projectId: string, name: string, location: string) => {
    const normalizedName = name.trim();
    const normalizedLocation = location.trim();
    if (!normalizedName || !normalizedLocation) throw new Error("Enter a site name and location.");
    setWorkspace((current) => {
      const project = current.projects.find((item) => item.id === projectId);
      if (!project || project.archivedAt) throw new Error("Project is not available for site updates.");
      if (current.projectSites.some((site) => site.projectId === projectId && site.name.toLowerCase() === normalizedName.toLowerCase())) {
        throw new Error("This project already has a site with that name.");
      }
      const site: ProjectSite = { id: crypto.randomUUID(), projectId, name: normalizedName, location: normalizedLocation };
      return {
        ...current,
        projectSites: [site, ...current.projectSites],
        projectActivities: [{
          id: crypto.randomUUID(),
          projectId,
          action: "Project site added",
          summary: `${site.name} · ${site.location}`,
          occurredAt: new Date().toISOString(),
        }, ...current.projectActivities],
      };
    });
  }, []);

  const addProjectTeamMember = useCallback((projectId: string, userId: string, role: RoleKey) => {
    setWorkspace((current) => {
      const user = current.users.find((item) => item.id === userId && item.status === "Active");
      const project = current.projects.find((item) => item.id === projectId && !item.archivedAt);
      if (!user || !project) throw new Error("Choose an active user and an open project.");
      if (current.projectTeamMembers.some((member) => member.projectId === projectId && member.userId === userId && member.role === role)) {
        throw new Error("This user already has that role on the project.");
      }
      const member: ProjectTeamMember = { id: crypto.randomUUID(), projectId, userId, role };
      return {
        ...current,
        projectTeamMembers: [member, ...current.projectTeamMembers],
        projectActivities: [{
          id: crypto.randomUUID(),
          projectId,
          action: "Project team updated",
          summary: `${user.name} assigned as ${role.replaceAll("_", " ")}.`,
          occurredAt: new Date().toISOString(),
        }, ...current.projectActivities],
      };
    });
  }, []);

  const addProjectStakeholder = useCallback((
    projectId: string,
    name: string,
    email: string,
    type: ProjectStakeholder["type"],
  ) => {
    const normalizedEmail = email.trim().toLowerCase();
    const normalizedName = name.trim();
    if (!normalizedName || !normalizedEmail) throw new Error("Enter the stakeholder name and email.");
    setWorkspace((current) => {
      const project = current.projects.find((item) => item.id === projectId && !item.archivedAt);
      if (!project) throw new Error("Project is not available for stakeholder updates.");
      if (current.projectStakeholders.some((stakeholder) => stakeholder.projectId === projectId && stakeholder.email.toLowerCase() === normalizedEmail)) {
        throw new Error("This stakeholder is already listed on the project.");
      }
      const stakeholder: ProjectStakeholder = {
        id: crypto.randomUUID(),
        projectId,
        name: normalizedName,
        email: normalizedEmail,
        type,
      };
      return {
        ...current,
        projectStakeholders: [stakeholder, ...current.projectStakeholders],
        projectActivities: [{
          id: crypto.randomUUID(),
          projectId,
          action: "Project stakeholder added",
          summary: `${stakeholder.name} · ${stakeholder.type}`,
          occurredAt: new Date().toISOString(),
        }, ...current.projectActivities],
      };
    });
  }, []);

  const updateOrganization = useCallback((organization: DemoOrganization) => {
    if (!organization.name.trim() || !organization.email.trim()) {
      throw new Error("Company name and business email are required.");
    }
    setWorkspace((current) => ({ ...current, organization: { ...organization, name: organization.name.trim(), email: organization.email.trim().toLowerCase() } }));
  }, []);

  const addOrganizationUnit = useCallback((
    kind: "departments" | "branches" | "costCenters",
    input: Omit<OrganizationUnit, "id">,
  ) => {
    const name = input.name.trim();
    if (!name) throw new Error("Enter a name for this organization unit.");
    if (kind === "costCenters" && !input.code?.trim()) throw new Error("Enter a cost center code.");
    setWorkspace((current) => {
      const existing = current[kind];
      const duplicate = existing.some((item) => item.name.toLowerCase() === name.toLowerCase()) ||
        (kind === "costCenters" && existing.some((item) => item.code?.toLowerCase() === input.code?.trim().toLowerCase()));
      if (duplicate) throw new Error("An organization unit with that name or code already exists.");
      const item: OrganizationUnit = {
        ...input,
        id: crypto.randomUUID(),
        name,
        ...(input.code ? { code: input.code.trim() } : {}),
      };
      return { ...current, [kind]: [item, ...existing] };
    });
  }, []);

  const inviteUser = useCallback((input: Pick<DemoUser, "name" | "email" | "role">) => {
    const name = input.name.trim();
    const email = input.email.trim().toLowerCase();
    if (!name || !email || !roleDefinitions.some((role) => role.id === input.role)) {
      throw new Error("Enter a name, valid email, and predefined role.");
    }
    setWorkspace((current) => {
      if (current.users.some((user) => user.email.toLowerCase() === email)) {
        throw new Error("A user with this email is already in the demo organization.");
      }
      return {
        ...current,
        users: [{ id: crypto.randomUUID(), name, email, role: input.role, status: "Pending" }, ...current.users],
      };
    });
  }, []);

  const setUserRole = useCallback((id: string, role: RoleKey) => {
    if (!roleDefinitions.some((definition) => definition.id === role)) throw new Error("Choose a predefined role.");
    setWorkspace((current) => ({
      ...current,
      users: current.users.map((user) => user.id === id ? { ...user, role } : user),
    }));
  }, []);

  const setUserStatus = useCallback((id: string, status: DemoUser["status"]) => {
    setWorkspace((current) => {
      const selected = current.users.find((user) => user.id === id);
      if (!selected) throw new Error("User could not be found.");
      if (selected.role === "company_owner" && status !== "Active" &&
        current.users.filter((user) => user.role === "company_owner" && user.status === "Active").length <= 1) {
        throw new Error("At least one active company owner must remain.");
      }
      return {
        ...current,
        users: current.users.map((user) => user.id === id ? { ...user, status } : user),
      };
    });
  }, []);

  const addBoqItem = useCallback((
    sectionId: string,
    input: Omit<BoqItem, "id" | "itemNo" | "total">,
  ) => {
    setWorkspace((current) => ({
      ...current,
      boqSections: current.boqSections.map((section) => {
        if (section.id !== sectionId) return section;
        const lastItem = section.items.at(-1);
        const lastNumber = lastItem?.itemNo.match(/\d+$/)?.[0];
        const sectionNumber = section.name.match(/^\d+/)?.[0] ?? section.id;
        const item: BoqItem = {
          ...input,
          id: crypto.randomUUID(),
          itemNo: lastItem && lastNumber
            ? lastItem.itemNo.replace(/\d+$/, String(Number(lastNumber) + 1))
            : `${sectionNumber}.1.1`,
          total: input.qty * input.rate,
        };
        return { ...section, items: [...section.items, item], total: section.total + item.total };
      }),
    }));
  }, []);

  const createMaterialRequest = useCallback((request: NewMaterialRequest) => {
    const ref = createReference("MR", workspace.materialRequests.length + 43);
    const materialRequest: MaterialRequest = {
      ...request,
      id: crypto.randomUUID(),
      ref,
      status: "Pending",
    };
    setWorkspace((current) => ({
      ...current,
      materialRequests: [materialRequest, ...current.materialRequests],
      approvals: [{
        ref,
        type: "MR",
        title: `${request.quantity} ${request.unit} ${request.material}`,
        project: request.project,
        submitter: "You",
        age: "now",
        amount: "—",
        overdue: false,
        status: "Pending",
        materialRequestRef: ref,
      }, ...current.approvals],
    }));
  }, [workspace.materialRequests.length]);

  const requestBudgetRevision = useCallback((category: string, amount: number, reason: string) => {
    const revision = workspace.budgetRows.find((row) => row.category === category);
    if (!revision) return;
    const ref = `BUD-${Date.now()}`;
    setWorkspace((current) => ({
      ...current,
      approvals: [{
        ref,
        type: "BUD",
        title: reason,
        project: "Bole Skyview",
        submitter: "You",
        age: "now",
        amount: `ETB ${amount.toLocaleString("en-US")}`,
        overdue: false,
        status: "Pending",
        budgetCategory: category,
        revisedBudget: amount,
      }, ...current.approvals],
    }));
  }, [workspace.budgetRows]);

  const moveStock = useCallback((code: string, quantity: number, project: string, type: StockMovement["type"]) => {
    const selected = workspace.warehouseItems.find((item) => item.code === code);
    if (!selected || !Number.isFinite(quantity) || quantity <= 0) {
      throw new Error("Choose a material and enter a quantity greater than zero.");
    }
    if (type === "Issue" && selected.available < quantity) {
      throw new Error(`Not enough stock. ${selected.available} ${selected.unit} available.`);
    }
    setWorkspace((current) => ({
      ...current,
      warehouseItems: current.warehouseItems.map((item) => {
        if (item.code !== code) return item;
        const available = type === "Receipt" ? item.available + quantity : item.available - quantity;
        const status = available <= 0 ? "Critical" : available < item.minimum ? "Low" : "OK";
        const unitValue = item.available > 0 ? item.value / item.available : 0;
        return { ...item, available, value: Math.round(available * unitValue), status };
      }),
      stockMovements: [{
        id: crypto.randomUUID(),
        date: new Date().toISOString().slice(0, 10),
        type,
        material: selected.name,
        quantity,
        project,
      }, ...current.stockMovements],
    }));
  }, [workspace.warehouseItems]);

  const addSiteReport = useCallback((report: NewSiteReport, asDraft: boolean) => {
    const id = crypto.randomUUID();
    const status = asDraft ? "Draft" : "Pending";
    const approvalRef = asDraft ? undefined : `DSR-${report.date.replaceAll("-", "")}-${crypto.randomUUID().slice(0, 8)}`;
    setWorkspace((current) => ({
      ...current,
      siteReports: [{ ...report, id, status, approvalRef }, ...current.siteReports],
      ...(asDraft ? {} : {
        approvals: [{
          ref: approvalRef ?? id,
          type: "PROG" as const,
          title: `Daily site report — ${report.site}`,
          project: "Bole Skyview",
          submitter: "You",
          age: "now",
          amount: "—",
          overdue: false,
          status: "Pending" as const,
          siteReportId: id,
        }, ...current.approvals],
      }),
    }));
  }, []);

  const addProgressMeasurement = useCallback((itemNo: string, quantity: number) => {
    if (!Number.isFinite(quantity) || quantity <= 0) {
      throw new Error("Enter a quantity greater than zero.");
    }
    setWorkspace((current) => ({
      ...current,
      progressItems: current.progressItems.map((item) => {
        if (item.itemNo !== itemNo) return item;
        const cumulative = item.cumulative + quantity;
        const pctComplete = Math.round((cumulative / item.contractQty) * 100);
        return {
          ...item,
          thisPeriod: item.thisPeriod + quantity,
          cumulative,
          pctComplete,
          status: pctComplete > 100 ? "Over-measurement" : "Under Review",
        };
      }),
      approvals: (() => {
        const item = current.progressItems.find((progressItem) => progressItem.itemNo === itemNo);
        if (!item) return current.approvals;
        const ref = `PROG-${Date.now()}`;
        return [{
          ref,
          type: "DSR" as const,
          title: `Progress measurement ${item.itemNo} — ${quantity} ${item.unit}`,
          project: "Bole Skyview",
          submitter: "You",
          age: "now",
          amount: `${quantity} ${item.unit}`,
          overdue: false,
          status: "Pending" as const,
          progressItemNo: itemNo,
        }, ...current.approvals];
      })(),
    }));
  }, []);

  const addExpense = useCallback((input: Omit<Expense, "ref" | "status">) => {
    const ref = `EX-${String(Date.now()).slice(-6)}`;
    setWorkspace((current) => ({
      ...current,
      expenses: [{ ...input, ref, status: "Pending" }, ...current.expenses],
      approvals: [{
        ref,
        type: "EXP",
        title: input.description,
        project: "Bole Skyview",
        submitter: "You",
        age: "now",
        amount: `ETB ${input.amount.toLocaleString("en-US")}`,
        overdue: false,
        status: "Pending",
        expenseRef: ref,
      }, ...current.approvals],
    }));
  }, []);

  const decideApproval = useCallback((
    ref: string,
    decision: DemoApproval["status"],
  ) => {
    setWorkspace((current) => {
      const approval = current.approvals.find((item) => item.ref === ref);
      if (!approval || approval.status !== "Pending") return current;
      const approvedExpense = decision === "Approved"
        ? current.expenses.find((expense) => expense.ref === approval.expenseRef)
        : undefined;
      const categoryMap: Record<string, string> = {
        Transport: "Transportation",
        "Site OH": "Site Overhead",
        Subcontract: "Subcontracting",
      };
      return {
        ...current,
        approvals: current.approvals.map((item) =>
          item.ref === ref ? { ...item, status: decision } : item,
        ),
        budgetRows: current.budgetRows.map((row) => {
          if (
            decision === "Approved" &&
            approval.type === "BUD" &&
            approval.budgetCategory === row.category &&
            approval.revisedBudget !== undefined
          ) {
            return { ...row, approved: approval.revisedBudget, remaining: approval.revisedBudget - row.actual };
          }
          const expenseCategory = approvedExpense ? categoryMap[approvedExpense.category] ?? approvedExpense.category : "";
          if (approvedExpense && expenseCategory === row.category) {
            const actual = row.actual + approvedExpense.amount;
            return { ...row, actual, remaining: row.approved - actual, forecast: Math.max(row.forecast, actual) };
          }
          return row;
        }),
        expenses: current.expenses.map((expense) => {
          if (approval.expenseRef !== expense.ref) return expense;
          return {
            ...expense,
            status: decision === "Approved" ? "Approved" : decision === "Rejected" ? "Rejected" : "Pending",
          };
        }),
        materialRequests: current.materialRequests.map((request) => {
          if (approval.materialRequestRef !== request.ref) return request;
          return { ...request, status: decision };
        }),
        siteReports: current.siteReports.map((report) => {
          if (approval.siteReportId !== report.id) return report;
          return { ...report, status: decision === "Approved" ? "Approved" : "Pending" };
        }),
        progressItems: current.progressItems.map((item) => {
          if (approval.progressItemNo !== item.itemNo) return item;
          if (decision === "Approved" && item.cumulative <= item.contractQty) {
            return { ...item, status: "Approved" };
          }
          return item;
        }),
      };
    });
  }, []);

  const resetDemoData = useCallback(() => {
    setWorkspace({
      ...initialState,
      projects: initialState.projects.map((project) => ({ ...project })),
      boqSections: initialState.boqSections.map((section) => ({
        ...section,
        items: section.items.map((item) => ({ ...item })),
      })),
      budgetRows: initialState.budgetRows.map((row) => ({ ...row })),
      warehouseItems: initialState.warehouseItems.map((item) => ({ ...item })),
      approvals: initialState.approvals.map((approval) => ({ ...approval })),
      expenses: initialState.expenses.map((expense) => ({ ...expense })),
      progressItems: initialState.progressItems.map((item) => ({ ...item })),
      siteReports: initialState.siteReports.map((report) => ({ ...report })),
      stockMovements: initialState.stockMovements.map((movement) => ({ ...movement })),
      materialRequests: initialState.materialRequests.map((request) => ({ ...request })),
    });
  }, []);

  const value = useMemo<WorkspaceContextValue>(() => ({
    workspace,
    hydrated,
    persistenceError,
    createProject,
    addBoqItem,
    createMaterialRequest,
    requestBudgetRevision,
    receiveMaterial: (code, quantity, project) => moveStock(code, quantity, project, "Receipt"),
    issueMaterial: (code, quantity, project) => moveStock(code, quantity, project, "Issue"),
    addSiteReport,
    addProgressMeasurement,
    addExpense,
    decideApproval,
    resetDemoData,
  }), [
    workspace,
    hydrated,
    persistenceError,
    createProject,
    addBoqItem,
    createMaterialRequest,
    requestBudgetRevision,
    moveStock,
    addSiteReport,
    addProgressMeasurement,
    addExpense,
    decideApproval,
    resetDemoData,
  ]);

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
}

export function DemoWorkspaceNotice() {
  const { persistenceError } = useDemoWorkspace();
  return (
    <div
      role={persistenceError ? "status" : undefined}
      className={`mb-3 rounded-md border px-3 py-2 text-xs ${
        persistenceError
          ? "border-brand-amber-100 bg-brand-amber-50 text-brand-amber-700"
          : "border-slate-200 bg-white text-slate-500"
      }`}
    >
      {persistenceError || "Demo workspace · Sample data is saved in this browser only. It is not connected to the production API."}
    </div>
  );
}

export function useDemoWorkspace() {
  const context = useContext(WorkspaceContext);
  if (!context) throw new Error("useDemoWorkspace must be used within DemoWorkspaceProvider.");
  return context;
}

