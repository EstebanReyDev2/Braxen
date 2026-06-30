"use client";

import React from "react";
import MultiStepForm from "../MultiStepForm";
import { StaggerChildren, StaggerItem } from "../AnimatedSection";

export default function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[500px] bg-brand-cyan/5 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <StaggerChildren className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left: Copy */}
          <StaggerItem>
            <div className="lg:sticky lg:top-32">
              <span className="text-brand-cyan font-mono text-xs tracking-[0.2em] uppercase mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-brand-cyan" />
                Contacto
              </span>

              <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
                ¿LISTO PARA <br />
                <span className="text-chrome">ESCALAR?</span>
              </h2>

              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8 max-w-md">
                Transformamos visiones ambiciosas en arquitectura digital de alto
                rendimiento. Completá el formulario y te enviamos una propuesta
                personalizada en menos de 24 horas.
              </p>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <span className="text-brand-cyan font-mono">✓</span>
                  <span>Respuesta en menos de 24h</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <span className="text-brand-cyan font-mono">✓</span>
                  <span>Presupuesto a medida sin compromiso</span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-400">
                  <span className="text-brand-cyan font-mono">✓</span>
                  <span>NDA disponible bajo pedido</span>
                </div>
              </div>
            </div>
          </StaggerItem>

          {/* Right: Multi-step form */}
          <StaggerItem>
            <div className="bg-white/[0.03] border border-white/5 p-8 lg:p-10">
              <MultiStepForm />
            </div>
          </StaggerItem>
        </StaggerChildren>
      </div>
    </section>
  );
}
