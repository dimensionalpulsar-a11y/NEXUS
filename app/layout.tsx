import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "NEXUS ERP & CRM | Dimensional Pulsar",
  description: "Modern Enterprise Resource Planning system powered by Firebase",
};

import Sidebar from "@/components/Sidebar";
import AuthGuard from "@/components/AuthGuard";
import NexusHints from "@/components/NexusHints";
import NexusCopilot from "@/components/NexusCopilot";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-[#F8F6F1] text-[#1C1917] selection:bg-[#E8DFCF] flex flex-col min-h-screen`}>
        {/* Universal Top Portfolio Bar (Color Hueso & Same-Tab Navigation) */}
                {/* Universal Top Portfolio Bar (Color Hueso & Same-Tab Navigation) */}
        <header className="bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5DFD3] sticky top-0 z-50 px-4 py-2 text-xs font-sans">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
            <a href="https://dimensionalpulsar-portafolios.static.hf.space" target="_self" className="flex items-center space-x-2 text-decoration-none">
              <div className="w-7 h-7 rounded-lg bg-[#1C1917] flex items-center justify-center font-bold text-white text-[11px] shadow-sm">
                CS
              </div>
              <span className="font-bold text-[#1C1917] tracking-tight">CARLOS SALOMÓN MARTÍNEZ</span>
              <span className="text-[10px] text-[#78716C] font-medium px-2 py-0.5 bg-[#EFECE6] rounded border border-[#DDD7CB]">NEXUS CRM</span>
            </a>
            <div className="flex items-center space-x-1.5 overflow-x-auto py-0.5 text-[11px]">
              <a href="https://dimensionalpulsar-portafolios.static.hf.space" target="_self" className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#44403C] hover:text-[#1C1917] hover:bg-[#F3EFE8] border border-[#E2DBCF] whitespace-nowrap transition">🌐 Portafolio</a>
              <a href="https://dimensionalpulsar-orderflow.static.hf.space" target="_self" className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#44403C] hover:text-[#1C1917] hover:bg-[#F3EFE8] border border-[#E2DBCF] whitespace-nowrap transition">📦 OrderFlow B2B</a>
              <a href="https://dimensionalpulsar-sentinel-cx.static.hf.space" target="_self" className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#44403C] hover:text-[#1C1917] hover:bg-[#F3EFE8] border border-[#E2DBCF] whitespace-nowrap transition">🛡️ Sentinel CX</a>
              <a href="https://dimensionalpulsar-agenda.static.hf.space" target="_self" className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#44403C] hover:text-[#1C1917] hover:bg-[#F3EFE8] border border-[#E2DBCF] whitespace-nowrap transition">📅 Agenda RAG</a>
              <a href="https://dimensionalpulsar-prestamos.static.hf.space" target="_self" className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#44403C] hover:text-[#1C1917] hover:bg-[#F3EFE8] border border-[#E2DBCF] whitespace-nowrap transition">🏦 PrestaCaja</a>
              <a href="https://dimensionalpulsar-restaurante.hf.space" target="_self" className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#44403C] hover:text-[#1C1917] hover:bg-[#F3EFE8] border border-[#E2DBCF] whitespace-nowrap transition">🍽️ Resto OS</a>
                            <a href="https://dimensionalpulsar-leadflow.static.hf.space" target="_self" className="px-2.5 py-1 rounded-lg bg-[#FFFFFF] text-[#44403C] hover:text-[#1C1917] hover:bg-[#F3EFE8] border border-[#E2DBCF] whitespace-nowrap transition">🎯 LeadFlow AI</a>
              <span className="px-2.5 py-1 rounded-lg bg-[#1C1917] text-white shadow-sm font-bold whitespace-nowrap flex items-center gap-1.5">
                <span>🚀 NEXUS CRM</span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse"></span>
              </span>
            </div>
          </div>
        </header>

        <AuthGuard>
          <div className="flex-1 relative">
            <Sidebar />
            <main className="ml-72 min-h-screen">
              {children}
            </main>
          </div>
        </AuthGuard>
        <NexusHints />
        <NexusCopilot />
      </body>
    </html>
  );
}
