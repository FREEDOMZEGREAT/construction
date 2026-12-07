import { Sidebar } from "@/components/sidebar";
import { Topbar } from "@/components/topbar";
import { DemoSessionGuard } from "@/components/demo-session-guard";
import { DemoWorkspaceNotice, DemoWorkspaceProvider } from "@/lib/demo-workspace";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <DemoWorkspaceProvider>
      <DemoSessionGuard>
        <div className="flex h-screen overflow-hidden">
          <Sidebar />
          <div className="flex flex-1 flex-col overflow-hidden">
            <Topbar />
            <main className="flex-1 overflow-auto bg-slate-50 p-3 sm:p-4">
              <DemoWorkspaceNotice />
              {children}
            </main>
          </div>
        </div>
      </DemoSessionGuard>
    </DemoWorkspaceProvider>
  );
}
