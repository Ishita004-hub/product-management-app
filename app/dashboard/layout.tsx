import { Sidebar } from "@/Components/layout/Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen w-full bg-white">
      <Sidebar />

      <main className="min-w-0 min-h-0 flex-1 bg-white">
        {children}
      </main>
    </div>
  );
}
