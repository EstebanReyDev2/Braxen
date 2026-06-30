"use client";

import React, { useEffect, useRef } from "react";
import { motion, useInView, useSpring, useMotionValue } from "framer-motion";

const stats = [
  { label: "Proyectos Entregados", value: 45, suffix: "+", desc: "A tiempo y presupuesto" },
  { label: "Tasa de Conversión", value: 120, suffix: "%", desc: "Promedio post-lanzamiento" },
  { label: "Uptime Garantizado", value: 99.9, suffix: "%", desc: "Infraestructura robusta" },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 50, stiffness: 100 });
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Number.isInteger(value)
          ? Math.floor(latest).toString()
          : latest.toFixed(1);
      }
    });
    return () => springValue.clearListeners();
  }, [springValue, value]);

  return (
    <span className="flex">
      <span ref={ref}>0</span>
      {suffix}
    </span>
  );
}

export default function TrustSection() {
  return (
    <section className="py-20 bg-black relative border-y border-white/5 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-brand-cyan/50 to-transparent opacity-20" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative group bg-white/[0.03] border border-white/5 p-8 hover:border-brand-cyan/30 transition-all duration-300 gpu-boost"
            >
              <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/20 group-hover:border-brand-cyan transition-colors" />
              <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/20 group-hover:border-brand-cyan transition-colors" />

              <div className="flex flex-col items-center md:items-start">
                <div className="text-4xl md:text-6xl font-display font-bold text-white mb-2 group-hover:text-brand-cyan transition-colors flex">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="h-0.5 w-12 bg-white/20 mb-4 group-hover:bg-brand-cyan group-hover:w-full transition-all duration-500" />
                <div className="text-sm font-bold text-white uppercase tracking-widest mb-1">
                  {stat.label}
                </div>
                <div className="text-xs text-gray-500 font-mono">{stat.desc}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
