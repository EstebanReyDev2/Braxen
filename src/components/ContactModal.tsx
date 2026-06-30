"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import MultiStepForm from "./MultiStepForm";

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMessage?: string;
}

export default function ContactModal({
  isOpen,
  onClose,
}: ContactModalProps) {
  useEffect(() => {
    if (isOpen) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      document.body.style.overflow = "unset";
      document.body.style.paddingRight = "0px";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.body.style.paddingRight = "0px";
    };
  }, [isOpen]);

  const handleWhatsappClick = () => {
    window.open(
      "https://wa.me/5491125196436?text=Hola,%20me%20interesa%20iniciar%20un%20proyecto%20con%20BRAXEN.",
      "_blank"
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-xl"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-2xl bg-[#0a0a0a] border border-white/10 shadow-[0_0_50px_rgba(0,240,255,0.1)] overflow-hidden flex flex-col max-h-[90vh] overflow-y-auto"
          >
            <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-brand-cyan/50 -translate-x-2 -translate-y-2" />
            <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-brand-cyan/50 translate-x-2 translate-y-2" />

            {/* Header */}
            <div className="flex justify-between items-start p-8 border-b border-white/5 bg-white/[0.02]">
              <div>
                <span className="text-brand-cyan font-mono text-xs tracking-[0.2em] uppercase mb-2 block">
                  Inicializar Protocolo
                </span>
                <h2 className="text-3xl font-display font-bold text-white">
                  INICIAR <span className="text-chrome">PROYECTO</span>
                </h2>
              </div>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white hover:rotate-90 transition-all duration-300 p-2 focus-visible:ring-2 focus-visible:ring-brand-cyan rounded-full"
                aria-label="Cerrar modal"
              >
                <X size={24} />
              </button>
            </div>

            <div className="p-8 space-y-8">
              {/* WhatsApp quick action */}
              <button
                onClick={handleWhatsappClick}
                className="group cursor-pointer relative overflow-hidden bg-[#25D366]/5 border border-[#25D366]/20 hover:border-[#25D366] p-6 transition-all duration-300 w-full text-left"
              >
                <div className="absolute inset-0 bg-[#25D366]/5 translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 ease-in-out" />
                <div className="relative z-10 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="bg-[#1a3a15] p-3 rounded-full">
                      <img
                        src="/IconWsp.svg"
                        alt="WhatsApp"
                        className="w-6 h-6"
                      />
                    </div>
                    <div>
                      <h3 className="text-white font-bold text-lg">
                        WhatsApp
                      </h3>
                      <p className="text-[#25D366] text-sm font-mono opacity-80">
                        Iniciar conversación directa
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="text-[#25D366] group-hover:translate-x-2 transition-transform" />
                </div>
              </button>

              {/* Divider */}
              <div className="flex items-center gap-4">
                <div className="h-px bg-white/10 flex-grow" />
                <span className="text-gray-500 text-xs uppercase tracking-widest">
                  Formulario de Proyecto
                </span>
                <div className="h-px bg-white/10 flex-grow" />
              </div>

              {/* Multi-step form */}
              <MultiStepForm onClose={onClose} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
