// ============================================================
// Mock data — simulates backend responses for demo/presentation.
// All data is Ethiopian-context: ETB currency, Addis Ababa, etc.
// ============================================================

export const currentUser = {
  id: "u1",
  name: "Netsanet Degu",
  role: "Company Owner",
  initials: "ND",
  email: "netsanet.d@simbatechconstruct.com",
};

export const organization = {
  name: "Simbatech Trading PLC",
  projectsCount: 12,
  activeProjects: 10,
};

export const kpis = {
  activeProjects: 12,
  totalContractValue: "ETB 4.2M",
  budgetUtilization: 78,
  pendingApprovals: 5,
};

export type Project = {
  id: string;
  name: string;
  ref: string;
  type: string;
  location: string;
  pm: string;
  contractValue: number;
  budgetUsed: number;
  progress: number;
  status: "Draft" | "Planning" | "Active" | "On Hold" | "Completed" | "Closed" | "Cancelled";
};

export const projects: Project[] = [
  { id: "p1", name: "Bole Skyview Tower", ref: "PRJ-2026-014", type: "Building", location: "Addis Ababa", pm: "S.T.", contractValue: 1800000, budgetUsed: 86, progress: 64, status: "Active" },
  { id: "p2", name: "Kazanchis Road", ref: "PRJ-2026-015", type: "Road", location: "Addis Ababa", pm: "D.G.", contractValue: 1200000, budgetUsed: 52, progress: 42, status: "Active" },
  { id: "p3", name: "Adama Warehouse", ref: "PRJ-2026-016", type: "Building", location: "Adama", pm: "M.H.", contractValue: 850000, budgetUsed: 34, progress: 28, status: "Active" },
  { id: "p4", name: "Hawassa Bridge", ref: "PRJ-2026-017", type: "Bridge", location: "Hawassa", pm: "Y.A.", contractValue: 340000, budgetUsed: 94, progress: 88, status: "Active" },
  { id: "p5", name: "Mekelle Office Block", ref: "PRJ-2026-018", type: "Building", location: "Mekelle", pm: "A.K.", contractValue: 620000, budgetUsed: 12, progress: 8, status: "On Hold" },
];

export type BoqItem = {
  id: string;
  itemNo: string;
  description: string;
  unit: string;
  qty: number;
  rate: number;
  total: number;
};

export const boqSections = [
  { id: "s1", name: "1. Preliminaries", total: 245000, items: [] },
  { id: "s2", name: "2. Substructure", total: 980000, items: [] },
  {
    id: "s3",
    name: "3. Superstructure",
    total: 2019550,
    items: [
      { id: "i1", itemNo: "3.2.1", description: "T16 bars grade 60 — columns", unit: "kg", qty: 8420, rate: 95.5, total: 804110 },
      { id: "i2", itemNo: "3.2.2", description: "T10 bars grade 60 — stirrups", unit: "kg", qty: 3200, rate: 98.0, total: 313600 },
      { id: "i3", itemNo: "3.2.3", description: "R6 mesh — slab reinforcement", unit: "m²", qty: 1840, rate: 425.0, total: 782000 },
      { id: "i4", itemNo: "3.2.4", description: "Binding wire — 1.6mm", unit: "kg", qty: 125, rate: 48.0, total: 6000 },
      { id: "i5", itemNo: "3.2.5", description: "Spacer bars — 25mm cover", unit: "pcs", qty: 2400, rate: 4.5, total: 10800 },
      { id: "i6", itemNo: "3.2.6", description: "Lap bars T12 — lap zones", unit: "kg", qty: 1120, rate: 92.0, total: 103040 },
    ] as BoqItem[],
  },
  { id: "s4", name: "4. Finishes", total: 420000, items: [] },
  { id: "s5", name: "5. MEP", total: 380000, items: [] },
  { id: "s6", name: "6. External", total: 145000, items: [] },
];

export const boqSummary = {
  original: 5847200,
  revised: 5920400,
  variance: 73200,
  variancePct: 1.3,
  totalItems: 142,
  sections: 8,
  version: "v3 Approved",
};

export type BudgetRow = {
  category: string;
  original: number;
  approved: number;
  committed: number;
  actual: number;
  remaining: number;
  forecast: number;
};

export const budgetRows: BudgetRow[] = [
  { category: "Materials", original: 820000, approved: 845000, committed: 712400, actual: 684200, remaining: 160800, forecast: 852000 },
  { category: "Labor", original: 340000, approved: 340000, committed: 218000, actual: 210400, remaining: 129600, forecast: 338000 },
  { category: "Equipment", original: 120000, approved: 135000, committed: 94500, actual: 88200, remaining: 46800, forecast: 132000 },
  { category: "Subcontracting", original: 280000, approved: 280000, committed: 280000, actual: 245000, remaining: 35000, forecast: 278000 },
  { category: "Site Overhead", original: 85000, approved: 90000, committed: 82400, actual: 108800, remaining: -18800, forecast: 98200 },
  { category: "Transportation", original: 45000, approved: 50000, committed: 38200, actual: 36800, remaining: 13200, forecast: 48500 },
  { category: "Admin Overhead", original: 35000, approved: 35000, committed: 22000, actual: 19800, remaining: 15200, forecast: 34000 },
];

export type WarehouseItem = {
  code: string;
  name: string;
  unit: string;
  available: number;
  reserved: number;
  minimum: number;
  value: number;
  status: "OK" | "Low" | "Critical";
};

export const warehouseItems: WarehouseItem[] = [
  { code: "MAT-CMT-001", name: "OPC 42.5 Cement", unit: "bag", available: 42, reserved: 0, minimum: 100, value: 20076, status: "Critical" },
  { code: "MAT-STL-016", name: "T16 Reinforcement Steel", unit: "kg", available: 8650, reserved: 2200, minimum: 2000, value: 825325, status: "OK" },
  { code: "MAT-STL-010", name: "T10 Reinforcement Steel", unit: "kg", available: 1420, reserved: 800, minimum: 1500, value: 139160, status: "Low" },
  { code: "MAT-TIM-003", name: "Formwork Timber", unit: "m²", available: 280, reserved: 0, minimum: 150, value: 104160, status: "OK" },
  { code: "MAT-AGG-002", name: "Sand (washed)", unit: "m³", available: 18, reserved: 0, minimum: 25, value: 14400, status: "Critical" },
  { code: "MAT-AGG-020", name: "Aggregate 20mm", unit: "m³", available: 85, reserved: 12, minimum: 30, value: 68000, status: "OK" },
  { code: "MAT-BRK-001", name: "Bricks (standard)", unit: "pcs", available: 2100, reserved: 400, minimum: 2500, value: 31500, status: "Low" },
  { code: "MAT-PNT-005", name: "Paint (white emulsion)", unit: "L", available: 180, reserved: 0, minimum: 80, value: 54000, status: "OK" },
];

export type Approval = {
  ref: string;
  type: "PO" | "MR" | "BUD" | "EXP" | "DSR" | "PROG";
  title: string;
  project: string;
  submitter: string;
  age: string;
  amount: string;
  overdue: boolean;
};

export const approvals: Approval[] = [
  { ref: "PO-2026-118", type: "PO", title: "800 bags OPC Cement + 8,420 kg T16 steel", project: "Bole Skyview", submitter: "D.G.", age: "3d", amount: "ETB 1,148,450", overdue: true },
  { ref: "MR-2026-042", type: "MR", title: "Sand 25m³ + Aggregate 40m³ for floor 9", project: "Bole Skyview", submitter: "S.T.", age: "1d", amount: "ETB 52,500", overdue: false },
  { ref: "BUD-v3", type: "BUD", title: "Budget revision — Site Overhead +25,000 ETB", project: "Bole Skyview", submitter: "S.T.", age: "6h", amount: "+ETB 25,000", overdue: false },
  { ref: "EX-0418", type: "EXP", title: "Truck hire — 4 days", project: "Bole Skyview", submitter: "M.H.", age: "2h", amount: "ETB 14,500", overdue: false },
  { ref: "DSR-28Nov", type: "DSR", title: "Daily Site Report — 28 Nov", project: "Bole Skyview", submitter: "Y.A.", age: "2h", amount: "—", overdue: false },
];

export type Expense = {
  ref: string;
  description: string;
  category: string;
  amount: number;
  date: string;
  payee: string;
  status: "Approved" | "Pending" | "Rejected";
};

export const expenses: Expense[] = [
  { ref: "EX-0418", description: "Truck hire — 4 days", category: "Transport", amount: 14500, date: "28 Nov", payee: "Fana Transport", status: "Pending" },
  { ref: "EX-0417", description: "Crane operator overtime", category: "Labor", amount: 8400, date: "27 Nov", payee: "Abebe G.", status: "Approved" },
  { ref: "EX-0416", description: "Site office supplies", category: "Site OH", amount: 4200, date: "26 Nov", payee: "Bole Stationery", status: "Approved" },
  { ref: "EX-0415", description: "Concrete cube test — lab", category: "Subcontract", amount: 6800, date: "25 Nov", payee: "Addis Lab Services", status: "Approved" },
  { ref: "EX-0414", description: "Diesel — generator 3 days", category: "Equipment", amount: 12600, date: "24 Nov", payee: "Total Ethiopia", status: "Approved" },
  { ref: "EX-0413", description: "Site security — monthly", category: "Site OH", amount: 28000, date: "22 Nov", payee: "Securitas Ethiopia", status: "Approved" },
  { ref: "EX-0412", description: "Water tanker — 5 loads", category: "Transport", amount: 7500, date: "20 Nov", payee: "Akaki Water", status: "Rejected" },
];

export type Notification = {
  id: string;
  type: "success" | "error" | "warning" | "info";
  title: string;
  description: string;
  time: string;
  isNew: boolean;
};

export const notifications: Notification[] = [
  { id: "n1", type: "success", title: "BOQ v3 approved", description: "Version 3 is now the active budget baseline for Bole Skyview Tower.", time: "28 Nov 09:14", isNew: true },
  { id: "n2", type: "error", title: "Budget overrun alert", description: "Site Overhead actual ETB 108,800 exceeds approved ETB 90,000 by 21%.", time: "28 Nov 08:42", isNew: true },
  { id: "n3", type: "warning", title: "Low stock warning", description: "Cement OPC 42.5 (42 bags) below minimum (100) at Kaliti Main Warehouse.", time: "28 Nov 07:30", isNew: true },
  { id: "n4", type: "warning", title: "Approval overdue", description: "PO-2026-118 pending 3 days. Escalation triggered.", time: "28 Nov 06:00", isNew: true },
  { id: "n5", type: "info", title: "Site report submitted", description: "Daily site report for 28 Nov submitted by Yonas A. for Bole Skyview Tower.", time: "27 Nov 17:45", isNew: false },
  { id: "n6", type: "info", title: "Contract deadline approaching", description: "Contract CNT-2026-003 completion in 32 days. Verify remaining scope.", time: "27 Nov 09:00", isNew: false },
  { id: "n7", type: "success", title: "IPC-006 approved and paid", description: "Payment certificate IPC-2026-006 (ETB 112,400) paid to Addis Concrete Works.", time: "26 Nov 16:20", isNew: false },
];

export type RfqSupplier = {
  name: string;
  unitPrice: number;
  deliveryDays: number;
  total: number;
  isBest: boolean;
};

export type RfqItem = {
  description: string;
  qty: string;
  suppliers: RfqSupplier[];
};

export const rfqItems: RfqItem[] = [
  {
    description: "OPC 42.5 Cement — 800 bags × 50kg",
    qty: "800 bags",
    suppliers: [
      { name: "National Cement", unitPrice: 478, deliveryDays: 5, total: 382400, isBest: false },
      { name: "Messebo", unitPrice: 485, deliveryDays: 8, total: 388000, isBest: false },
      { name: "Derba", unitPrice: 462, deliveryDays: 3, total: 369600, isBest: true },
      { name: "Habesha", unitPrice: 471, deliveryDays: 6, total: 376800, isBest: false },
    ],
  },
  {
    description: "T16 Reinforcement Steel — 8,420 kg",
    qty: "8,420 kg",
    suppliers: [
      { name: "National Cement", unitPrice: 92.5, deliveryDays: 5, total: 778850, isBest: true },
      { name: "Messebo", unitPrice: 0, deliveryDays: 0, total: 0, isBest: false },
      { name: "Derba", unitPrice: 95.0, deliveryDays: 3, total: 799900, isBest: false },
      { name: "Habesha", unitPrice: 94.2, deliveryDays: 6, total: 793164, isBest: false },
    ],
  },
];

export type ProgressItem = {
  itemNo: string;
  description: string;
  unit: string;
  contractQty: number;
  prevCum: number;
  thisPeriod: number;
  cumulative: number;
  pctComplete: number;
  status: "Approved" | "Over-measurement" | "Under Review";
};

export const progressItems: ProgressItem[] = [
  { itemNo: "3.1.1", description: "Concrete grade 25 — columns F1-F8", unit: "m³", contractQty: 220, prevCum: 142, thisPeriod: 18, cumulative: 160, pctComplete: 73, status: "Approved" },
  { itemNo: "3.1.2", description: "Concrete grade 25 — slabs F1-F8", unit: "m³", contractQty: 480, prevCum: 280, thisPeriod: 42, cumulative: 322, pctComplete: 67, status: "Approved" },
  { itemNo: "3.2.1", description: "T16 bars — columns", unit: "kg", contractQty: 8420, prevCum: 5200, thisPeriod: 680, cumulative: 5880, pctComplete: 70, status: "Approved" },
  { itemNo: "3.2.3", description: "R6 mesh — slab reinforcement", unit: "m²", contractQty: 1840, prevCum: 1720, thisPeriod: 180, cumulative: 1900, pctComplete: 103, status: "Over-measurement" },
  { itemNo: "3.3.1", description: "Formwork — columns", unit: "m²", contractQty: 680, prevCum: 480, thisPeriod: 52, cumulative: 532, pctComplete: 78, status: "Approved" },
  { itemNo: "3.3.2", description: "Formwork — slabs", unit: "m²", contractQty: 1440, prevCum: 920, thisPeriod: 84, cumulative: 1004, pctComplete: 70, status: "Under Review" },
];

export type Employee = {
  name: string;
  role: string;
  mon: number;
  tue: number;
  wed: number;
  thu: number;
  fri: number;
  sat: number;
};

export const employees: Employee[] = [
  { name: "Mathias B.", role: "Crane operator", mon: 8, tue: 8, wed: 8, thu: 8, fri: 8, sat: 4 },
  { name: "Seud B.", role: "Mason — foreman", mon: 8, tue: 8, wed: 8, thu: 8, fri: 8, sat: 6 },
  { name: "Surafel D.", role: "Steel fixer", mon: 8, tue: 8, wed: 8, thu: 8, fri: 8, sat: 0 },
  { name: "Hermela M.", role: "Laborer", mon: 8, tue: 8, wed: 8, thu: 8, fri: 8, sat: 8 },
  { name: "Hailemechael T.", role: "Laborer", mon: 8, tue: 8, wed: 8, thu: 4, fri: 8, sat: 0 },
];

export const sidebarGroups = [
  {
    label: "Workspace",
    items: [
      { label: "Dashboard", href: "/dashboard", icon: "grid" },
      { label: "Projects", href: "/projects", icon: "building", badge: "12" },
      { label: "Approvals", href: "/approvals", icon: "check", badge: "5", badgeType: "red" },
    ],
  },
  {
    label: "This Project",
    items: [
      { label: "BOQ", href: "/boq", icon: "table" },
      { label: "Budget", href: "/budget", icon: "dollar" },
      { label: "Schedule", href: "/schedule", icon: "calendar" },
    ],
  },
  {
    label: "Operations",
    items: [
      { label: "Procurement", href: "/procurement", icon: "bag" },
      { label: "Materials", href: "/materials", icon: "cube" },
      { label: "Site Reports", href: "/site-reports", icon: "file" },
      { label: "Progress", href: "/progress", icon: "trending" },
      { label: "Expenses", href: "/expenses", icon: "receipt" },
    ],
  },
  {
    label: "Admin",
    items: [
      { label: "Reports", href: "/reports", icon: "bar" },
      { label: "Notifications", href: "/notifications", icon: "bell" },
      { label: "Settings", href: "/settings", icon: "gear" },
    ],
  },
];
