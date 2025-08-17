import React, { useState } from "react";
import { MagnifyingGlassIcon, CalendarIcon, ChevronDownIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function navbar() {
  const { currentUser, roles, switchRole, canAccessPage } = useAuth();
  const [showRoleMenu, setShowRoleMenu] = useState(false);

  return (
    <header className="bg-gradient-to-r from-red-500 to-blue-600 p-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="w-96 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white/80" />
          <input
            placeholder="Search"
            className="w-full rounded-full py-2 pl-10 pr-4 bg-white/20 text-white placeholder-white/80 focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-4 text-white">
          {/* Calendar Button - Only show if user has calendar permission */}
          {canAccessPage("calendar") && (
            <Link
              to="/calendar"
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
            >
              <CalendarIcon className="w-5 h-5" />
              <span className="text-sm font-medium">Calendar</span>
            </Link>
          )}

          {/* Role Switcher */}
          <div className="relative">
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/20 hover:bg-white/30 transition-colors"
            >
              <span className="text-sm font-medium">{roles[currentUser.role]?.name}</span>
              <ChevronDownIcon className="w-4 h-4" />
            </button>
            
            {showRoleMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg py-2 z-50">
                {Object.keys(roles).map((roleKey) => (
                  <button
                    key={roleKey}
                    onClick={() => {
                      switchRole(roleKey);
                      setShowRoleMenu(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-100 transition-colors ${
                      currentUser.role === roleKey ? "bg-red-50 text-red-600 font-medium" : "text-gray-700"
                    }`}
                  >
                    {roles[roleKey].name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="hidden md:block text-sm">{currentUser.name}</div>
          <img src="/avatar.jpg" alt="avatar" className="w-10 h-10 rounded-full border-2 border-white" />
        </div>
      </div>
    </header>
  );
}
