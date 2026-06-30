"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquareText } from "lucide-react";

export default function FloatingContact() {
  return (
    <motion.a
      href="https://wa.me/5491125196436?text=Hola,%20me%20gustar%C3%ADa%20cotizar%20un%20proyecto."
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_0_20px_rgba(0,240,255,0.15)] group hover:border-brand-cyan/50 hover:shadow-[0_0_30px_rgba(0,240,255,0.3)] hover:-translate-y-1 transition-all duration-300"
      aria-label="Contactar directamente"
    >
      <div className="relative">
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-cyan opacity-75" />
          <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-cyan" />
        </span>
        <MessageSquareText className="w-5 h-5 text-brand-cyan group-hover:scale-110 transition-transform duration-300" />
      </div>

      <span className="text-sm font-mono font-bold text-white uppercase tracking-wider hidden md:block group-hover:text-brand-cyan transition-colors">
        Hablanos
      </span>
    </motion.a>
  );
}
