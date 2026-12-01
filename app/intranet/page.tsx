"use client";

import React, { useState, useEffect, useRef } from "react";
import { db, auth } from "@/lib/firebase";
import { collection, onSnapshot, addDoc, serverTimestamp, query, orderBy, limit } from "firebase/firestore";
import { Send, User as UserIcon, Bell } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  id: string;
  text: string;
  sender: string;
  senderEmail: string;
  timestamp: any;
}

export default function IntranetPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMsg, setNewMsg] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = query(collection(db, "messages"), orderBy("timestamp", "asc"), limit(50));
    const unsub = onSnapshot(q, (snap) => {
      setMessages(snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as Message)));
    });
    return () => unsub();
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMsg.trim() || !auth.currentUser) return;
    await addDoc(collection(db, "messages"), {
      text: newMsg,
      sender: auth.currentUser.displayName || auth.currentUser.email?.split("@")[0],
      senderEmail: auth.currentUser.email,
      timestamp: serverTimestamp()
    });
    setNewMsg("");
  };

  return (
    <div className="h-screen flex flex-col p-10">
      <header className="flex justify-between items-center mb-10 shrink-0">
        <div>
          <h1 className="text-4xl font-black tracking-tightest flex items-center gap-4 italic uppercase">
            Staff / Intranet 
            <Bell size={24} className="text-gray-700 animate-pulse" />
          </h1>
          <p className="text-gray-500 font-bold text-xs mt-1">Sala de Comunicación Interna Segura</p>
        </div>
      </header>

      <div className="flex-1 bg-white/5 border border-white/10 rounded-[40px] backdrop-blur-3xl overflow-hidden flex flex-col shadow-2xl">
        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-10 space-y-6 no-scrollbar relative">
          <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-[#0f172a] to-transparent pointer-events-none sticky z-10 opacity-40"></div>
          
          <AnimatePresence>
            {messages.map((m) => {
              const isMe = m.senderEmail === auth.currentUser?.email;
              return (
                <motion.div 
                  key={m.id}
                  initial={{ opacity: 0, x: isMe ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[70%] group flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-center gap-2 mb-2">
                       {!isMe && <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center text-[10px]">👔</div>}
                       <span className="text-[10px] text-gray-500 font-black uppercase tracking-widest">{m.sender}</span>
                       {isMe && <div className="w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center text-[10px] text-blue-400">YO</div>}
                    </div>
                    <div className={`
                      px-6 py-4 rounded-3xl text-sm font-medium shadow-lg transition-all
                      ${isMe ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white/10 text-gray-200 rounded-tl-none border border-white/10'}
                    `}>
                      {m.text}
                    </div>
                    <span className="mt-2 text-[8px] text-gray-700 font-black opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-tighter">
                      Enviado hace un momento
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
          <div ref={scrollRef} />
        </div>

        {/* Input Bar */}
        <div className="p-8 bg-white/5 border-t border-white/5 backdrop-blur-md">
          <form onSubmit={handleSend} className="relative">
            <input 
              value={newMsg}
              onChange={(e) => setNewMsg(e.target.value)}
              placeholder="Escribe un mensaje al equipo..."
              className="w-full bg-white/5 border border-white/10 rounded-full px-10 py-5 outline-none focus:border-blue-500/40 transition-all font-medium pr-20"
            />
            <button 
              type="submit"
              className="absolute right-3 top-1/2 -translate-y-1/2 p-4 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full shadow-lg shadow-blue-900/40 hover:scale-110 active:scale-95 transition-all"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
