"use client";

import { useState } from "react";
import {
  Search,
  Zap,
  Bell,
  Loader2,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface HeaderProps {
  isScanning: boolean;
  onStartScan: () => void;
  searchQuery: string;
  onQueryChange: (query: string) => void;
}

export function Header({ isScanning, onStartScan, searchQuery, onQueryChange }: HeaderProps) {
  const [isFocused, setIsFocused] = useState(false);

  return (
    <header className="sticky top-0 z-40 px-6 py-4 bg-background/80 backdrop-blur-xl border-b border-border/50">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Left side - Title & Breadcrumb */}
        <div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-foreground">Extractor de Leads</span>
          </div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Lead Scraper
          </h1>
        </div>

        {/* Right side - Search & Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
          {/* Search Input */}
          <div
            className={cn(
              "relative flex-1 sm:w-80 lg:w-96 transition-all duration-300",
              isFocused && "sm:w-96 lg:w-[28rem]"
            )}
          >
            <div
              className={cn(
                "absolute inset-0 rounded-xl transition-all duration-300 pointer-events-none",
                isFocused
                  ? "shadow-[0_0_30px_rgba(59,130,246,0.3)] ring-2 ring-neon-blue/30"
                  : ""
              )}
            />
            <div className="relative flex items-center">
              <Search className="absolute left-4 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Enter industry and city..."
                value={searchQuery}
                onChange={(e) => onQueryChange(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className={cn(
                  "w-full pl-12 pr-4 py-3 rounded-xl",
                  "bg-secondary/50 border border-border/50",
                  "text-foreground placeholder:text-muted-foreground",
                  "focus:outline-none focus:border-neon-blue/50",
                  "transition-all duration-200"
                )}
              />
              {searchQuery && (
                <div className="absolute right-4 flex items-center gap-2">
                  <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 text-xs font-mono rounded bg-muted text-muted-foreground">
                    Enter
                  </kbd>
                </div>
              )}
            </div>
          </div>

          {/* Notifications */}
          <button className="hidden sm:flex items-center justify-center w-12 h-12 rounded-xl bg-secondary/50 border border-border/50 text-muted-foreground hover:text-foreground hover:bg-secondary hover:border-neon-blue/30 transition-all relative group">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-neon-green" />
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-neon-blue/10 to-transparent pointer-events-none" />
          </button>

          {/* Main CTA Button */}
          <button
            onClick={onStartScan}
            disabled={isScanning}
            className={cn(
              "relative flex items-center justify-center gap-3 px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300",
              "bg-gradient-to-r from-neon-blue via-neon-blue to-neon-green",
              "text-white",
              "hover:shadow-[0_0_40px_rgba(59,130,246,0.5),0_0_60px_rgba(74,222,128,0.3)]",
              "active:scale-[0.98]",
              "disabled:opacity-80 disabled:cursor-not-allowed",
              "overflow-hidden group"
            )}
          >
            {/* Animated background */}
            <div className="absolute inset-0 bg-gradient-to-r from-neon-green via-neon-blue to-neon-green opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[length:200%_100%] animate-gradient" />
            
            {/* Glow effect */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-blue to-neon-green opacity-50 blur-xl group-hover:opacity-75 transition-opacity" />
            
            {/* Content */}
            <span className="relative flex items-center gap-2">
              {isScanning ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Extrayendo Leads...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Iniciar Extracción Automática</span>
                  <Zap className="w-4 h-4" />
                </>
              )}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
