"use client";

import { useState, useEffect } from "react";
import {
  MessageCircle,
  Send,
  MapPin,
  Phone,
  CheckCircle2,
  Loader2,
  ExternalLink,
  MoreHorizontal,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Lead {
  id: number;
  nombre: string;
  telefono: string;
  direccion: string;
  status: "new" | "loading" | "sent";
  timestamp: string;
}

const initialLeads: Lead[] = [
  {
    id: 1,
    nombre: "Restaurante El Buen Sabor",
    telefono: "+52 55 1234 5678",
    direccion: "Av. Insurgentes Sur 1234, CDMX",
    status: "sent",
    timestamp: "hace 2 min",
  },
  {
    id: 2,
    nombre: "Café Premium Artesanal",
    telefono: "+52 55 8765 4321",
    direccion: "Calle Reforma 567, Polanco",
    status: "sent",
    timestamp: "hace 3 min",
  },
  {
    id: 3,
    nombre: "Tacos Don Pancho",
    telefono: "+52 55 2468 1357",
    direccion: "Av. Universidad 890, Coyoacán",
    status: "new",
    timestamp: "hace 5 min",
  },
  {
    id: 4,
    nombre: "Pizzería Napoli Express",
    telefono: "+52 55 1357 2468",
    direccion: "Blvd. Miguel de Cervantes 234",
    status: "new",
    timestamp: "hace 7 min",
  },
  {
    id: 5,
    nombre: "Sushi Master MX",
    telefono: "+52 55 9876 5432",
    direccion: "Av. Masaryk 456, Polanco",
    status: "new",
    timestamp: "hace 8 min",
  },
];

const newLeadNames = [
  "Bar La Cervecería",
  "Mariscos El Puerto",
  "Antojitos Doña María",
  "Panadería San José",
  "Carnitas El Güero",
  "Tortas Gigantes",
  "Comida Casera Lupita",
  "Birria Don Toño",
];

export function LeadsTable({ isScanning, leads: externalLeads }: { isScanning: boolean, leads: Lead[] }) {
  const [sendingId, setSendingId] = useState<number | null>(null);
  const [leadsState, setLeadsState] = useState<Lead[]>([]);

  useEffect(() => {
    setLeadsState(externalLeads);
  }, [externalLeads]);

  const leads = leadsState;

  const handleSendToCRM = async (id: number) => {
    setSendingId(id);
    await new Promise((resolve) => setTimeout(resolve, 1200));
    setLeads((prev) =>
      prev.map((lead) => (lead.id === id ? { ...lead, status: "sent" } : lead))
    );
    setSendingId(null);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-card/40 backdrop-blur-xl border border-border/50">
      {/* Glassmorphism effect layer */}
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/5 via-transparent to-neon-green/5 pointer-events-none" />

      {/* Header */}
      <div className="relative flex items-center justify-between px-6 py-4 border-b border-border/50">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-semibold text-foreground">
            Leads Extraídos
          </h2>
          <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-neon-blue/20 text-neon-blue border border-neon-blue/30">
            {leads.length} resultados
          </span>
        </div>
        {isScanning && (
          <div className="flex items-center gap-2">
            <div className="relative flex items-center justify-center w-2 h-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-neon-green opacity-75 animate-ping" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-neon-green" />
            </div>
            <span className="text-sm font-medium text-neon-green">
              Escaneando en vivo...
            </span>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="relative overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/30">
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Nombre
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Teléfono (WhatsApp)
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Dirección
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                CRM
              </th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/20">
            {leads.map((lead, index) => (
              <tr
                key={lead.id}
                className={cn(
                  "group transition-all duration-300 hover:bg-secondary/30",
                  index === 0 && isScanning && "animate-pulse bg-neon-green/5"
                )}
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue/20 to-neon-green/10 border border-border/50 group-hover:border-neon-blue/30 transition-colors">
                      <span className="text-sm font-bold text-neon-blue">
                        {lead.nombre.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-medium text-foreground group-hover:text-neon-blue transition-colors">
                        {lead.nombre}
                      </div>
                      <div className="text-xs text-muted-foreground">
                        {lead.timestamp}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <a
                    href={`https://wa.me/${lead.telefono.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neon-green/10 text-neon-green border border-neon-green/20 hover:bg-neon-green/20 hover:border-neon-green/40 transition-all group/link"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm font-medium">{lead.telefono}</span>
                    <ExternalLink className="w-3 h-3 opacity-0 group-hover/link:opacity-100 transition-opacity" />
                  </a>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground group-hover:text-foreground transition-colors">
                    <MapPin className="w-4 h-4 text-neon-blue/60" />
                    <span>{lead.direccion}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center">
                    {lead.status === "sent" ? (
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neon-green/10 text-neon-green">
                        <CheckCircle2 className="w-4 h-4" />
                        <span className="text-xs font-medium">Enviado</span>
                      </div>
                    ) : (
                      <button
                        onClick={() => handleSendToCRM(lead.id)}
                        disabled={sendingId === lead.id}
                        className={cn(
                          "relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                          "bg-gradient-to-r from-neon-blue/20 to-neon-green/20 text-foreground",
                          "border border-neon-blue/30 hover:border-neon-blue/60",
                          "hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]",
                          "disabled:opacity-50 disabled:cursor-not-allowed"
                        )}
                      >
                        {sendingId === lead.id ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>Enviando...</span>
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4" />
                            <span>Enviar</span>
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center">
                    <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="relative flex items-center justify-between px-6 py-4 border-t border-border/50">
        <span className="text-sm text-muted-foreground">
          Mostrando {leads.length} de {leads.length} leads
        </span>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-sm font-medium rounded-lg bg-secondary/50 text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
            Anterior
          </button>
          <button className="px-3 py-1.5 text-sm font-medium rounded-lg bg-neon-blue/20 text-neon-blue border border-neon-blue/30 hover:bg-neon-blue/30 transition-colors">
            Siguiente
          </button>
        </div>
      </div>
    </div>
  );
}
