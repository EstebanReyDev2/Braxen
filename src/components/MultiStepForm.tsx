"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Rocket,
  Layout,
  ShoppingBag,
  Database,
  Palette,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Check,
  Loader2,
} from "lucide-react";

const projectTypes = [
  { id: "landing", label: "Landing Page", icon: Rocket },
  { id: "corporate", label: "Sitio Corporativo", icon: Layout },
  { id: "ecommerce", label: "E-Commerce", icon: ShoppingBag },
  { id: "webapp", label: "Web App", icon: Database },
  { id: "design", label: "Diseño UI/UX", icon: Palette },
  { id: "other", label: "Otro / No sé", icon: ShieldCheck },
];

const budgetRanges = [
  { id: "small", label: "$500 – $1.500 USD", desc: "Landing o sitio básico" },
  { id: "medium", label: "$1.500 – $4.000 USD", desc: "Sitio corporativo o e-commerce" },
  { id: "large", label: "$4.000 – $8.000 USD", desc: "E-commerce complejo o web app" },
  { id: "enterprise", label: "+$8.000 USD", desc: "Proyecto enterprise o a medida" },
];

interface MultiStepFormProps {
  onClose?: () => void;
}

export default function MultiStepForm({ onClose }: MultiStepFormProps) {
  const [step, setStep] = useState(0);
  const [selectedType, setSelectedType] = useState("");
  const [selectedBudget, setSelectedBudget] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formStatus, setFormStatus] = useState<"idle" | "loading" | "success">("idle");
  const [toast, setToast] = useState<{ message: string; type: "error" } | null>(null);

  const totalSteps = 3;

  const canNext = () => {
    if (step === 0) return selectedType !== "";
    if (step === 1) return selectedBudget !== "";
    if (step === 2)
      return (
        formData.name.trim().length >= 3 &&
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      );
    return false;
  };

  const handleSubmit = async () => {
    if (!canNext()) {
      setToast({ message: "Completá todos los campos.", type: "error" });
      return;
    }

    setFormStatus("loading");

    const typeLabel = projectTypes.find((t) => t.id === selectedType)?.label || "";
    const budgetLabel = budgetRanges.find((b) => b.id === selectedBudget)?.label || "";

    const FORM_ENDPOINT = "https://formspree.io/f/xlgpjjqg";

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: `[${typeLabel}] [${budgetLabel}] ${formData.message.trim()}`,
          _subject: `Consulta MULTI-STEP de ${formData.name.trim()} - Braxen`,
        }),
      });

      if (response.ok) {
        if (typeof window !== "undefined") {
          const w = window as unknown as { dataLayer?: Array<Record<string, unknown>> };
          w.dataLayer = w.dataLayer || [];
          w.dataLayer.push({
            event: "lead_submission",
            form_name: "multi_step_form",
            project_type: typeLabel,
            budget_range: budgetLabel,
          });
        }
        setFormStatus("success");
      } else {
        throw new Error("Error");
      }
    } catch {
      setFormStatus("idle");
      setToast({ message: "Error al enviar. Intentá de nuevo.", type: "error" });
    }
  };

  return (
    <div className="w-full">
      {/* Progress bar */}
      <div className="flex items-center gap-2 mb-8">
        {[0, 1, 2].map((s) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                s <= step ? "bg-brand-cyan" : "bg-white/10"
              }`}
            />
          </div>
        ))}
        <span className="text-xs font-mono text-gray-500 ml-2">
          {step + 1}/{totalSteps}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {/* STEP 0: Project Type */}
        {step === 0 && (
          <motion.div
            key="step0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-display font-bold text-white mb-2">
              ¿Qué tipo de proyecto necesitás?
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Elegí la opción que mejor describa tu idea.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {projectTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`flex flex-col items-center gap-2 p-4 border transition-all duration-300 ${
                      selectedType === type.id
                        ? "border-brand-cyan bg-brand-cyan/10 text-brand-cyan"
                        : "border-white/10 bg-white/[0.03] text-gray-400 hover:border-white/30"
                    }`}
                  >
                    <Icon size={20} />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {type.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* STEP 1: Budget */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-display font-bold text-white mb-2">
              ¿Cuál es tu presupuesto estimado?
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Nos ayuda a proponerte la mejor solución técnica.
            </p>

            <div className="space-y-3">
              {budgetRanges.map((budget) => (
                <button
                  key={budget.id}
                  onClick={() => setSelectedBudget(budget.id)}
                  className={`w-full text-left p-4 border transition-all duration-300 flex justify-between items-center ${
                    selectedBudget === budget.id
                      ? "border-brand-cyan bg-brand-cyan/10"
                      : "border-white/10 bg-white/[0.03] hover:border-white/30"
                  }`}
                >
                  <div>
                    <span
                      className={`font-bold text-sm ${
                        selectedBudget === budget.id
                          ? "text-brand-cyan"
                          : "text-white"
                      }`}
                    >
                      {budget.label}
                    </span>
                    <p className="text-gray-500 text-xs mt-1">{budget.desc}</p>
                  </div>
                  {selectedBudget === budget.id && (
                    <Check size={18} className="text-brand-cyan" />
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* STEP 2: Contact Info */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-xl font-display font-bold text-white mb-2">
              ¿Cómo te contactamos?
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              Completá tus datos y te enviamos una propuesta personalizada.
            </p>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-gray-500">
                    Nombre
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-black border border-white/20 p-3 text-white text-sm focus:border-brand-cyan focus-visible:ring-2 focus-visible:ring-brand-cyan outline-none transition-all"
                    placeholder="Tu nombre"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider text-gray-500">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-black border border-white/20 p-3 text-white text-sm focus:border-brand-cyan focus-visible:ring-2 focus-visible:ring-brand-cyan outline-none transition-all"
                    placeholder="tu@email.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-gray-500">
                  Contanos tu idea (opcional)
                </label>
                <textarea
                  rows={3}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-black border border-white/20 p-3 text-white text-sm focus:border-brand-cyan focus-visible:ring-2 focus-visible:ring-brand-cyan outline-none transition-all resize-none"
                  placeholder="¿Qué tenés en mente?"
                />
              </div>
            </div>
          </motion.div>
        )}

        {/* STEP 3: Success */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="text-center py-8"
          >
            <div className="w-16 h-16 bg-brand-cyan/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check size={32} className="text-brand-cyan" />
            </div>
            <h3 className="text-2xl font-display font-bold text-white mb-3">
              ¡Solicitud Enviada!
            </h3>
            <p className="text-gray-400 text-sm max-w-md mx-auto mb-8">
              Recibimos tu consulta. Nuestro equipo la analiza y te contactamos
              en menos de 24 horas con una propuesta personalizada.
            </p>
            <button
              onClick={onClose}
              className="px-8 py-3 bg-white/5 border border-white/10 text-white text-xs font-bold uppercase tracking-[0.2em] hover:border-brand-cyan/50 hover:text-brand-cyan transition-all"
            >
              Cerrar
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 p-3 bg-[#ff0055]/10 border border-[#ff0055]/30 text-[#ff0055] text-xs font-mono"
          >
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation buttons */}
      {step < 3 && (
        <div className="flex justify-between items-center mt-8 pt-6 border-t border-white/5">
          {step > 0 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-[0.2em] hover:text-white transition-colors"
            >
              <ArrowLeft size={14} />
              Atrás
            </button>
          ) : (
            <div />
          )}

          {step < 2 ? (
            <button
              onClick={() => canNext() && setStep(step + 1)}
              disabled={!canNext()}
              className={`flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-all border ${
                canNext()
                  ? "bg-white text-black border-white hover:bg-brand-cyan hover:border-brand-cyan"
                  : "bg-white/5 text-gray-500 border-white/10 cursor-not-allowed"
              }`}
            >
              Siguiente
              <ArrowRight size={14} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={!canNext() || formStatus === "loading"}
              className={`flex items-center gap-2 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] transition-all border ${
                formStatus === "loading"
                  ? "bg-white/5 text-gray-400 border-white/10 cursor-wait"
                  : canNext()
                    ? "bg-white text-black border-white hover:bg-brand-cyan hover:border-brand-cyan"
                    : "bg-white/5 text-gray-500 border-white/10 cursor-not-allowed"
              }`}
            >
              {formStatus === "loading" ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  Enviando...
                </>
              ) : (
                <>
                  Enviar Solicitud
                  <ArrowRight size={14} />
                </>
              )}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
