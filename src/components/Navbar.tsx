"use client";

import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Servicios", href: "#services" },
  { label: "Proceso", href: "#process" },
  { label: "Proyectos", href: "#work" },
  { label: "Blog", href: "#blog" },
  { label: "Testimonios", href: "#testimonials" },
];

interface NavbarProps {
  onOpenContact: () => void;
}

export default function Navbar({ onOpenContact }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      aria-label="Navegación principal"
      className={`fixed top-0 w-full z-50 transition-all duration-500 border-b ${
        isScrolled
          ? "bg-black/90 border-white/10 shadow-lg backdrop-blur-xl py-3 md:py-4"
          : "bg-transparent border-transparent py-4 md:py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a
          href="#hero"
          className="text-xl md:text-2xl font-display font-bold tracking-widest text-white flex items-center gap-1"
        >
          BRAXEN
          <span className="w-1.5 h-1.5 bg-brand-cyan rounded-full inline-block" />
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center space-x-10">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="group relative text-[10px] font-medium text-gray-400 hover:text-white transition-colors tracking-[0.2em] uppercase focus:outline-none focus:text-brand-cyan"
            >
              {label}
              <span className="absolute bottom-[-4px] left-0 block h-[1px] w-full origin-left scale-x-0 transform bg-brand-cyan transition-transform duration-300 ease-out group-hover:scale-x-100" />
            </a>
          ))}
          <button
            onClick={onOpenContact}
            className="px-6 py-2 border border-white/10 text-[10px] uppercase tracking-[0.2em] bg-white/5 hover:border-brand-cyan/50 hover:text-brand-cyan transition-all font-bold focus:outline-none focus:ring-1 focus:ring-brand-cyan/50"
          >
            Iniciar Proyecto
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          aria-label={isMobileOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={isMobileOpen}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isMobileOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10">
          <div className="flex flex-col items-center py-8 space-y-6">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setIsMobileOpen(false)}
                className="text-sm font-medium text-gray-400 hover:text-white transition-colors tracking-[0.2em] uppercase"
              >
                {label}
              </a>
            ))}
            <button
              onClick={() => {
                setIsMobileOpen(false);
                onOpenContact();
              }}
              className="px-8 py-3 border border-white/10 text-xs uppercase tracking-[0.2em] bg-white/5 hover:border-brand-cyan/50 hover:text-brand-cyan transition-all font-bold"
            >
              Iniciar Proyecto
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
