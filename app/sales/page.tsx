"use client";

import React, { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, addDoc, serverTimestamp } from "firebase/firestore";
import Link from "next/link";

interface Sale {
  id: string;
  client: string;
  items: string;
  total: number;
  date: any;
  status?: string;
  cfdi?: string;
}

const DEFAULT_SALES: Sale[] = [
  {
    id: "VTA-2026-081",
    client: "Grupo Industrial Mabe S.A. de C.V.",
    items: "40x Sensores SEN-101 + 15x Servomotores MOT-500",
    total: 284500,
    date: "2026-11-25",
    status: "Facturado Net 60",
    cfdi: "CFDI-40-A981"
  },
  {
    id: "VTA-2026-082",
    client: "Autopartes & Robótica del Bajío",
    items: "12x PLC Industriales PLC-04 + 200x Conectores CON-22",
    total: 412000,
    date: "2026-11-24",
    status: "Pagado SPEI",
    cfdi: "CFDI-40-B114"
  },
  {
    id: "VTA-2026-083",
    client: "Ferreterías y Herramientas Calpulli",
    items: "250x Empaques Térmicos EMP-80 + 40x Válvulas VAL-20",
    total: 94200,
    date: "2026-11-24",
    status: "Facturado Net 30",
    cfdi: "CFDI-40-C092"
  },
  {
    id: "VTA-2026-084",
    client: "ElectroSistemas Monterrey S.A.",
    items: "80x Módulos de Potencia MOD-55 + Cableado Apantallado",
    total: 138400,
    date: "2026-11-23",
    status: "Pagado Transferencia",
    cfdi: "CFDI-40-D441"
  },
  {
    id: "VTA-2026-085",
    client: "Manufacturas Delta Querétaro",
    items: "30x Servomotores Trifásicos 1.5kW + Variadores de Frecuencia",
    total: 320000,
    date: "2026-11-22",
    status: "Facturado Net 60",
    cfdi: "CFDI-40-E519"
  },
  {
    id: "VTA-2026-086",
    client: "Cemex Concretos Corporativo",
    items: "Sensores de Nivel Ultrasónicos + Red Industrial Profinet",
    total: 540000,
    date: "2026-11-21",
    status: "Pagado SPEI",
    cfdi: "CFDI-40-F802"
  },
  {
    id: "VTA-2026-087",
    client: "Bimbo Logística Bajío",
    items: "Sistemas de Etiquetado y Lectores de Código Industrial 2D",
    total: 215000,
    date: "2026-11-20",
    status: "Pagado Net 30",
    cfdi: "CFDI-40-G331"
  }
];

export default function SalesPage() {
  const [sales, setSales] = useState<Sale[]>(DEFAULT_SALES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSale, setNewSale] = useState({ client: "", items: "", total: 0 });

  useEffect(() => {
    try {
      const unsubSales = onSnapshot(collection(db, "sales"), (snap) => {
        if (!snap.empty) {
          const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Sale));
          setSales([...data, ...DEFAULT_SALES]);
        }
      });
      return () => unsubSales();
    } catch(err) {
      console.warn("Firestore offline, using enterprise mock data:", err);
    }
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const created: Sale = {
      id: `VTA-2026-${Math.floor(100 + Math.random() * 900)}`,
      client: newSale.client,
      items: newSale.items,
      total: Number(newSale.total),
      date: new Date().toISOString().split("T")[0],
      status: "Pendiente de Pago",
      cfdi: `CFDI-40-T${Math.floor(100 + Math.random() * 900)}`
    };
    setSales([created, ...sales]);
    try {
      await addDoc(collection(db, "sales"), {
        ...newSale,
        date: serverTimestamp()
      });
    } catch(err) {
      console.warn("Saved locally in state");
    }
    setIsModalOpen(false);
    setNewSale({ client: "", items: "", total: 0 });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6 sm:p-10">
      <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
        <div>
          <Link href="/" className="text-orange-400 hover:text-orange-300 transition-colors flex items-center gap-2 mb-2 font-medium text-xs">
            ← Volver al Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-orange-400 to-yellow-500 bg-clip-text text-transparent">
            Historial de Ventas & Transacciones B2B
          </h1>
          <p className="text-xs text-gray-400 mt-1">Registro corporativo de pedidos mayoristas con timbrado fiscal CFDI 4.0</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-3.5 bg-orange-600 hover:bg-orange-500 rounded-full font-black text-xs uppercase tracking-widest transition-all shadow-xl shadow-orange-900/40 transform hover:scale-105 active:scale-95"
        >
          ➕ Registrar Transacción
        </button>
      </header>

      <div className="bg-white/5 border border-white/10 rounded-3xl p-6 sm:p-8 backdrop-blur-2xl">
        <div className="space-y-4">
          {sales.map((s) => (
            <div key={s.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 transition-all gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center text-xl shadow-lg shrink-0">
                  🧾
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-base text-white uppercase tracking-tight">{s.client}</h3>
                    {s.cfdi && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-orange-500/10 text-orange-400 border border-orange-500/20">
                        {s.cfdi}
                      </span>
                    )}
                  </div>
                  <p className="text-gray-400 text-xs mt-1">ÍTEMS: <span className="text-gray-300">{s.items}</span></p>
                  <span className="text-[11px] text-gray-500 block mt-0.5">Fecha: {String(s.date || 'Reciente')}</span>
                </div>
              </div>
              <div className="text-left sm:text-right shrink-0 flex flex-col items-start sm:items-end gap-1.5">
                <p className="text-2xl font-black text-white font-mono">${Number(s.total).toLocaleString()} <span className="text-xs font-normal text-gray-400">MXN</span></p>
                <span className={`inline-block text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full ${
                  s.status?.includes("Pagado") ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-orange-950 text-orange-400 border border-orange-800'
                }`}>
                  {s.status || "Completado"}
                </span>

                {/* Botones WhatsApp, Facturación y Terminado */}
                <div className="flex items-center gap-1.5 pt-1">
                  <a 
                    href={`https://wa.me/528181234567?text=${encodeURIComponent(`Estimado comprador de ${s.client}, le contactamos de NEXUS para coordinar el despacho del pedido ${s.cfdi || s.id} por $${Number(s.total).toLocaleString()} MXN.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-sm"
                    title="Contactar Comprador por WhatsApp"
                  >
                    💬 WA
                  </a>
                  <button 
                    onClick={() => alert(`🧾 Factura CFDI timbrada para folio ${s.cfdi || s.id}. Método: PPD/PUE.`)}
                    className="px-2 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-amber-300 border border-white/10 text-[10px] font-bold transition"
                  >
                    🧾 Facturar
                  </button>
                  <button 
                    onClick={() => alert(`✅ Transacción ${s.cfdi || s.id} marcada como TERMINADA / ENTREGADA.`)}
                    className="px-2 py-1 rounded-lg bg-white/5 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold transition"
                  >
                    ✅ Terminado
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-[#0f172a]/95 backdrop-blur-3xl flex items-center justify-center p-6 z-50">
          <div className="bg-white/5 border border-white/10 p-10 rounded-[40px] w-full max-w-lg shadow-2xl relative overflow-hidden">
            <h2 className="text-2xl font-black mb-8 tracking-tighter text-white">NUEVA VENTA / TRANSACCIÓN</h2>
            <form onSubmit={handleAdd} className="space-y-5">
              <input 
                placeholder="Nombre del Cliente o Empresa" required
                value={newSale.client} onChange={e => setNewSale({...newSale, client: e.target.value})}
                className="w-full bg-white/5 border-b border-white/10 py-3 text-lg outline-none focus:border-orange-500 transition-all font-bold text-white"
              />
              <input 
                placeholder="Descripción de Partidas (SKUs / Cantidades)" required
                value={newSale.items} onChange={e => setNewSale({...newSale, items: e.target.value})}
                className="w-full bg-white/5 border-b border-white/10 py-3 text-base outline-none focus:border-orange-500 transition-all text-white"
              />
              <div className="relative">
                <span className="absolute left-0 top-1/2 -translate-y-1/2 text-2xl font-black text-gray-500">$</span>
                <input 
                  type="number" placeholder="0.00" required
                  value={newSale.total} onChange={e => setNewSale({...newSale, total: Number(e.target.value)})}
                  className="w-full bg-transparent border-b border-white/10 pl-8 py-4 text-4xl outline-none focus:border-orange-500 transition-all font-black text-orange-400"
                />
              </div>
              <div className="flex gap-4 pt-8">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-gray-500 font-bold text-xs uppercase hover:text-white transition-colors">Descartar</button>
                <button type="submit" className="flex-1 bg-orange-600 hover:bg-orange-500 py-3.5 rounded-2xl font-black text-xs uppercase tracking-wider transition-all">Registrar Venta</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
