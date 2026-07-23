import { useAuth } from "../../hooks/useAuth";

function DashboardNavbar() {
  const { user } = useAuth();

  return (
    <header className="sticky top-0 z-30 w-full h-16 bg-slate-900/80 backdrop-blur-md border-b border-slate-800">
      <div className="flex items-center justify-between h-full px-6">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-white hidden sm:block">
            Dashboard
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <button
            type="button"
            className="relative p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition cursor-pointer"
            aria-label="Notifications"
          >
            <svg
              className="w-5 h-5"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
            </svg>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-medium">
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <span className="text-sm text-slate-300 hidden md:block truncate max-w-[140px]">
              {user?.name || "User"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardNavbar;
