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

const storageKey = "simbatech-construct-demo-v1";

export type BoqSection = {
  id: string;
  name: string;
  total: number;
  items: BoqItem[];
};

export type DemoProject = Project & {
  client?: string;
  startDate?: string;
  plannedFinish?: string;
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
  projects: DemoProject[];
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
  Partial<Pick<DemoProject, "client" | "startDate" | "plannedFinish">>;

type NewSiteReport = Omit<SiteReport, "id" | "status">;
type NewMaterialRequest = Omit<MaterialRequest, "id" | "ref" | "status">;

type WorkspaceContextValue = {
  workspace: WorkspaceState;
  hydrated: boolean;
  persistenceError: string;
  createProject: (input: NewProject) => DemoProject;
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
  projects: initialProjects.map((project) => ({ ...project })),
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

function isWorkspaceState(value: unknown): value is WorkspaceState {
  if (!value || typeof value !== "object") return false;
  const state = value as Partial<WorkspaceState>;
  return (
    state.version === 1 &&
    Array.isArray(state.projects) &&
    Array.isArray(state.boqSections) &&
    Array.isArray(state.budgetRows) &&
    Array.isArray(state.warehouseItems) &&
    Array.isArray(state.approvals) &&
    Array.isArray(state.expenses) &&
    Array.isArray(state.progressItems) &&
    Array.isArray(state.siteReports) &&
    Array.isArray(state.stockMovements) &&
    Array.isArray(state.materialRequests)
  );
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
        if (isWorkspaceState(parsed)) {
          // Browser storage is only available after hydration; restore it once before mutations.
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setWorkspace(parsed);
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
    const project: DemoProject = {
      ...input,
      id: crypto.randomUUID(),
      ref: createReference("PRJ", workspace.projects.length + 1),
      pm: "You",
      budgetUsed: 0,
      progress: 0,
      status: "Planning",
    };
    setWorkspace((current) => ({ ...current, projects: [project, ...current.projects] }));
    return project;
  }, [workspace.projects.length]);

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

