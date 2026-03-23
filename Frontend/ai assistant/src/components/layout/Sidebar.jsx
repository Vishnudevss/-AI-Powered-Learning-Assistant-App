import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/Authcontext";
import {
  LayoutDashboard,
  FileText,
  User,
  LogOut,
  BrainCircuit,
  BookOpen,
  X,
} from "lucide-react";

const Sidebar = ({ isSidebarOpen, toggleSidebar }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navLinks = [
    { to: "/dashboard", icon: LayoutDashboard, text: "Dashboard" },
    { to: "/documents", icon: FileText, text: "Documents" },
    { to: "/flashcards", icon: BookOpen, text: "Flashcards" },
    { to: "/profile", icon: User, text: "Profile" },
  ];

  return (
    <>
      {/*Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300 ${isSidebarOpen
            ? "opacity-100 visible"
            : "opacity-0 invisible pointer-events-none"
          }`}
        onClick={toggleSidebar}
        aria-hidden="true"
      />

      {/*Sidebar*/}
      <aside
        className={`fixed top-0 left-0 h-full w-64 
        bg-white border-r border-slate-200 
        z-50 flex flex-col
        md:relative md:translate-x-0
        transition-transform duration-300 ease-in-out 
${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        {/* ===== Logo Section ===== */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-linear-to-r from-emerald-400 to-teal-500 flex items-center justify-center text-white shadow-md">
              <BrainCircuit size={18} strokeWidth={2.5} />
            </div>
            <h1 className="text-sm font-semibold text-slate-800 whitespace-nowrap">
              AI Learning Assistant
            </h1>
          </div>

          {/* Close button (mobile only) */}
          <button
            onClick={toggleSidebar}
            className="md:hidden p-1.5 rounded-lg hover:bg-slate-100 transition"
          >
            <X size={20} />
          </button>
        </div>

        {/*Navigation*/}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={toggleSidebar}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 ${isActive
                  ? "bg-linear-to-r from-emerald-500 to-teal-500 text-white shadow-md"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <link.icon
                    size={18}
                    strokeWidth={2.5}
                    className={`transition-transform duration-200 ${!isActive && "group-hover:scale-110"
                      }`}
                  />
                  {link.text}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/*Logout Section*/}
        <div className="px-4 py-5 border-t border-slate-100">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-2.5 text-sm font-medium text-slate-600 rounded-xl hover:bg-red-50 hover:text-red-600 transition duration-200"
          >
            <LogOut size={18} strokeWidth={2.5} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;