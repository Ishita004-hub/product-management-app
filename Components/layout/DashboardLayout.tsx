import { Sidebar } from "./Sidebar";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen w-full bg-white">
      <Sidebar />

      <main className="min-w-0 flex-1 bg-white">{/* Your page content */}</main>
    </div>
  );
}
,