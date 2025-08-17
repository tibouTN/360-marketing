import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  HomeIcon,
  UserGroupIcon,
  ChartBarIcon,
  CurrencyDollarIcon,
  CircleStackIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

export default function Sidebar() {
  const { canAccessPage, currentUser, roles } = useAuth();

  const allLinks = [
    { to: "/", name: "Home", Icon: HomeIcon, page: "home" },
    { to: "/clients", name: "Clients", Icon: UserGroupIcon, page: "clients" },
    { to: "/stats", name: "My Stats", Icon: ChartBarIcon, page: "stats" },
    { to: "/expenses", name: "Expenses", Icon: CurrencyDollarIcon, page: "expenses" },
    { to: "/database", name: "Database", Icon: CircleStackIcon, page: "database" },
    { to: "/calendar", name: "Calendar", Icon: CalendarIcon, page: "calendar" },
  ];

  // Filter links based on user permissions
  const visibleLinks = allLinks.filter(link => canAccessPage(link.page));

  return (
    <aside className="w-72 bg-white border-r shadow-sm">
      <div className="p-6 flex items-center gap-3">
        <img src="/logo.png" alt="logo" className="h-10" />
        <span className="font-bold text-lg text-red-600">UNITECH</span>
      </div>
      
      {/* User Role Display */}
      <div className="px-6 pb-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-sm">{currentUser.avatar}</span>
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
            <p className="text-xs text-gray-500">{roles[currentUser.role]?.name}</p>
          </div>
        </div>
      </div>

      <nav className="px-4 pt-4">
        {visibleLinks.map(({ to, name, Icon, page }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md mb-2 ${
                isActive ? "bg-red-50 text-red-600 font-medium" : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <Icon className="w-5 h-5" />
            <span className="text-sm">{name}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
