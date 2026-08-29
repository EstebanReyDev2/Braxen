"use client";

import React from "react";

export default function FooterSection() {
  return (
    <footer className="bg-black py-16 border-t border-white/10 text-center md:text-left relative overflow-hidden">
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/3 w-full text-center pointer-events-none select-none z-0">
        <div className="text-[15vw] leading-none font-bold text-white/[0.03] font-display tracking-tighter">
          BRAXEN
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center relative z-10">
        <div className="mb-8 md:mb-0">
          <h3 className="text-2xl font-display font-bold text-white tracking-widest">
            BRAXEN<span className="text-brand-cyan">.</span>
          </h3>
          <p className="text-gray-600 text-[10px] mt-2 font-mono tracking-widest">
            EST. 2024 — DIGITAL ENGINEERING
          </p>
        </div>

        <div className="flex flex-col items-center md:items-end gap-6 mb-8 md:mb-0">
          <a
            href="https://www.instagram.com/braxen.studio/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-500 hover:text-brand-cyan transition-all group"
            aria-label="Instagram de BRAXEN"
          >
            <img
              src="/instagram-logo-facebook-2-svgrepo-com.svg"
              alt=""
              className="w-5 h-5 group-hover:scale-110 transition-transform"
            />
            <span className="text-[10px] uppercase tracking-[0.3em] font-mono">
              @braxen.studio
            </span>
          </a>
          <a
            href="#hero"
            className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-gray-500 hover:text-brand-cyan transition-all"
          >
            Volver Arriba ↑
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-mono relative z-10">
        <p>© {new Date().getFullYear()} BRAXEN STUDIO. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <span className="hover:text-gray-200 transition-colors cursor-pointer">
            Política de Privacidad
          </span>
          <span className="hover:text-gray-200 transition-colors cursor-pointer">
            Términos de Servicio
          </span>
        </div>
      </div>
    </footer>
  );
}
