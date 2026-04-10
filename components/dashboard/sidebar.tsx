"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Search,
  Users,
  Settings,
  BarChart3,
  Database,
  Zap,
  HelpCircle,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", active: true },
  { icon: Search, label: "Extractor", active: false },
  { icon: Users, label: "Leads", active: false },
  { icon: Database, label: "CRM", active: false },
  { icon: BarChart3, label: "Analytics", active: false },
  { icon: Zap, label: "Automations", active: false },
];

const bottomItems = [
  { icon: Settings, label: "Settings" },
  { icon: HelpCircle, label: "Help" },
  { icon: LogOut, label: "Logout" },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [activeItem, setActiveItem] = useState("Dashboard");

  return (
    <aside
      className={cn(
        "relative flex flex-col h-screen bg-sidebar/50 backdrop-blur-xl border-r border-sidebar-border/50 transition-all duration-300 ease-out",
        collapsed ? "w-20" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 p-6 border-b border-sidebar-border/50">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-green">
          <Zap className="w-5 h-5 text-white" />
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-neon-blue to-neon-green opacity-50 blur-lg" />
        </div>
        {!collapsed && (
          <span className="text-xl font-bold tracking-tight text-foreground">
            Adnexum
          </span>
        )}
      </div>

      {/* Collapse Toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 z-10 flex items-center justify-center w-6 h-6 rounded-full bg-secondary border border-border hover:bg-muted transition-colors"
      >
        {collapsed ? (
          <ChevronRight className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronLeft className="w-4 h-4 text-muted-foreground" />
        )}
      </button>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2">
        {navItems.map((item) => {
          const isActive = activeItem === item.label;
          return (
            <button
              key={item.label}
              onClick={() => setActiveItem(item.label)}
              className={cn(
                "group relative flex items-center gap-3 w-full px-3 py-3 rounded-xl transition-all duration-200",
                isActive
                  ? "bg-gradient-to-r from-neon-blue/20 to-neon-green/10 text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
              )}
            >
              {/* Active indicator glow */}
              {isActive && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-full bg-neon-blue shadow-[0_0_12px_2px] shadow-neon-blue" />
              )}
              <item.icon
                className={cn(
                  "w-5 h-5 transition-colors",
                  isActive ? "text-neon-blue" : "group-hover:text-neon-blue"
                )}
              />
              {!collapsed && (
                <span className="text-sm font-medium">{item.label}</span>
              )}
              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-r from-neon-blue/5 to-transparent pointer-events-none" />
            </button>
          );
        })}
      </nav>

      {/* Stats Card */}
      {!collapsed && (
        <div className="mx-3 mb-4 p-4 rounded-2xl bg-gradient-to-br from-secondary/80 to-secondary/40 backdrop-blur-sm border border-border/50">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Leads Today
            </span>
            <span className="flex items-center gap-1 text-xs font-semibold text-neon-green">
              <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
              Live
            </span>
          </div>
          <div className="text-3xl font-bold text-foreground">2,847</div>
          <div className="flex items-center gap-1 mt-1 text-xs text-neon-green">
            <span>+12.5%</span>
            <span className="text-muted-foreground">vs yesterday</span>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <div className="px-3 py-4 border-t border-sidebar-border/50 space-y-1">
        {bottomItems.map((item) => (
          <button
            key={item.label}
            className="group flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-all duration-200"
          >
            <item.icon className="w-5 h-5 group-hover:text-neon-blue transition-colors" />
            {!collapsed && (
              <span className="text-sm font-medium">{item.label}</span>
            )}
          </button>
        ))}
      </div>

      {/* User Profile */}
      <div className="px-3 py-4 border-t border-sidebar-border/50">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue/30 to-neon-green/30 flex items-center justify-center">
            <span className="text-sm font-bold text-foreground">JD</span>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-neon-green border-2 border-sidebar" />
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-sm font-semibold text-foreground truncate">
                John Doe
              </div>
              <div className="text-xs text-muted-foreground truncate">
                Pro Plan
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
