"use client";

import React, { useState, useEffect } from "react";

const NEXUS_HINTS = [
  {
    title: "Gráfica de Dona & Facturación B2B",
    desc: "Visualiza en el dashboard la distribución de los $4.8M MXN facturados entre canales Mayorista, Industrial, Cloud y Soporte con métricas auditadas."
  },
  {
    title: "Directorio de Cuentas B2B con WhatsApp",
    desc: "En el módulo de Clientes (/clients), gestiona líneas de crédito Net 30/60 y contacta a cada comprador corporativo vía WhatsApp directo."
  },
  {
    title: "Trazabilidad Fiscal CFDI 4.0 SAT",
    desc: "En el módulo de Ventas y Facturación, audita folios timbrados ante el SAT, métodos de pago PUE/PPD y descarga representaciones impresas y XMLs."
  }
];

export default function NexusHints() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(0);

  useEffect(() => {
    try {
      const seen = localStorage.getItem("hints_seen_nexus");
      if (!seen) {
        const timer = setTimeout(() => {
          setIsOpen(true);
        }, 1000);
        return () => clearTimeout(timer);
      }
    } catch (e) {}
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    try {
      localStorage.setItem("hints_seen_nexus", "true");
    } catch (e) {}
  };

  const handleNext = () => {
    if (step < NEXUS_HINTS.length - 1) {
      setStep(step + 1);
    } else {
      handleClose();
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => {
          setStep(0);
          setIsOpen(true);
        }}
        className="fixed bottom-6 right-6 z-50 px-3.5 py-2 rounded-2xl bg-[#1C1917] hover:bg-[#2E2A27] text-white border border-[#DDD7CB] text-xs font-bold shadow-xl flex items-center gap-2 transition"
        title="Ver Tips de Operatividad"
      >
        <span>💡</span>
        <span>Tips de Operatividad</span>
      </button>
    );
  }

  const currentHint = NEXUS_HINTS[step];

  return (
    <div className="fixed bottom-6 right-6 max-w-sm w-full bg-[#FFFFFF] border-2 border-[#1C1917] rounded-3xl p-5 shadow-2xl z-50 text-[#1C1917] font-sans">
      <div className="flex items-center justify-between pb-2.5 border-b border-[#E5DFD3]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
            💡
          </div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#78716C]">
            Tip {step + 1} de {NEXUS_HINTS.length}
          </span>
        </div>
        <button
          onClick={handleClose}
          className="p-1 rounded-lg hover:bg-[#FAF8F5] text-[#78716C] transition"
        >
          ✕
        </button>
      </div>

      <div className="my-3 space-y-1.5">
        <h4 className="font-extrabold text-sm text-[#1C1917]">
          {currentHint.title}
        </h4>
        <p className="text-xs text-[#57534E] leading-relaxed">
          {currentHint.desc}
        </p>
      </div>

      <div className="flex items-center justify-between pt-2 border-t border-[#E5DFD3]">
        <div className="flex gap-1">
          {NEXUS_HINTS.map((_, idx) => (
            <div
              key={idx}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === step ? "bg-[#1C1917]" : "bg-[#E5DFD3]"
              }`}
            />
          ))}
        </div>
        <div className="flex gap-2">
          {step > 0 && (
            <button
              onClick={handlePrev}
              className="px-2.5 py-1 rounded-xl bg-[#FAF8F5] hover:bg-[#F3EFE8] text-[#44403C] text-xs font-bold transition"
            >
              Anterior
            </button>
          )}
          <button
            onClick={handleNext}
            className="px-3 py-1 rounded-xl bg-[#1C1917] hover:bg-[#2E2A27] text-white text-xs font-bold transition"
          >
            {step < NEXUS_HINTS.length - 1 ? "Siguiente" : "Entendido"}
          </button>
        </div>
      </div>
    </div>
  );
}
