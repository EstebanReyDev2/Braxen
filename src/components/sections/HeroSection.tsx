"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";

const ThreeScene = dynamic(() => import("../three/ThreeScene"), {
  ssr: false,
  loading: () => null,
});

interface HeroSectionProps {
  onOpenContact: () => void;
}

export default function HeroSection({ onOpenContact }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const yText = useTransform(scrollYProgress, [0, 1], [0, 100]);

  return (
    <div
      id="hero"
      ref={containerRef}
      className="h-screen w-full flex flex-col items-center justify-center overflow-hidden relative"
    >
      {/* Three.js 3D Background — loaded client-only */}
      <ThreeScene />

      <motion.div
        style={{ opacity, willChange: "opacity" }}
        className="fixed inset-0 w-full h-full z-0 pointer-events-none"
      >
        <div className="absolute inset-0 bg-black z-0" />

        <div className="absolute inset-0 z-0">
          <img
            src="https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773164450/Logo_Braxen_ojzojg.webp"
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-10 blur-[20px] scale-105"
          />
          <div className="absolute inset-0 bg-black/20" />
        </div>

        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="w-full h-full">
            <img
              src="https://res.cloudinary.com/dc5mgva7a/image/upload/q_auto,f_auto/v1773164450/Logo_Braxen_ojzojg.webp"
              alt="BRAXEN — Agencia de desarrollo web y soluciones digitales en Buenos Aires"
              className="w-full h-full object-contain opacity-40 md:opacity-30 gpu-boost"
            />
          </div>
        </div>

        <div className="absolute top-0 left-0 w-full h-40 md:h-48 bg-gradient-to-b from-black to-transparent z-20" />
        <div className="absolute bottom-0 left-0 w-full h-48 md:h-64 bg-gradient-to-t from-black via-black/80 to-transparent z-20" />
      </motion.div>

      <motion.div
        className="fixed top-1/2 left-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-brand-cyan/10 blur-[80px] rounded-full z-0 pointer-events-none mix-blend-screen will-change-transform"
        style={{ x: "-50%", y: "-50%", opacity }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        style={{ y: yText, willChange: "transform" }}
        className="relative z-30 flex flex-col items-center text-center px-4 w-full max-w-7xl mx-auto mt-[-5vh]"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mb-8 w-full flex justify-center"
        >
          <div className="grid grid-cols-[1fr_auto_1fr] items-center w-full max-w-3xl px-6 gap-4">
            <div className="flex items-center justify-end gap-4">
              <p className="text-gray-200 font-light text-[11px] md:text-base tracking-[0.2em] uppercase whitespace-nowrap mr-[-0.2em]">
                Diseño Web
              </p>
            </div>
            <span className="text-brand-cyan relative top-[-1px]">•</span>
            <div className="flex items-center justify-start gap-4">
              <p className="text-gray-200 font-light text-[11px] md:text-base tracking-[0.2em] uppercase whitespace-nowrap">
                ALTA CONVERSIÓN
              </p>
            </div>
          </div>
        </motion.div>

        <h1 className="relative flex flex-col items-center w-full">
          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[14vw] sm:text-7xl lg:text-[7.5rem] font-display font-black tracking-tighter leading-[0.8] z-20 bg-clip-text text-transparent bg-gradient-to-b from-gray-300 from-30% to-brand-cyan/60 px-2 pb-2 block"
          >
            DESARROLLO
          </motion.span>

          <motion.span
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[14vw] sm:text-7xl lg:text-[7.5rem] font-display font-black tracking-tighter leading-[0.8] z-20 relative -mt-1 md:-mt-4 bg-clip-text text-transparent bg-gradient-to-b from-gray-300 from-30% to-brand-cyan/60 px-2 pb-2 block"
          >
            WEB
          </motion.span>
        </h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-12 flex flex-col items-center gap-8 relative z-20"
        >
          <button
            onClick={onOpenContact}
            className="group relative px-6 py-2.5 md:px-8 md:py-3 bg-white/5 border border-white/10 hover:border-brand-cyan/50 transition-all duration-300 overflow-hidden backdrop-blur-sm"
          >
            <div className="absolute inset-0 bg-brand-cyan/20 translate-y-full group-hover:translate-y-0 transition-transform duration-500 blur-md" />
            <span className="relative z-10 text-xs font-bold uppercase tracking-[0.25em] text-white pl-[0.25em]">
              Iniciar Proyecto
            </span>
          </button>
        </motion.div>
      </motion.div>
    </div>
  );
}
