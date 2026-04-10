"use client";

import { Users, Zap, Target, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Leads Totales",
    value: "12,847",
    change: "+23.5%",
    trend: "up",
    icon: Users,
    color: "neon-blue",
  },
  {
    label: "Tasa de Conversión",
    value: "34.2%",
    change: "+4.1%",
    trend: "up",
    icon: Target,
    color: "neon-green",
  },
  {
    label: "Extracciones Hoy",
    value: "1,234",
    change: "+12.8%",
    trend: "up",
    icon: Zap,
    color: "neon-blue",
  },
  {
    label: "ROI Mensual",
    value: "$45.2K",
    change: "+18.3%",
    trend: "up",
    icon: TrendingUp,
    color: "neon-green",
  },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={cn(
            "group relative overflow-hidden rounded-2xl p-5",
            "bg-card/40 backdrop-blur-xl border border-border/50",
            "hover:border-neon-blue/30 transition-all duration-300",
            "hover:shadow-[0_0_30px_rgba(59,130,246,0.15)]"
          )}
        >
          {/* Background gradient glow */}
          <div
            className={cn(
              "absolute -top-10 -right-10 w-24 h-24 rounded-full blur-2xl opacity-20 transition-opacity group-hover:opacity-40",
              stat.color === "neon-blue" ? "bg-neon-blue" : "bg-neon-green"
            )}
          />

          <div className="relative flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-2 text-3xl font-bold text-foreground tracking-tight">
                {stat.value}
              </p>
              <div className="mt-2 flex items-center gap-1">
                <span
                  className={cn(
                    "text-sm font-semibold",
                    stat.color === "neon-blue"
                      ? "text-neon-blue"
                      : "text-neon-green"
                  )}
                >
                  {stat.change}
                </span>
                <span className="text-xs text-muted-foreground">
                  vs mes pasado
                </span>
              </div>
            </div>
            <div
              className={cn(
                "flex items-center justify-center w-12 h-12 rounded-xl transition-all",
                "bg-gradient-to-br",
                stat.color === "neon-blue"
                  ? "from-neon-blue/20 to-neon-blue/5"
                  : "from-neon-green/20 to-neon-green/5",
                "group-hover:scale-110 group-hover:rotate-3"
              )}
            >
              <stat.icon
                className={cn(
                  "w-6 h-6",
                  stat.color === "neon-blue"
                    ? "text-neon-blue"
                    : "text-neon-green"
                )}
              />
            </div>
          </div>

          {/* Mini sparkline visualization */}
          <div className="mt-4 flex items-end gap-1 h-8">
            {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95].map((height, i) => (
              <div
                key={i}
                className={cn(
                  "flex-1 rounded-sm transition-all duration-300",
                  stat.color === "neon-blue" ? "bg-neon-blue/30" : "bg-neon-green/30",
                  "group-hover:bg-opacity-50"
                )}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
