"use client";

import { useState } from "react";

interface SidebarProps {
  activePage: string;
  onNavigate: (page: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export default function Sidebar({
  activePage,
  onNavigate,
  isCollapsed,
  onToggleCollapse,
}: SidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    { id: "home", icon: "🏠", label: "Home" },
    { id: "contributors", icon: "👥", label: "Contributors" },
    { id: "wallet", icon: "💰", label: "Connect Wallet" },
    { id: "voting", icon: "🗳️", label: "Voting" },
    { id: "contribute", icon: "✏️", label: "Contribute" },
  ];

  const handleNavClick = (pageId: string) => {
    onNavigate(pageId);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="fixed top-4 left-4 z-50 lg:hidden bg-green-700 text-white rounded-full px-4 py-2 shadow-lg"
        onClick={() => setIsMobileOpen(!isMobileOpen)}
      >
        ☰ Menu
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed lg:static top-0 left-0 bottom-0 bg-white shadow-xl flex flex-col z-40 transition-all duration-300 ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        } ${isCollapsed ? "lg:w-24 p-4" : "lg:w-72 p-8"} w-72 p-8`}
      >
        {/* Mobile close button */}
        <button
          className="absolute top-4 right-4 text-2xl lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        >
          ×
        </button>

        {/* Desktop collapse toggle */}
        <button
          className="hidden lg:flex absolute -right-3 top-8 bg-green-700 text-white rounded-full w-6 h-6 items-center justify-center shadow-lg hover:bg-green-800 transition-colors z-50"
          onClick={onToggleCollapse}
          title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? "›" : "‹"}
        </button>

        {/* Logo */}
        <div
          className={`font-bold text-green-700 mb-10 transition-all ${
            isCollapsed ? "text-2xl text-center" : "text-3xl"
          }`}
        >
          {isCollapsed ? (
            <div>
              L<span className="text-blue-600 text-sm block">D</span>
            </div>
          ) : (
            <>
              luo
              <span className="text-blue-600 text-base font-normal">
                dictionary
              </span>
            </>
          )}
        </div>

        {/* Menu items */}
        <ul className="flex-1 space-y-3">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-4 px-5 py-3 rounded-full font-semibold transition-all ${
                  activePage === item.id
                    ? "bg-green-700 text-white"
                    : "text-gray-800 hover:bg-blue-50"
                } ${isCollapsed ? "justify-center px-2" : ""}`}
                title={isCollapsed ? item.label : ""}
              >
                <span className="text-2xl">{item.icon}</span>
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            </li>
          ))}
        </ul>

        {/* Footer text */}
        {!isCollapsed && (
          <div className="text-sm text-gray-600 pt-6 border-t border-gray-200">
            🌿 Earn crypto by contributing
          </div>
        )}
      </aside>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}
    </>
  );
}
