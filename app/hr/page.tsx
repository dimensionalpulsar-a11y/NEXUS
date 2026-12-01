"use client";

import React, { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, addDoc, deleteDoc, doc } from "firebase/firestore";
import Link from "next/link";

interface Employee {
  id: string;
  name: string;
  position: string;
  department?: string;
  salary: number;
  avatar?: string;
  status?: string;
}

const DEFAULT_EMPLOYEES: Employee[] = [
  {
    id: "emp-1",
    name: "Ing. Alejandro Morales",
    position: "Director de Operaciones & GTM",
    department: "Dirección General",
    salary: 82000,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
    status: "Activo"
  },
  {
    id: "emp-2",
    name: "Dra. Valeria Rivas",
    position: "Lead AI & WebGPU Architect",
    department: "Ingeniería & IA",
    salary: 88000,
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80",
    status: "Activo"
  },
  {
    id: "emp-3",
    name: "Carlos E. Mendoza",
    position: "Senior Cloud & MariaDB Architect",
    department: "Infraestructura",
    salary: 72000,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
    status: "Activo"
  },
  {
    id: "emp-4",
    name: "Lic. Diana Salgado",
    position: "Gerente de Finanzas y Cobranza",
    department: "Finanzas & Facturación",
    salary: 62000,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&auto=format&fit=crop&q=80",
    status: "Activo"
  },
  {
    id: "emp-5",
    name: "Ing. Fernando Castro",
    position: "Full Stack Engineer Next.js 15",
    department: "Desarrollo",
    salary: 65000,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=80",
    status: "Activo"
  },
  {
    id: "emp-6",
    name: "Sofía H. Peñaloza",
    position: "Lead UI/UX & Product Design",
    department: "Producto",
    salary: 58000,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
    status: "Activo"
  },
  {
    id: "emp-7",
    name: "Mauricio L. Trejo",
    position: "Key Account Manager Enterprise",
    department: "Ventas B2B",
    salary: 54000,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&auto=format&fit=crop&q=80",
    status: "Activo"
  },
  {
    id: "emp-8",
    name: "Beatriz Villareal",
    position: "Especialista en Compras & Almacén",
    department: "Logística",
    salary: 48000,
    avatar: "https://images.unsplash.com/photo-1594824813626-e172a6a61763?w=100&auto=format&fit=crop&q=80",
    status: "Activo"
  }
];

export default function HRPage() {
  const [employees, setEmployees] = useState<Employee[]>(DEFAULT_EMPLOYEES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEmp, setNewEmp] = useState({ name: "", position: "", department: "", salary: 0 });

  useEffect(() => {
    try {
      const unsub = onSnapshot(collection(db, "employees"), (snap) => {
        if (!snap.empty) {
          const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Employee));
          setEmployees([...data, ...DEFAULT_EMPLOYEES]);
        }
      });
      return () => unsub();
    } catch(err) {
      console.warn("Firestore offline, using employees mock data");
    }
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const created: Employee = {
      id: `emp-${Date.now()}`,
      ...newEmp,
      status: "Activo",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
    };
    setEmployees([created, ...employees]);
    try {
      await addDoc(collection(db, "employees"), created);
    } catch(e) {}
    setIsModalOpen(false);
    setNewEmp({ name: "", position: "", department: "", salary: 0 });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-6 sm:p-10">
      <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
        <div>
          <Link href="/" className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-2 mb-2 font-medium text-xs">
            ← Volver al Dashboard
          </Link>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Gestión Humana & Equipo NEXUS</h1>
          <p className="text-xs text-gray-400 mt-1">Estructura de personal, salarios, roles corporativos y departamentos</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-8 py-3.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-full font-bold transition-all shadow-xl shadow-cyan-900/30"
        >
          ➕ Registrar Personal
        </button>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {employees.map((e) => (
          <div key={e.id} className="bg-gradient-to-br from-[#1e293b] to-[#0f172a] border border-white/10 rounded-3xl p-6 hover:border-cyan-500/40 transition-all group shadow-2xl flex flex-col justify-between space-y-4">
            <div className="flex items-center gap-3.5">
              <img src={e.avatar || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"}
                   alt={e.name} class="w-13 h-13 rounded-2xl object-cover border border-white/10 shadow-md shrink-0" />
              <div className="min-w-0">
                <h3 className="font-bold text-sm text-white group-hover:text-cyan-400 transition-colors truncate">{e.name}</h3>
                <span className="text-[10px] text-cyan-300 font-bold uppercase tracking-wider block truncate">{e.position}</span>
                {e.department && <span className="text-[10px] text-gray-500 block truncate">{e.department}</span>}
              </div>
            </div>

            <div className="flex justify-between items-center py-3 px-3 bg-white/5 rounded-xl border border-white/5 text-xs font-mono">
              <span className="text-gray-400 font-sans">Salario Mensual:</span>
              <span className="text-emerald-400 font-bold">${Number(e.salary).toLocaleString()} MXN</span>
            </div>

            <button 
              onClick={() => setEmployees(employees.filter(item => item.id !== e.id))}
              className="w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all border border-red-500/20"
            >
              Dar de Baja
            </button>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-[#0f172a]/95 backdrop-blur-xl flex items-center justify-center p-6 z-50">
          <div className="w-full max-w-md bg-[#1e293b] p-8 sm:p-10 rounded-[36px] border border-white/10 shadow-2xl">
            <h2 className="text-2xl font-black mb-6 text-white uppercase tracking-tight">Nuevo Colaborador</h2>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-cyan-400 uppercase">Nombre Completo</label>
                <input required value={newEmp.name} onChange={v => setNewEmp({...newEmp, name: v.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 text-sm mt-1"/>
              </div>
              <div>
                <label className="text-[10px] font-bold text-cyan-400 uppercase">Cargo / Posición</label>
                <input required value={newEmp.position} onChange={v => setNewEmp({...newEmp, position: v.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 text-sm mt-1"/>
              </div>
              <div>
                <label className="text-[10px] font-bold text-cyan-400 uppercase">Departamento</label>
                <input value={newEmp.department} onChange={v => setNewEmp({...newEmp, department: v.target.value})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 text-sm mt-1" placeholder="Ej. Ingeniería, Finanzas, Ventas"/>
              </div>
              <div>
                <label className="text-[10px] font-bold text-cyan-400 uppercase">Salario Mensual (MXN)</label>
                <input type="number" required value={newEmp.salary} onChange={v => setNewEmp({...newEmp, salary: Number(v.target.value)})} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-500 text-sm mt-1"/>
              </div>
              <div className="flex gap-3 pt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="px-6 py-3 text-gray-400 font-bold text-xs uppercase hover:text-white">Cancelar</button>
                <button type="submit" className="flex-1 bg-cyan-600 hover:bg-cyan-500 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all">Registrar</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
