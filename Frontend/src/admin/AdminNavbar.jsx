import { useAuth } from "../context/AuthContext";

const AdminNavbar = () => {
  const { user } = useAuth();

  const adminName = user?.name || "Administrator";

  return (
    <header className="bg-[#f8f8f6] border-b border-black/[0.08] px-5 sm:px-8 lg:px-10 py-5">
      <div className="flex items-center justify-between gap-6">

        {/* Page Context */}
        <div className="min-w-0">

          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] uppercase tracking-[0.22em] text-gray-400 font-semibold">
              CLOTHIFY
            </span>

            <span className="text-gray-300">/</span>

            <span className="text-[10px] uppercase tracking-[0.18em] text-gray-500 font-semibold">
              Admin Studio
            </span>
          </div>

          <h2 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#171717]">
            Store Overview
          </h2>

          <p className="hidden sm:block text-sm text-gray-500 mt-1">
            Manage your fashion store with clarity.
          </p>

        </div>

        {/* Admin Identity */}
        <div className="flex items-center gap-3 sm:gap-4">

          {/* Status */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full border border-black/[0.07] bg-white">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>

            <span className="text-xs font-medium text-gray-600">
              Store Online
            </span>
          </div>

          {/* Admin Details */}
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-[#171717]">
              {adminName}
            </p>

            <p className="text-[11px] uppercase tracking-[0.12em] text-gray-400 mt-0.5">
              Administrator
            </p>
          </div>

          {/* Avatar */}
          <div className="relative">

            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-[#171717] text-white flex items-center justify-center font-semibold text-sm shadow-sm">
              {adminName.charAt(0).toUpperCase()}
            </div>

            <span className="absolute -right-0.5 -bottom-0.5 w-3 h-3 rounded-full bg-green-500 border-2 border-[#f8f8f6]"></span>

          </div>

        </div>

      </div>
    </header>
  );
};

export default AdminNavbar;