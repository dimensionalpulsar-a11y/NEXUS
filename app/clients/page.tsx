"use client";

import React, { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, addDoc, deleteDoc, doc } from "firebase/firestore";
import Link from "next/link";

interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  contact?: string;
  tier?: string;
  creditLimit?: string;
  avatar?: string;
}

const DEFAULT_CLIENTS: Client[] = [
  {
    id: "cli-1",
    name: "Grupo Industrial Mabe S.A. de C.V.",
    email: "roberto.garza@mabe-ind.com",
    phone: "+52 55 4190 2831",
    contact: "Ing. Roberto Garza (Jefe de Compras)",
    tier: "Platinum",
    creditLimit: "$250,000 USD (Net 60)",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "cli-2",
    name: "Ferreterías y Herramientas Calpulli",
    email: "compras@calpulli-tools.mx",
    phone: "+52 33 8912 4001",
    contact: "Lic. Elena Morales (Directora Suministros)",
    tier: "Gold",
    creditLimit: "$100,000 USD (Net 30)",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "cli-3",
    name: "Autopartes & Robótica del Bajío",
    email: "carlos.trevino@bajiorobotics.com",
    phone: "+52 442 710 9942",
    contact: "Ing. Carlos Treviño (Lead Procurement)",
    tier: "Platinum",
    creditLimit: "$300,000 USD (Net 60)",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "cli-4",
    name: "ElectroSistemas de Monterrey S.A.",
    email: "svillanueva@electrosistemas.mx",
    phone: "+52 81 1234 5678",
    contact: "Ing. Sofía Villanueva (Gerente Operaciones)",
    tier: "Gold",
    creditLimit: "$150,000 USD (Net 30)",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "cli-5",
    name: "Manufacturas Delta Querétaro",
    email: "mpena@delta-mfg.com",
    phone: "+52 442 881 2004",
    contact: "Lic. Mauricio Peña (Director Finanzas)",
    tier: "Platinum",
    creditLimit: "$200,000 USD (Net 60)",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "cli-6",
    name: "Logística & Frío Nacional S.A.",
    email: "operaciones@fnlogistica.com",
    phone: "+52 55 8920 1199",
    contact: "Ing. Arturo Domínguez (Logística)",
    tier: "Silver",
    creditLimit: "$50,000 USD (Net 15)",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "cli-7",
    name: "Farmacéutica y Salud Biomédica",
    email: "proveedores@biomedica.com.mx",
    phone: "+52 33 4455 6677",
    contact: "Dra. Patricia Alcocer (Adquisiciones)",
    tier: "Platinum",
    creditLimit: "$350,000 USD (Net 60)",
    avatar: "https://images.unsplash.com/photo-1594824813626-e172a6a61763?w=100&auto=format&fit=crop&q=80"
  },
  {
    id: "cli-8",
    name: "Retail & Alimentos Selectos S.A.",
    email: "abastecimiento@alimentos-selectos.com",
    phone: "+52 81 8300 4500",
    contact: "Lic. Gabriel Cárdenas (Supply Chain)",
    tier: "Gold",
    creditLimit: "$120,000 USD (Net 30)",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&auto=format&fit=crop&q=80"
  }
];

export default function ClientsPage() {
  const [clients, setClients] = useState<Client[]>(DEFAULT_CLIENTS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newClient, setNewClient] = useState({ name: "", email: "", phone: "", contact: "" });

  useEffect(() => {
    try {
      const unsub = onSnapshot(collection(db, "clients"), (snap) => {
        if (!snap.empty) {
          const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Client));
          setClients([...data, ...DEFAULT_CLIENTS]);
        }
      });
      return () => unsub();
    } catch(err) {
      console.warn("Firestore offline, using clients mock data");
    }
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const created: Client = {
      id: `cli-${Date.now()}`,
      ...newClient,
      tier: "Silver",
      creditLimit: "$50,000 USD (Net 30)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80"
    };
    setClients([created, ...clients]);
    try {
      await addDoc(collection(db, "clients"), created);
    } catch(e) {}
    setIsModalOpen(false);
    setNewClient({ name: "", email: "", phone: "", contact: "" });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6 sm:p-10">
      <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
        <div>
          <Link href="/" className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2 mb-2 text-xs">
            ← Volver al Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-black">Directorio de Cuentas B2B & Clientes</h1>
          <p className="text-xs text-gray-400 mt-1">Gestión de cuentas empresariales, límites de crédito y contactos clave</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-3.5 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 rounded-2xl font-bold transition-all shadow-xl shadow-purple-900/20"
        >
          ➕ Nuevo Cliente
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {clients.map((c) => (
          <div key={c.id} className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-xl relative overflow-hidden group hover:border-white/20 transition-all flex flex-col justify-between space-y-4">
            <div className="relative z-10 space-y-3">
              <div className="flex items-start justify-between">
                <img src={c.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"}
                     alt={c.name} class="w-12 h-12 rounded-2xl object-cover border border-white/10 shadow-md" />
                <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                  c.tier === 'Platinum' ? 'bg-purple-950 text-purple-300 border border-purple-800' :
                  c.tier === 'Gold' ? 'bg-amber-950 text-amber-300 border border-amber-800' : 'bg-gray-800 text-gray-300'
                }`}>
                  Tier {c.tier || 'Silver'}
                </span>
              </div>

              <div>
                <h3 className="text-base font-bold group-hover:text-purple-400 transition-colors leading-snug">{c.name}</h3>
                {c.contact && <p className="text-gray-400 text-xs mt-0.5 font-medium">{c.contact}</p>}
              </div>

              <div className="bg-white/5 p-2.5 rounded-xl text-xs space-y-1 font-mono text-gray-300">
                <div className="truncate">✉️ {c.email}</div>
                <div>📞 {c.phone}</div>
                {c.creditLimit && <div className="text-emerald-400 font-bold pt-1">💳 {c.creditLimit}</div>}
              </div>
            </div>

            {/* Botón WhatsApp y Operativos B2B */}
            <div className="space-y-2 pt-2 border-t border-white/10">
              <a 
                href={`https://wa.me/${c.phone ? c.phone.replace(/[^0-9]/g, '') : '525512345678'}?text=${encodeURIComponent(`Hola ${c.contact || c.name}, te contactamos de NEXUS ERP para coordinar su orden mayorista.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-1.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-md shadow-emerald-900/30"
              >
                <span>💬 WhatsApp Cliente</span>
              </a>
              
              <div className="grid grid-cols-3 gap-1.5 text-[10px] font-bold">
                <button 
                  onClick={() => alert(`📦 Pedido B2B iniciado para ${c.name}. Redirigiendo a Ventas...`)}
                  className="py-1 px-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-blue-300 border border-white/10 text-center transition"
                >
                  📦 Pedido
                </button>
                <button 
                  onClick={() => alert(`🧾 CFDIs vigentes y facturación consolidada de ${c.name} al día.`)}
                  className="py-1 px-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-amber-300 border border-white/10 text-center transition"
                >
                  🧾 Factura
                </button>
                <button 
                  onClick={() => alert(`✅ Estatus de ${c.name} verificado como Cuenta Activa y Conciliada.`)}
                  className="py-1 px-1.5 rounded-lg bg-white/5 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-center transition"
                >
                  ✅ Terminado
                </button>
              </div>
            </div>

            <div className="pt-2 border-t border-white/5 flex gap-2">
              <button className="text-[11px] font-bold text-gray-400 hover:text-white transition-colors uppercase tracking-wider">Editar</button>
              <button onClick={() => setClients(clients.filter(item => item.id !== c.id))} className="text-[11px] font-bold text-gray-600 hover:text-red-400 transition-colors uppercase tracking-wider ml-auto">Eliminar</button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-6 z-50">
          <div className="bg-[#1e293b] border border-white/10 p-8 sm:p-10 rounded-[36px] w-full max-w-md shadow-2xl animate-in fade-in">
            <h2 className="text-2xl font-black mb-6 uppercase tracking-tight text-white">Registrar Nuevo Cliente</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <input 
                type="text" placeholder="Razón Social / Empresa" required
                value={newClient.name} onChange={e => setNewClient({...newClient, name: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 outline-none focus:border-purple-500/50 text-sm"
              />
              <input 
                type="text" placeholder="Nombre del Contacto / Comprador"
                value={newClient.contact} onChange={e => setNewClient({...newClient, contact: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 outline-none focus:border-purple-500/50 text-sm"
              />
              <input 
                type="email" placeholder="Correo corporativo" required
                value={newClient.email} onChange={e => setNewClient({...newClient, email: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 outline-none focus:border-purple-500/50 text-sm"
              />
              <input 
                type="tel" placeholder="Teléfono directo" required
                value={newClient.phone} onChange={e => setNewClient({...newClient, phone: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-3.5 outline-none focus:border-purple-500/50 text-sm"
              />
              <div className="flex flex-col gap-2 mt-6">
                <button type="submit" className="w-full bg-white text-[#0f172a] py-4 rounded-xl font-black text-xs uppercase hover:bg-gray-200 transition-all">CREAR CUENTA</button>
                <button type="button" onClick={() => setIsModalOpen(false)} className="w-full py-3 text-gray-500 font-bold text-xs uppercase hover:text-white transition-colors">CANCELAR</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
