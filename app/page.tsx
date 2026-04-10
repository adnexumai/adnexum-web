"use client";

import { useState } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { LeadsTable } from "@/components/dashboard/leads-table";
import { Activity, Globe, Clock, Cpu } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const [isScanning, setIsScanning] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [leads, setLeads] = useState<any[]>([]);

  const handleStartScan = async () => {
    if (!searchQuery) return;
    setIsScanning(true);
    try {
      const response = await fetch("/api/scrape", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: searchQuery }),
      });
      const data = await response.json();
      if (data.leads) {
        setLeads(data.leads);
      }
    } catch (error) {
      console.error("Error scanning leads:", error);
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Animated background gradient */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[40%] -left-[20%] w-[80%] h-[80%] rounded-full bg-neon-blue/5 blur-3xl" />
        <div className="absolute -bottom-[40%] -right-[20%] w-[80%] h-[80%] rounded-full bg-neon-green/5 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-neon-blue/3 blur-3xl animate-pulse" />
      </div>

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
        {/* Header */}
        <Header isScanning={isScanning} onStartScan={handleStartScan} searchQuery={searchQuery} onQueryChange={setSearchQuery} />

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-6 space-y-6">
          {/* Live Activity Bar */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-card/30 backdrop-blur-xl border border-border/50">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className={cn(
                  "relative flex items-center justify-center w-2 h-2",
                  isScanning && "animate-pulse"
                )}>
                  {isScanning && (
                    <span className="absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75 animate-ping" />
                  )}
                  <span className={cn(
                    "relative inline-flex rounded-full h-2 w-2",
                    isScanning ? "bg-neon-green" : "bg-muted-foreground"
                  )} />
                </div>
                <span className="text-sm font-medium text-muted-foreground">
                  {isScanning ? (
                    <span className="text-neon-green">Sistema Activo</span>
                  ) : (
                    "Sistema en espera"
                  )}
                </span>
              </div>
              
              <div className="hidden sm:flex items-center gap-4 pl-6 border-l border-border/50">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Globe className="w-4 h-4 text-neon-blue" />
                  <span>México, CDMX</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 text-neon-blue" />
                  <span>Última extracción: hace 5 min</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Cpu className="w-4 h-4 text-neon-blue" />
                  <span>AI v3.2.1</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Activity className={cn(
                "w-4 h-4",
                isScanning ? "text-neon-green animate-pulse" : "text-muted-foreground"
              )} />
              <span className="text-sm font-medium text-muted-foreground">
                {isScanning ? "Extrayendo..." : "Listo"}
              </span>
            </div>
          </div>

          {/* Stats Cards */}
          <StatsCards />

          {/* Section Header */}
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-foreground">
                Resultados de Extracción
              </h2>
              <p className="text-sm text-muted-foreground">
                Leads obtenidos en tiempo real mediante IA
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 text-sm font-medium rounded-xl bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary border border-border/50 hover:border-neon-blue/30 transition-all">
                Exportar CSV
              </button>
              <button className="px-4 py-2 text-sm font-medium rounded-xl bg-neon-blue/20 text-neon-blue border border-neon-blue/30 hover:bg-neon-blue/30 transition-all">
                Filtros Avanzados
              </button>
            </div>
          </div>

          {/* Leads Table */}
          <LeadsTable isScanning={isScanning} leads={leads} />
        </div>

        {/* Footer */}
        <footer className="px-6 py-4 border-t border-border/50 bg-card/20 backdrop-blur-xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">Adnexum</span>
              <span>© 2024 • All rights reserved</span>
            </div>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <a href="#" className="hover:text-neon-blue transition-colors">
                Documentation
              </a>
              <a href="#" className="hover:text-neon-blue transition-colors">
                API
              </a>
              <a href="#" className="hover:text-neon-blue transition-colors">
                Support
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
