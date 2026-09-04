import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const AdminSidebar = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    {
      name: "Dashboard",
      path: "/admin/dashboard",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="w-5 h-5"
        >
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
      ),
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="w-5 h-5"
        >
          <path d="M6 3h12l3 5-9 13L3 8l3-5Z" />
          <path d="M3 8h18" />
          <path d="m8 3 4 5 4-5" />
        </svg>
      ),
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="w-5 h-5"
        >
          <path d="M6 2h12v4H6z" />
          <path d="M4 6h16v16H4z" />
          <path d="M8 10h8" />
          <path d="M8 14h8" />
          <path d="M8 18h5" />
        </svg>
      ),
    },

    // Coupons
    {
      name: "Coupons",
      path: "/admin/coupons",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="w-5 h-5"
        >
          <path d="M20 12a2.5 2.5 0 0 0 0-5H4a2.5 2.5 0 0 0 0 5 2.5 2.5 0 0 0 0 5h16a2.5 2.5 0 0 0 0-5" />
          <path d="M12 7v10" />
          <path d="M8.5 9.5h.01" />
          <path d="M15.5 14.5h.01" />
        </svg>
      ),
    },

    {
      name: "Users",
      path: "/admin/users",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="w-5 h-5"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  const handleNavigation = () => {
    setMobileOpen(false);
  };

  const SidebarContent = () => (
    <>
      <div className="px-7 pt-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white text-black flex items-center justify-center font-black text-lg">
            C
          </div>

          <div>
            <h1 className="text-xl font-bold tracking-[0.18em]">
              CLOTHIFY
            </h1>

            <p className="text-[10px] text-white/40 uppercase tracking-[0.25em] mt-1">
              Admin Studio
            </p>
          </div>
        </div>
      </div>

      <div className="px-7 mt-12 mb-4">
        <p className="text-[10px] uppercase tracking-[0.25em] text-white/30 font-semibold">
          Store Management
        </p>
      </div>

      <nav className="px-4 flex flex-col gap-1">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            onClick={handleNavigation}
            className={({ isActive }) =>
              `group relative flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-300 ${
                isActive
                  ? "bg-white text-black shadow-lg shadow-black/20"
                  : "text-white/60 hover:text-white hover:bg-white/[0.06]"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className={`transition-transform duration-300 group-hover:scale-110 ${
                    isActive ? "text-black" : "text-white/50"
                  }`}
                >
                  {item.icon}
                </span>

                <span className="text-sm font-medium tracking-wide">
                  {item.name}
                </span>

                {isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-black" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto px-4 pb-6">
        <div className="border-t border-white/10 pt-5">

          <div className="mx-1 mb-4 rounded-2xl bg-white/[0.05] border border-white/[0.06] p-4">
            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-sm font-semibold">
                A
              </div>

              <div className="min-w-0">
                <p className="text-sm font-semibold truncate">
                  Administrator
                </p>

                <p className="text-xs text-white/35 mt-0.5">
                  Store Manager
                </p>
              </div>

            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-3 py-3.5 rounded-2xl border border-white/10 text-white/60 hover:text-white hover:bg-white/[0.06] transition-all duration-300"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="w-5 h-5"
            >
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
              <path d="M21 3v18" />
            </svg>

            <span className="text-sm font-medium">
              Sign out
            </span>
          </button>

        </div>
      </div>
    </>
  );

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        type="button"
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-4 left-4 z-50 w-11 h-11 rounded-2xl bg-[#171717] text-white flex items-center justify-center shadow-xl"
        aria-label="Open admin menu"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          className="w-5 h-5"
        >
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </svg>
      </button>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="md:hidden fixed inset-0 z-[60] bg-black/50 backdrop-blur-[2px]"
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={`md:hidden fixed left-0 top-0 z-[70] w-[285px] h-screen bg-[#111111] text-white flex flex-col transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="absolute right-5 top-5 w-9 h-9 rounded-xl bg-white/10 text-white/70 hover:text-white hover:bg-white/15 flex items-center justify-center"
          aria-label="Close admin menu"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="w-5 h-5"
          >
            <path d="M6 6l12 12" />
            <path d="M18 6L6 18" />
          </svg>
        </button>

        <SidebarContent />
      </aside>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex w-[270px] min-h-screen bg-[#111111] text-white flex-col border-r border-white/10">
        <SidebarContent />
      </aside>
    </>
  );
};

export default AdminSidebar;