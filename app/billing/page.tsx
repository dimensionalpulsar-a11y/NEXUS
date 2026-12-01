"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FileText, 
  Download, 
  Eye, 
  Search, 
  Filter, 
  CreditCard, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  TrendingUp,
  Receipt,
  User,
  Calendar,
  DollarSign
} from "lucide-react";
import Link from "next/link";

const mockInvoices = [
  { 
    id: "CFDI-40-A981", 
    customer: "Grupo Industrial Mabe S.A. de C.V.", 
    rfc: "IRC-980412-K99",
    date: "2026-11-25", 
    dueDate: "2027-01-25",
    amount: 284500.00, 
    status: "paid",
    paymentMethod: "PPD (Net 60)",
    items: [
      { description: "Sensores Fotoeléctricos Industriales SEN-101 (40 cajas)", qty: 40, price: 4200 },
      { description: "Servomotores Trifásicos 1.5kW MOT-500 (15 unidades)", qty: 15, price: 7766.67 }
    ]
  },
  { 
    id: "CFDI-40-B114", 
    customer: "Autopartes & Robótica del Bajío", 
    rfc: "ARB-110228-TX3",
    date: "2026-11-24", 
    dueDate: "2027-01-24",
    amount: 412000.00, 
    status: "paid",
    paymentMethod: "PUE (Transferencia SPEI)",
    items: [
      { description: "Módulos PLC Industriales de Automatización PLC-04 (12 pzs)", qty: 12, price: 21000 },
      { description: "Conectores Blindados Blindados CON-22 (200 cajas)", qty: 200, price: 800 }
    ]
  },
  { 
    id: "CFDI-40-C092", 
    customer: "Ferreterías y Herramientas Calpulli", 
    rfc: "FHC-050819-PL8",
    date: "2026-11-24", 
    dueDate: "2026-12-24",
    amount: 94200.00, 
    status: "pending",
    paymentMethod: "PPD (Net 30)",
    items: [
      { description: "Empaques Térmicos Industriales EMP-80 (250 paquetes)", qty: 250, price: 248.80 },
      { description: "Válvulas Neumáticas de Seguridad VAL-20 (40 pzs)", qty: 40, price: 800 }
    ]
  },
  { 
    id: "CFDI-40-D441", 
    customer: "ElectroSistemas de Monterrey S.A.", 
    rfc: "ESM-160714-QA2",
    date: "2026-11-23", 
    dueDate: "2026-12-23",
    amount: 138400.00, 
    status: "paid",
    paymentMethod: "PUE (SPEI)",
    items: [
      { description: "Módulos de Potencia MOD-55 (80 uds)", qty: 80, price: 1500 },
      { description: "Bobinas y Cableado Apantallado Grado Industrial", qty: 1, price: 18400 }
    ]
  },
  { 
    id: "CFDI-40-E519", 
    customer: "Manufacturas Delta Querétaro", 
    rfc: "MDQ-190303-MN9",
    date: "2026-11-22", 
    dueDate: "2027-01-22",
    amount: 320000.00, 
    status: "pending",
    paymentMethod: "PPD (Net 60)",
    items: [
      { description: "Servomotores Trifásicos de Precisión (30 uds)", qty: 30, price: 8500 },
      { description: "Variadores de Frecuencia Vectorial (5 pzs)", qty: 5, price: 13000 }
    ]
  },
  { 
    id: "CFDI-40-F802", 
    customer: "Cemex Concretos Corporativo", 
    rfc: "CXC-920101-ZZ1",
    date: "2026-11-21", 
    dueDate: "2026-12-21",
    amount: 540000.00, 
    status: "paid",
    paymentMethod: "PUE (Transferencia)",
    items: [
      { description: "Sensores de Nivel Ultrasónicos para Silos", qty: 20, price: 18000 },
      { description: "Red Industrial Profinet y Concentradores", qty: 1, price: 180000 }
    ]
  },
  { 
    id: "CFDI-40-G331", 
    customer: "Bimbo Logística Bajío", 
    rfc: "BLB-880512-HH4",
    date: "2026-11-20", 
    dueDate: "2026-12-20",
    amount: 215000.00, 
    status: "paid",
    paymentMethod: "PPD (Net 30)",
    items: [
      { description: "Lectores Industriales de Código 2D Datalogic", qty: 25, price: 8600 }
    ]
  },
  { 
    id: "CFDI-40-H910", 
    customer: "Logística & Frío Nacional S.A.", 
    rfc: "LFN-140920-KK5",
    date: "2026-10-15", 
    dueDate: "2026-11-15",
    amount: 178500.00, 
    status: "overdue",
    paymentMethod: "PPD (Net 30 Vencido)",
    items: [
      { description: "Monitores Térmicos IoT con Transmisión 4G (15 pzs)", qty: 15, price: 11900 }
    ]
  }
];

export default function BillingPage() {
  const [selectedInvoice, setSelectedInvoice] = useState<any>(null);

  return (
    <div className="p-6 sm:p-10 bg-[#0f172a] min-h-screen text-white">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/" className="text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-2 mb-2 text-xs">
            ← Volver al Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-black">Centro de Facturación Fiscal (CFDI 4.0)</h1>
          <p className="text-xs text-gray-400 mt-1">Emisión, conciliación de cobranza y timbrado digital SAT</p>
        </div>
      </header>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <span className="text-gray-400 text-xs block font-bold uppercase tracking-wider">Facturación Total</span>
          <div className="text-2xl font-black font-mono text-white mt-1">$2,182,600 MXN</div>
          <span className="text-emerald-400 text-xs font-semibold mt-1 block">↑ 14.8% vs mes previo</span>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <span className="text-gray-400 text-xs block font-bold uppercase tracking-wider">Cobrado / Liquidado</span>
          <div className="text-2xl font-black font-mono text-emerald-400 mt-1">$1,589,900 MXN</div>
          <span className="text-gray-400 text-xs mt-1 block">5 facturas pagadas</span>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <span className="text-gray-400 text-xs block font-bold uppercase tracking-wider">Por Cobrar (Net 30/60)</span>
          <div className="text-2xl font-black font-mono text-amber-400 mt-1">$414,200 MXN</div>
          <span className="text-gray-400 text-xs mt-1 block">2 facturas corrientes</span>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
          <span className="text-gray-400 text-xs block font-bold uppercase tracking-wider">Vencido / En Gestión</span>
          <div className="text-2xl font-black font-mono text-rose-400 mt-1">$178,500 MXN</div>
          <span className="text-rose-400 text-xs font-semibold mt-1 block">1 factura en cobranza</span>
        </div>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-xl">
        <div className="space-y-4">
          {mockInvoices.map((inv) => (
            <div key={inv.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl flex items-center justify-center font-bold font-mono text-xs shrink-0">
                  XML
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base text-white">{inv.customer}</h3>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-gray-300">
                      {inv.id}
                    </span>
                  </div>
                  <p className="text-gray-400 text-xs mt-1 font-mono">RFC: {inv.rfc} • {inv.paymentMethod}</p>
                  <span className="text-[11px] text-gray-500 block mt-0.5">Emisión: {inv.date} | Vencimiento: {inv.dueDate}</span>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-6 shrink-0">
                <div className="text-left sm:text-right">
                  <p className="text-2xl font-black text-white font-mono">${inv.amount.toLocaleString()} <span className="text-xs font-normal text-gray-400">MXN</span></p>
                  <span className={`inline-block text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full mt-1 ${
                    inv.status === 'paid' ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' :
                    inv.status === 'pending' ? 'bg-amber-950 text-amber-400 border border-amber-800' :
                    'bg-rose-950 text-rose-400 border border-rose-800'
                  }`}>
                    {inv.status === 'paid' ? 'Pagada' : inv.status === 'pending' ? 'Pendiente' : 'Vencida'}
                  </span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setSelectedInvoice(inv)}
                    className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition" title="Ver Detalle CFDI"
                  >
                    <Eye size={16} />
                  </button>
                  <button 
                    onClick={() => alert(`Descargando XML y PDF timbrado para ${inv.id}`)}
                    className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white transition" title="Descargar XML/PDF"
                  >
                    <Download size={16} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Invoice Detail Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-6 z-50">
          <div className="bg-[#1e293b] border border-white/10 p-8 rounded-3xl w-full max-w-lg shadow-2xl space-y-5">
            <div className="flex justify-between items-start pb-4 border-b border-white/10">
              <div>
                <span className="text-xs font-mono text-emerald-400 font-bold">FOLIO FISCAL CFDI 4.0</span>
                <h3 className="text-xl font-bold text-white">{selectedInvoice.id}</h3>
              </div>
              <button onClick={() => setSelectedInvoice(null)} className="text-gray-400 hover:text-white text-lg">✕</button>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-gray-400">Cliente:</span><strong>{selectedInvoice.customer}</strong></div>
              <div className="flex justify-between"><span className="text-gray-400">RFC:</span><strong className="font-mono">{selectedInvoice.rfc}</strong></div>
              <div className="flex justify-between"><span className="text-gray-400">Fecha de Emisión:</span><span>{selectedInvoice.date}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Método de Pago:</span><span>{selectedInvoice.paymentMethod}</span></div>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2">
              <span className="text-[10px] font-bold uppercase text-gray-400">Partidas Facturadas:</span>
              {selectedInvoice.items?.map((it: any, idx: number) => (
                <div key={idx} className="flex justify-between text-xs py-1 border-b border-white/5">
                  <span className="text-gray-300">{it.description} ({it.qty}x)</span>
                  <strong className="font-mono">${(it.qty * it.price).toLocaleString()} MXN</strong>
                </div>
              ))}
            </div>

            <div className="flex justify-between items-center pt-3 border-t border-white/10">
              <span className="text-sm font-bold text-gray-300">Total Facturado:</span>
              <strong className="text-2xl font-black font-mono text-emerald-400">${selectedInvoice.amount.toLocaleString()} MXN</strong>
            </div>

            <button onClick={() => setSelectedInvoice(null)} className="w-full py-3 bg-white text-[#0f172a] rounded-xl font-black text-xs uppercase hover:bg-gray-200 transition">
              Cerrar Vista
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
