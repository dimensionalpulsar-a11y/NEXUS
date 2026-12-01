"use client";

import React, { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, onSnapshot, addDoc, updateDoc, deleteDoc, doc } from "firebase/firestore";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Trash2, CheckCircle2, Circle, Clock } from "lucide-react";
import Link from "next/link";

interface Task {
  id: string;
  title: string;
  status: "todo" | "doing" | "done";
  priority: "low" | "medium" | "high";
  assignee?: string;
  tag?: string;
}

const DEFAULT_TASKS: Task[] = [
  {
    id: "tsk-1",
    title: "Auditar integración de webhooks CFDI 4.0 con el PAC fiscal de timbrado",
    status: "todo",
    priority: "high",
    assignee: "Carlos E. Mendoza",
    tag: "Facturación"
  },
  {
    id: "tsk-2",
    title: "Configurar alertas de consumo y cuotas de red en Cloudflare Workers y R2",
    status: "todo",
    priority: "medium",
    assignee: "Ing. Fernando Castro",
    tag: "DevOps"
  },
  {
    id: "tsk-3",
    title: "Preparar contrato marco y términos de crédito Net 60 para Grupo Mabe",
    status: "todo",
    priority: "high",
    assignee: "Lic. Diana Salgado",
    tag: "Legal/GTM"
  },
  {
    id: "tsk-4",
    title: "Optimizar latencia de inferencia WebGPU con cuantización q4f16 de Qwen 2.5 0.5B",
    status: "doing",
    priority: "high",
    assignee: "Dra. Valeria Rivas",
    tag: "IA Local"
  },
  {
    id: "tsk-5",
    title: "Conciliación de saldos y dispersión de transferencias SPEI en PrestaCaja",
    status: "doing",
    priority: "medium",
    assignee: "Lic. Diana Salgado",
    tag: "FinTech"
  },
  {
    id: "tsk-6",
    title: "Actualizar inventario de existencias en tiempo real entre Hub Monterrey y CDMX",
    status: "doing",
    priority: "medium",
    assignee: "Beatriz Villareal",
    tag: "OMS"
  },
  {
    id: "tsk-7",
    title: "Despliegue de la suite de portafolio y subdominios directos en static.hf.space",
    status: "done",
    priority: "high",
    assignee: "Ing. Alejandro Morales",
    tag: "Cloud"
  },
  {
    id: "tsk-8",
    title: "Renovación de certificados TLS y hardening de políticas WAF Zero Trust",
    status: "done",
    priority: "medium",
    assignee: "Carlos E. Mendoza",
    tag: "Seguridad"
  },
  {
    id: "tsk-9",
    title: "Validación de esquema offline-first Dexie.js para catálogo de compras",
    status: "done",
    priority: "medium",
    assignee: "Ing. Fernando Castro",
    tag: "PWA"
  }
];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(DEFAULT_TASKS);
  const [newTask, setNewTask] = useState("");

  useEffect(() => {
    try {
      const unsub = onSnapshot(collection(db, "tasks"), (snap) => {
        if (!snap.empty) {
          const data = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Task));
          setTasks([...data, ...DEFAULT_TASKS]);
        }
      });
      return () => unsub();
    } catch(err) {
      console.warn("Firestore offline, using default tasks");
    }
  }, []);

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const created: Task = {
      id: `tsk-${Date.now()}`,
      title: newTask,
      status: "todo",
      priority: "medium",
      assignee: "Equipo NEXUS",
      tag: "General"
    };
    setTasks([created, ...tasks]);
    try {
      await addDoc(collection(db, "tasks"), created);
    } catch(err) {}
    setNewTask("");
  };

  const toggleStatus = (task: Task) => {
    const nextStatus = task.status === "todo" ? "doing" : task.status === "doing" ? "done" : "todo";
    setTasks(tasks.map(t => t.id === task.id ? { ...t, status: nextStatus } : t));
    try {
      updateDoc(doc(db, "tasks", task.id), { status: nextStatus });
    } catch(e) {}
  };

  return (
    <div className="p-6 sm:p-10 max-w-7xl mx-auto min-h-screen bg-[#0f172a] text-white">
      <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link href="/" className="text-blue-400 hover:text-blue-300 transition-colors flex items-center gap-2 mb-2 text-xs">
            ← Volver al Dashboard
          </Link>
          <h1 className="text-4xl sm:text-5xl font-black italic tracking-tighter">TASKS / TABLERO KANBAN</h1>
          <p className="text-gray-400 font-medium text-xs mt-1">Gestión ágil de proyectos corporativos, entregas y sincronización entre áreas</p>
        </div>
      </header>

      <form onSubmit={addTask} className="mb-10 relative group">
        <input 
          type="text" 
          placeholder="Escribe una nueva tarea operativa y pulsa Enter..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 outline-none focus:border-blue-500/50 transition-all text-base font-medium placeholder:text-gray-600 backdrop-blur-md"
        />
        <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-blue-600 rounded-xl hover:bg-blue-500 transition-all">
          <Plus size={20} />
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TaskColumn title="Pendientes" status="todo" tasks={tasks.filter(t => t.status === "todo")} onToggle={toggleStatus} />
        <TaskColumn title="En Proceso" status="doing" tasks={tasks.filter(t => t.status === "doing")} onToggle={toggleStatus} />
        <TaskColumn title="Completadas" status="done" tasks={tasks.filter(t => t.status === "done")} onToggle={toggleStatus} />
      </div>
    </div>
  );
}

function TaskColumn({ title, status, tasks, onToggle }: { title: string, status: string, tasks: Task[], onToggle: (t: Task) => void }) {
  return (
    <div className="space-y-4 bg-white/5 border border-white/5 rounded-3xl p-5">
      <div className="flex items-center justify-between pb-3 border-b border-white/5">
        <h2 className="text-xs font-black uppercase tracking-[0.2em] text-gray-300">{title}</h2>
        <span className="text-xs font-mono bg-white/10 px-2 py-0.5 rounded-md font-bold">{tasks.length}</span>
      </div>
      
      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {tasks.map((task) => (
            <motion.div
              key={task.id}
              layout
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white/5 border border-white/5 rounded-2xl p-4 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer group space-y-2"
              onClick={() => onToggle(task)}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  {status === "done" ? <CheckCircle2 className="text-emerald-400" size={16} /> : 
                   status === "doing" ? <Clock className="text-amber-400 animate-spin-slow" size={16} /> : 
                   <Circle className="text-gray-500" size={16} />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-xs leading-relaxed ${status === "done" ? 'line-through text-gray-500' : 'text-gray-200'}`}>
                    {task.title}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2">
                    <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-full border ${
                      task.priority === 'high' ? 'border-red-500/40 text-red-400 bg-red-500/10' :
                      task.priority === 'medium' ? 'border-amber-500/40 text-amber-400 bg-amber-500/10' :
                      'border-gray-500/40 text-gray-400 bg-gray-500/10'
                    }`}>
                      Prioridad {task.priority}
                    </span>
                    {task.tag && (
                      <span className="text-[9px] text-gray-400 bg-white/5 px-2 py-0.5 rounded-full">
                        {task.tag}
                      </span>
                    )}
                    {task.assignee && (
                      <span className="text-[9px] text-blue-300 ml-auto font-mono">
                        👤 {task.assignee}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
