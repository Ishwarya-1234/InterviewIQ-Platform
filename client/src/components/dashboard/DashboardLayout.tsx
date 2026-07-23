import { useState } from "react";
import DashboardSidebar from "./DashboardSidebar";
import DashboardNavbar from "./DashboardNavbar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

function DashboardLayout({ children }: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const toggleSidebar = () => setSidebarCollapsed((prev) => !prev);

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <DashboardSidebar
        isCollapsed={sidebarCollapsed}
        onToggle={toggleSidebar}
      />
      <div
        className={
          "flex-1 flex flex-col transition-all duration-300 " +
          (sidebarCollapsed ? "ml-16" : "ml-64")
        }
      >
        <DashboardNavbar />
        <main className="flex-1 p-6 overflow-auto">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
