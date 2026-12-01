"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package, 
  Users, 
  UserSquare2, 
  ShoppingCart, 
  CheckSquare, 
  Network, 
  MessageSquare, 
  Map as MapIcon,
  FileText,
  LogOut,
  ExternalLink 
} from "lucide-react";
import { motion } from "framer-motion";
import { auth } from "@/lib/firebase";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Package, label: "Inventario", href: "/inventory" },
  { icon: ShoppingCart, label: "Ventas", href: "/sales" },
  { icon: Users, label: "Clientes", href: "/clients" },
  { icon: UserSquare2, label: "Personal / RRHH", href: "/hr" },
  { icon: CheckSquare, label: "Tareas", href: "/tasks" },
  { icon: FileText, label: "Facturación", href: "/billing" },
  { icon: Network, label: "Organigrama", href: "/org-chart" },
  { icon: MessageSquare, label: "Intranet", href: "/intranet" },
  { icon: MapIcon, label: "Mapa Mental", href: "/mind-map" },
];

export default function Sidebar() {
  const pathname = usePathname();

  if (pathname === "/login") return null;

  return (
    <motion.aside 
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed left-6 top-6 bottom-6 w-64 bg-white/5 border border-white/10 rounded-[40px] backdrop-blur-3xl z-40 p-6 flex flex-col shadow-2xl overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 to-indigo-500"></div>
      
      <div className="mb-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-900/40 font-black text-xl">N</div>
        <div>
          <span className="font-black text-lg tracking-tighter uppercase italic block leading-none">NEXUS ERP</span>
          <span className="text-[10px] text-cyan-400 font-mono">Dimensional Pulsar</span>
        </div>
      </div>

      <nav className="flex-1 space-y-1.5 overflow-y-auto no-scrollbar pr-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={`
                flex items-center gap-3 px-3.5 py-2.5 rounded-2xl transition-all group relative overflow-hidden text-xs
                ${isActive ? 'bg-white/10 text-blue-400 font-bold' : 'text-gray-400 hover:bg-white/5 hover:text-white'}
              `}>
                {isActive && (
                  <motion.div 
                    layoutId="active-pill"
                    className="absolute inset-0 bg-blue-500/10 border border-blue-500/20 rounded-2xl"
                  />
                )}
                <item.icon size={18} className={`relative z-10 ${isActive ? 'text-blue-400' : 'group-hover:scale-110 transition-transform'}`} />
                <span className="font-semibold relative z-10">{item.label}</span>
              </div>
            </Link>
          );
        })}

        {/* Portfolio Hub Interconnections */}
        <div className="pt-4 mt-4 border-t border-white/10 space-y-1">
          <span className="text-[9px] font-bold uppercase tracking-wider text-gray-500 px-3 block mb-1">Portafolio Pulsar</span>
          
          <a href="https://dimensionalpulsar-agente.static.hf.space" target="_blank"
             className="flex items-center justify-between px-3 py-1.5 rounded-xl text-[11px] text-purple-300 hover:bg-white/5 transition">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
              <span>⚡ Agente WebGPU</span>
            </span>
            <ExternalLink size={12} className="opacity-50" />
          </a>

          <a href="https://dimensionalpulsar-orderflow.static.hf.space" target="_blank"
             className="flex items-center justify-between px-3 py-1.5 rounded-xl text-[11px] text-indigo-300 hover:bg-white/5 transition">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>
              <span>📦 OrderFlow B2B</span>
            </span>
            <ExternalLink size={12} className="opacity-50" />
          </a>

          <a href="https://dimensionalpulsar-sentinel-cx.static.hf.space" target="_blank"
             className="flex items-center justify-between px-3 py-1.5 rounded-xl text-[11px] text-rose-300 hover:bg-white/5 transition">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400"></span>
              <span>🛡️ Sentinel CX</span>
            </span>
            <ExternalLink size={12} className="opacity-50" />
          </a>

          <a href="https://dimensionalpulsar-agenda.static.hf.space" target="_blank"
             className="flex items-center justify-between px-3 py-1.5 rounded-xl text-[11px] text-emerald-300 hover:bg-white/5 transition">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
              <span>📅 Agenda RAG</span>
            </span>
            <ExternalLink size={12} className="opacity-50" />
          </a>

          <a href="https://dimensionalpulsar-erpnext.static.hf.space" target="_blank"
             className="flex items-center justify-between px-3 py-1.5 rounded-xl text-[11px] text-blue-300 hover:bg-white/5 transition">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
              <span>📦 ERPNext Lab</span>
            </span>
            <ExternalLink size={12} className="opacity-50" />
          </a>

          <a href="https://dimensionalpulsar-restaurante.hf.space" target="_blank"
             className="flex items-center justify-between px-3 py-1.5 rounded-xl text-[11px] text-amber-300 hover:bg-white/5 transition">
            <span className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              <span>🍽️ Resto OS</span>
            </span>
            <ExternalLink size={12} className="opacity-50" />
          </a>
        </div>
      </nav>

      <div className="mt-4 pt-4 border-t border-white/5">
        <button 
          onClick={() => auth.signOut()}
          className="flex items-center gap-3 px-3 py-2 w-full text-red-400 hover:bg-red-500/10 rounded-2xl transition-all group text-xs font-bold"
        >
          <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" />
          <span>Cerrar Sesión</span>
        </button>
      </div>
    </motion.aside>
  );
}
