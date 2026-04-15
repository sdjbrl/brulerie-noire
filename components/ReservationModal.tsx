"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const inputClass =
  "w-full bg-[#1a1209] border border-[#2a1f14] rounded px-4 py-3 text-[#f5f0e8] text-sm placeholder-[#4a3f32] focus:outline-none focus:border-[#c8922a] transition-colors duration-200";

const labelClass = "block text-[#9e8e7a] text-xs mb-1.5 tracking-wide uppercase";

type Status = "idle" | "loading" | "success" | "error";

export default function ReservationModal({ isOpen, onClose }: Props) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: "2",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/reservation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      setForm({ name: "", email: "", phone: "", date: "", time: "", guests: "2", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            className="fixed inset-0 bg-black/80 z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="relative w-full max-w-lg bg-[#0a0705] border border-[#2a1f14] rounded-xl p-8 max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-[#9e8e7a] hover:text-[#f5f0e8] transition-colors text-xl leading-none"
                aria-label="Fermer"
              >
                ×
              </button>

              <h2 className="font-playfair text-2xl text-[#f5f0e8] mb-1">Réserver une table</h2>
              <p className="text-[#9e8e7a] text-sm mb-6">
                47 rue de la Roquette, Paris 11e · Confirmation par email
              </p>

              {status === "success" ? (
                <div className="text-center py-8">
                  <div className="text-[#c8922a] text-4xl mb-4">✓</div>
                  <p className="text-[#f5f0e8] font-playfair text-lg mb-2">Demande envoyée</p>
                  <p className="text-[#9e8e7a] text-sm mb-6">
                    Nous vous confirmerons votre réservation dans les plus brefs délais.
                  </p>
                  <button
                    onClick={onClose}
                    className="px-6 py-2 bg-[#c8922a] text-[#0a0705] rounded text-sm font-medium hover:bg-[#e8b84b] transition-colors"
                  >
                    Fermer
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Nom *</label>
                      <input
                        type="text"
                        className={inputClass}
                        placeholder="Jean Dupont"
                        value={form.name}
                        onChange={(e) => update("name", e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Téléphone</label>
                      <input
                        type="tel"
                        className={inputClass}
                        placeholder="06 XX XX XX XX"
                        value={form.phone}
                        onChange={(e) => update("phone", e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Email *</label>
                    <input
                      type="email"
                      className={inputClass}
                      placeholder="jean@exemple.fr"
                      value={form.email}
                      onChange={(e) => update("email", e.target.value)}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-4">
                    <div className="col-span-1">
                      <label className={labelClass}>Personnes *</label>
                      <select
                        className={inputClass}
                        value={form.guests}
                        onChange={(e) => update("guests", e.target.value)}
                        required
                      >
                        {[1,2,3,4,5,6,7,8].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? "personne" : "personnes"}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className={labelClass}>Date *</label>
                      <input
                        type="date"
                        className={inputClass}
                        value={form.date}
                        onChange={(e) => update("date", e.target.value)}
                        min={new Date().toISOString().split("T")[0]}
                        required
                      />
                    </div>
                    <div>
                      <label className={labelClass}>Heure *</label>
                      <select
                        className={inputClass}
                        value={form.time}
                        onChange={(e) => update("time", e.target.value)}
                        required
                      >
                        <option value="">—</option>
                        {["07:30","08:00","08:30","09:00","09:30","10:00","10:30","11:00",
                          "11:30","12:00","14:00","14:30","15:00","15:30","16:00","16:30",
                          "17:00","17:30","18:00","18:30"].map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className={labelClass}>Message (optionnel)</label>
                    <textarea
                      className={`${inputClass} resize-none`}
                      rows={3}
                      placeholder="Occasion spéciale, allergies, demande particulière..."
                      value={form.message}
                      onChange={(e) => update("message", e.target.value)}
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-red-400 text-sm">
                      Une erreur est survenue. Veuillez réessayer ou nous appeler.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full py-3 bg-[#c8922a] text-[#0a0705] rounded font-medium text-sm hover:bg-[#e8b84b] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? "Envoi en cours..." : "Confirmer la réservation"}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
