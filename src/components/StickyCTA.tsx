"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface StickyCTAProps {
  onOpenContact: () => void;
}

export default function StickyCTA({ onOpenContact }: StickyCTAProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight * 0.8);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-0 left-0 w-full z-40 pointer-events-none hidden md:block"
        >
          <div className="max-w-7xl mx-auto px-6 pb-6 flex justify-start pointer-events-auto">
            <button
              onClick={onOpenContact}
              className="group flex items-center gap-3 px-8 py-4 bg-white text-black font-bold text-xs uppercase tracking-[0.2em] hover:bg-brand-cyan transition-all duration-300 shadow-[0_-4px_30px_rgba(0,0,0,0.5)] border border-white/10 hover:border-brand-cyan"
            >
              <span>Iniciar Proyecto</span>
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
