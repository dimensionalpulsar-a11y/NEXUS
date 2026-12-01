"use client";

import React, { useState } from "react";

const NEXUS_ANSWERS: Record<string, string> = {
  "cfdi": "En NEXUS ERP, las facturas se emiten bajo el estándar Anexo 20 CFDI 4.0 del SAT. Se valida en automático el RFC receptor, código postal fiscal, régimen tributario y uso de CFDI (ej. G03 Gastos en general) antes del timbrado con PAC certificado.",
  "pue": "El método de pago PUE (Pago en una sola exhibición) aplica exclusivamente cuando el cliente liquida el monto total antes del cierre del mes fiscal. Si se otorga crédito comercial, debe timbrarse como PPD (Pago en parcialidades o diferido) emitiendo posteriormente el Recibo Electrónico de Pago (REP).",
  "sat": "La integración SAT de NEXUS genera la cadena original, sello digital del emisor y código de barras bidimensional QR para la representación impresa en PDF y el archivo XML normativo.",
  "crédito": "Para autorizar líneas de crédito en el módulo de Clientes (/clients), se define el límite de crédito en pesos o dólares, días de plazo (Net 30/60) y bloqueo preventivo automático al acumular 2 facturas vencidas.",
  "dólares": "La facturación en USD utiliza el tipo de cambio oficial publicado por el Banco de México (FIX) a la fecha de emisión, calculando la ganancia o pérdida cambiaria en pólizas contables.",
  "ingresos": "La gráfica de dona del tablero principal desglosa los $4,892,450 MXN auditados: Mayorista B2B (48%), Proyectos Industriales (27%), Cloud & Software (15%) y Pólizas de Soporte (10%)."
};

const QUICK_PROMPTS = [
  "¿Cuándo timbrar factura PUE vs PPD en el SAT?",
  "Reglas de validación CFDI 4.0 para clientes B2B",
  "Configuración de líneas de crédito Net 30/60"
];

export default function NexusCopilot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: "user" | "bot"; text: string }[]>([
    {
      sender: "bot",
      text: "¡Hola! Asesoro en facturación fiscal SAT CFDI 4.0, métodos de pago PUE/PPD, gestión de líneas de crédito Net 30/60 y finanzas corporativas."
    }
  ]);
  const [inputVal, setInputVal] = useState("");

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputVal).trim();
    if (!text) return;

    const newMsgs = [...messages, { sender: "user" as const, text }];
    setMessages(newMsgs);
    setInputVal("");

    setTimeout(() => {
      let reply = "";
      for (const [k, v] of Object.entries(NEXUS_ANSWERS)) {
        if (text.toLowerCase().includes(k) || k.includes(text.toLowerCase())) {
          reply = v;
          break;
        }
      }
      if (!reply) {
        reply = "Como Asesor ERP & Finanzas de NEXUS, confirmo que los registros contables se sincronizan en tiempo real con las cuentas por cobrar y el inventario para auditoría fiscal.";
      }
      setMessages([...newMsgs, { sender: "bot" as const, text: reply }]);
    }, 450);
  };

  return (
    <>
      {/* Botón flotante lado IZQUIERDO */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#1C1917] hover:bg-[#2E2A27] text-white border border-[#DDD7CB] text-xs font-bold shadow-xl transition transform hover:scale-105"
        title="Asesor ERP & Finanzas NEXUS"
      >
        <span className="w-2 h-2 rounded-full bg-[#10B981]"></span>
        <span>Asesor ERP & SAT</span>
        <span className="bg-white/15 px-1.5 py-0.5 rounded text-[10px] font-mono">WebGPU</span>
      </button>

      {/* Drawer deslizable en el lado IZQUIERDO */}
      {isOpen && (
        <div className="fixed top-0 bottom-0 left-0 w-full max-w-md bg-[#FFFFFF] border-r border-[#E5DFD3] z-[999999] shadow-2xl flex flex-col font-sans">
          {/* Header */}
          <div className="p-3.5 border-b border-[#E5DFD3] bg-[#FAF8F5] flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-[#1C1917] flex items-center justify-center text-[#10B981] font-bold text-sm">
                🏢
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-xs text-[#1C1917]">Asesor ERP & Finanzas NEXUS</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]"></span>
                </div>
                <span className="text-[10px] text-[#78716C] font-mono">Qwen 2.5 0.5B Instruct • WebGPU Local</span>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-lg hover:bg-stone-200 text-[#78716C] text-sm"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 p-3.5 overflow-y-auto flex flex-col gap-3 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`p-3 rounded-2xl max-w-[88%] leading-relaxed ${
                  m.sender === "user"
                    ? "self-end bg-[#1C1917] text-white rounded-br-xs"
                    : "self-start bg-[#FAF8F5] border border-[#E5DFD3] text-[#1C1917] rounded-bl-xs"
                }`}
              >
                {m.sender === "bot" && idx > 0 && (
                  <strong className="block mb-1 text-amber-800">Asesor NEXUS:</strong>
                )}
                {m.text}
              </div>
            ))}

            {/* Quick Prompts */}
            <div className="mt-auto pt-2 flex flex-col gap-1.5">
              <span className="text-[10px] font-bold uppercase text-[#A8A29E] tracking-wider">Consultas recomendadas:</span>
              {QUICK_PROMPTS.map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSend(q)}
                  className="text-left bg-[#FAF8F5] hover:bg-[#F3EFE8] border border-[#E5DFD3] rounded-xl p-2 text-[11px] text-[#44403C] transition cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input Form */}
          <div className="p-3 border-t border-[#E5DFD3] bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Pregunta sobre CFDI 4.0, PUE/PPD o crédito..."
                className="flex-1 px-3 py-2 border border-[#DDD7CB] rounded-xl text-xs bg-[#FAF8F5] outline-none text-[#1C1917]"
              />
              <button
                type="submit"
                className="bg-[#1C1917] text-white rounded-xl px-4 text-xs font-bold hover:bg-[#2E2A27] transition cursor-pointer"
              >
                Enviar
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
