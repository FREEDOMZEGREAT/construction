import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar
          breadcrumb={
            <>
              <span className="text-slate-400">Simbatech Trading PLC</span>
              <span className="text-slate-300">/</span>
              <strong className="font-bold text-slate-900">Dashboard</strong>
            </>
          }
        />
        <main className="flex-1 overflow-auto bg-slate-50 p-4">{children}</main>
      </div>
    </div>
  );
}
