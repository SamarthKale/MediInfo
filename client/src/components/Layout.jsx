import Sidebar from "./Sidebar";

/**
 * Layout - Main app shell with sidebar + content area.
 */
export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen bg-surface-50">
      <Sidebar />
      <main className="flex-1 lg:ml-0">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
