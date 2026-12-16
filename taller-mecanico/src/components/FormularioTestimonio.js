"use client";

import { useState } from "react";
import { helpHttp } from "@/helpers/helpHttp";

const FRASES_RAPIDAS = [
  "Excelente servicio",
  "Diagnóstico preciso",
  "Precio justo",
  "Muy recomendado",
  "Trabajo rápido",
];

function EstrellasInteractivas({ cantidad = 5, onSelect }) {
  return (
    <div className="flex items-center gap-1.5" aria-label={`${cantidad} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((num) => (
        <button
          key={num}
          type="button"
          onClick={() => onSelect(num)}
          className={`text-2xl leading-none transition-transform cursor-pointer hover:scale-110 ${
            num <= cantidad ? "text-amber-400" : "text-slate-300"
          }`}
        >
          ★
        </button>
      ))}
    </div>
  );
}

export default function FormularioTestimonio({ onTestimonioPublicado }) {
  const [nombreCliente, setNombreCliente] = useState("");
  const [vehiculo, setVehiculo] = useState("");
  const [calificacion, setCalificacion] = useState(5);
  const [comentario, setComentario] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [alertaForm, setAlertaForm] = useState(null);

  const agregarFrase = (frase) => {
    setComentario((prev) => {
      const base = prev.trim();
      if (!base) return `${frase}. `;
      if (base.toLowerCase().includes(frase.toLowerCase())) return prev;
      return `${base} ${frase}. `;
    });
  };

  const manejarSubmit = (e) => {
    e.preventDefault();
    if (!comentario.trim()) {
      setAlertaForm({ tipo: "error", texto: "Por favor escribe tu comentario." });
      return;
    }

    const api = helpHttp();
    setEnviando(true);
    setAlertaForm(null);

    const payload = {
      nombre_cliente: nombreCliente.trim() || null,
      vehiculo: vehiculo.trim() || null,
      calificacion,
      comentario: comentario.trim(),
    };

    api
      .post("/api/testimonios/", {
        body: payload,
        headers: { "Content-Type": "application/json" },
      })
      .then((res) => {
        setEnviando(false);

        if (!res || res.err) {
          setAlertaForm({
            tipo: "error",
            texto: res?.statusText || "Error al registrar el testimonio.",
          });
          return;
        }

        setNombreCliente("");
        setVehiculo("");
        setCalificacion(5);
        setComentario("");

        if (res.esta_publicado === 1 || res.esta_publicado === true) {
          setAlertaForm({
            tipo: "ok",
            texto: "¡Gracias! Tu testimonio fue publicado en la lista.",
          });
          onTestimonioPublicado?.();
        } else {
          setAlertaForm({
            tipo: "info",
            texto: "¡Gracias por escribirnos! Tu comentario pasó a revisión.",
          });
        }
      });
  };

  return (
    <section className="w-full">
      <div className="border-l-4 border-slate-800 pl-3 mb-3">
        <h2 className="text-lg font-extrabold uppercase tracking-wide text-slate-900">
          Formulario — Deja tu opinión
        </h2>
      </div>

      <form
        onSubmit={manejarSubmit}
        className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Nombre <span className="text-slate-400 font-normal">(opcional)</span>
            </label>
            <input
              type="text"
              maxLength={100}
              value={nombreCliente}
              onChange={(e) => setNombreCliente(e.target.value)}
              placeholder="Ej. Carlos Gómez o vacío (Anónimo)"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Vehículo <span className="text-slate-400 font-normal">(opcional)</span>
            </label>
            <input
              type="text"
              maxLength={100}
              value={vehiculo}
              onChange={(e) => setVehiculo(e.target.value)}
              placeholder="Ej. Nissan Sentra"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <span className="block text-sm font-semibold text-slate-700 mb-1.5">
              Calificación
            </span>
            <EstrellasInteractivas cantidad={calificacion} onSelect={setCalificacion} />
          </div>

          <div className="flex flex-wrap gap-2">
            {FRASES_RAPIDAS.map((frase) => (
              <button
                key={frase}
                type="button"
                onClick={() => agregarFrase(frase)}
                className="text-xs bg-slate-100 hover:bg-amber-100 text-slate-700 px-3 py-1 rounded-full transition-colors cursor-pointer"
              >
                + {frase}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label className="font-semibold text-slate-700">Comentario *</label>
            <span className="text-slate-400">{comentario.length}/300</span>
          </div>
          <textarea
            rows={3}
            maxLength={300}
            required
            value={comentario}
            onChange={(e) => setComentario(e.target.value)}
            placeholder="Cuéntanos cómo te fue con el servicio..."
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
          />
        </div>

        {alertaForm && (
          <div
            className={`p-3 rounded-lg text-xs font-medium ${
              alertaForm.tipo === "ok"
                ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                : alertaForm.tipo === "info"
                ? "bg-sky-50 text-sky-800 border border-sky-200"
                : "bg-red-50 text-red-800 border border-red-200"
            }`}
          >
            {alertaForm.texto}
          </div>
        )}

        <button
          type="submit"
          disabled={enviando}
          className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors cursor-pointer"
        >
          {enviando ? "Enviando..." : "Enviar testimonio"}
        </button>
      </form>
    </section>
  );
}