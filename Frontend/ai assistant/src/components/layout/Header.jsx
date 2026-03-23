import React from "react";
import { useAuth } from "../../context/Authcontext";
import { Bell, User, Menu } from "lucide-react";

const Header = ({ toggleSidebar }) => {
  const { user } = useAuth();

  return (
    <header className="bg-white h-16 px-6 flex items-center justify-between border-b border-slate-200 shadow-sm">

      {/* LEFT */}
      <div className="flex items-center gap-4">
        <button
          onClick={toggleSidebar}
          className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition duration-200"
          aria-label="Toggle sidebar"
        >
          <Menu size={24} className="text-slate-600" />
        </button>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-6">

        {/* Notification */}
        <button className="relative p-2 rounded-full hover:bg-slate-100 transition duration-200 group">
          <Bell
            size={20}
            strokeWidth={2}
            className="text-slate-600 group-hover:scale-110 transition-transform"
          />

          {/* Green Dot */}
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-white"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 cursor-pointer hover:bg-slate-50 px-3 py-1.5 rounded-xl transition duration-200">

          {/* Avatar */}
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white shadow-md">
            <User size={18} strokeWidth={2.5} />
          </div>

          {/* User Info */}
          <div className="leading-tight">
            <p className="text-sm font-semibold text-slate-800">
              {user?.username || "Alex"}
            </p>
            <p className="text-xs text-slate-500">
              {user?.email || "alex@timetoprogram.com"}
            </p>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;