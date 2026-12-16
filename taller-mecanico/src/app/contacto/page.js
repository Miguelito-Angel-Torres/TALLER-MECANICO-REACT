"use client";

import React, { useState } from "react";
import { helpHttp } from "@/helpers/helpHttp";
import Loader from "@/Loader/Loader";
import Message from "@/Loader/Message";
import WhatsAppButton, { abrirWhatsApp } from "@/components/WhatsAppButton";

const initialForm = {
  nombre_cliente: "",
  telefono: "",
  mensaje: "",
};

const MOTIVOS_RAPIDOS = [
  "Mantenimiento preventivo",
  "Frenos / Suspensión",
  "Diagnóstico / Motor",
  "Cotizar repuestos",
];

const PALABRAS_PROHIBIDAS = [
  "ctmr",
  "ctm",
  "conchatumadre",
  "concha tu madre",
  "burro",
  "burra",
  "idiota",
  "imbecil",
  "estupido",
  "estupida",
  "tarado",
  "tarada",
  "cojudo",
  "cojuda",
  "huevon",
  "webon",
  "weon",
  "pendejo",
  "pendeja",
  "mierda",
  "carajo",
  "puta",
  "puto",
  "malparido",
  "malparida",
  "porqueria",
  "basura",
  "ratero",
  "rateros",
  "estafador",
  "estafadores",
];

const contienePalabrasProhibidas = (texto) => {
  const textoLimpio = texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  return PALABRAS_PROHIBIDAS.some((palabra) => {
    const regex = new RegExp(`\\b${palabra}\\b`, "i");
    return regex.test(textoLimpio);
  });
};

export default function ContactoPage() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [enviado, setEnviado] = useState(false);
  const [mensajeWhatsApp, setMensajeWhatsApp] = useState("");

  const api = helpHttp();
  const url = `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/citas/`;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const seleccionarMotivo = (motivo) => {
    setForm((prev) => ({
      ...prev,
      mensaje: prev.mensaje.trim()
        ? prev.mensaje
        : `Hola, necesito información sobre ${motivo.toLowerCase()} para mi vehículo: `,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(null);
    setEnviado(false);

    const nombre = form.nombre_cliente.trim();
    const telefono = form.telefono.trim();
    const mensaje = form.mensaje.trim();

    if (!nombre || !telefono || !mensaje) {
      setError("Por favor completa tu nombre, teléfono y descripción.");
      return;
    }

    if (
      contienePalabrasProhibidas(nombre) ||
      contienePalabrasProhibidas(mensaje)
    ) {
      setError(
        "No está permitido el uso de palabras ofensivas o groseras. Por favor corrige tu mensaje para continuar."
      );
      return;
    }

    setLoading(true);

    api
      .post(url, {
        body: {
          nombre_cliente: nombre,
          telefono: telefono,
          mensaje: mensaje,
        },
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      })
      .then((res) => {
        setLoading(false);
        if (!res.err) {
          const textoWa =
            `Hola Mecánica Cerna, acabo de enviar una consulta desde la web:\n\n` +
            `*Nombre:* ${nombre}\n` +
            `*Teléfono:* ${telefono}\n` +
            `*Descripción:* ${mensaje}`;

          setMensajeWhatsApp(textoWa);
          setEnviado(true);
          setForm(initialForm);

          abrirWhatsApp(textoWa);
        } else {
          setError(
            res.statusText ||
              "No se pudo enviar tu solicitud. Intenta nuevamente."
          );
        }
      });
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* CABECERA INDUSTRIAL COHERENTE CON EL INICIO */}
      <section
        className="relative bg-slate-950 bg-cover bg-center text-white py-14 md:py-16 px-6"
        style={{ backgroundImage: "url('/images/banner-taller.jpeg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/75" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <p className="text-blue-400 font-extrabold text-xs md:text-sm uppercase tracking-[0.22em] mb-2">
            MECÁNICA AUTOMOTRIZ EN GENERAL
          </p>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            CONTACTO Y COTIZACIONES
          </h1>
          <div className="w-20 h-1 bg-blue-700 mt-3 mb-4" />
          <p className="text-slate-300 text-sm md:text-base max-w-2xl leading-relaxed">
            Cuéntanos qué necesita tu vehículo o qué repuesto buscas. Tu
            solicitud llega directo a nuestro taller y podrás continuar la
            atención por WhatsApp al instante.
          </p>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <section className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* COLUMNA IZQUIERDA: INFORMACIÓN DEL TALLER */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 border-t-4 border-t-blue-900 shadow-xs p-6 sm:p-8 space-y-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-blue-900">
                TALLER MECÁNICO CERNA
              </span>
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mt-1">
                Atención Directa en Taller
              </h2>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Diagnóstico técnico claro, mantenimiento preventivo, mecánica
                general y venta de repuestos garantizados.
              </p>
            </div>

            <div className="space-y-4 border-t border-slate-100 pt-5">
              {/* Teléfono */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 text-blue-900 flex items-center justify-center shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Teléfono / WhatsApp
                  </p>
                  <p className="text-base font-black text-slate-900 mt-0.5">
                    +51 984 071 115
                  </p>
                </div>
              </div>

              {/* Horario */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 text-blue-900 flex items-center justify-center shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Horario de Atención
                  </p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5">
                    Lunes a Sábado: 8:00 a.m. – 6:00 p.m.
                  </p>
                </div>
              </div>

              {/* Ubicación */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-lg bg-blue-50 border border-blue-100 text-blue-900 flex items-center justify-center shrink-0">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Ubicación
                  </p>
                  <a
                    href="https://maps.app.goo.gl/e6Ckn8H3JgHE5XPQA"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-blue-900 hover:underline mt-0.5 inline-flex items-center gap-1"
                  >
                    Ancón, Lima – Ver en Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Marcas */}
            <div className="border-t border-slate-100 pt-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">
                Especialistas en
              </p>
              <div className="flex flex-wrap gap-1.5">
                {["TOYOTA", "NISSAN", "MITSUBISHI", "HYUNDAI", "MULTIMARCA"].map(
                  (marca) => (
                    <span
                      key={marca}
                      className="px-2.5 py-1 rounded bg-slate-100 border border-slate-200 text-slate-800 font-extrabold text-[11px] tracking-wide"
                    >
                      {marca}
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Nota de confianza */}
            
          </div>

          {/* COLUMNA DERECHA: FORMULARIO */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 shadow-xs p-6 sm:p-8">
            <div className="border-b border-slate-100 pb-5 mb-6">
              <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                Envíanos tu Consulta
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Completa tus datos y te responderemos a la brevedad.
              </p>

              {/* Botones rápidos de motivo */}
              <div className="mt-4">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
                  Selección rápida (opcional):
                </span>
                <div className="flex flex-wrap gap-2">
                  {MOTIVOS_RAPIDOS.map((motivo) => (
                    <button
                      key={motivo}
                      type="button"
                      onClick={() => seleccionarMotivo(motivo)}
                      className="text-xs font-semibold px-3 py-1.5 rounded-md border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-900 hover:bg-blue-50 hover:text-blue-900 transition-colors cursor-pointer"
                    >
                      + {motivo}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="nombre_cliente"
                    className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Nombre completo *
                  </label>
                  <input
                    id="nombre_cliente"
                    type="text"
                    name="nombre_cliente"
                    value={form.nombre_cliente}
                    onChange={handleChange}
                    placeholder="Ej. Carlos Mendoza"
                    required
                    className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/15 transition"
                  />
                </div>

                <div>
                  <label
                    htmlFor="telefono"
                    className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5"
                  >
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    id="telefono"
                    type="tel"
                    name="telefono"
                    value={form.telefono}
                    onChange={handleChange}
                    placeholder="Ej. 987 654 321"
                    required
                    className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/15 transition"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="mensaje"
                  className="block text-xs font-extrabold uppercase tracking-wider text-slate-700 mb-1.5"
                >
                  Descripción del servicio o repuesto *
                </label>
                <textarea
                  id="mensaje"
                  name="mensaje"
                  rows={4}
                  value={form.mensaje}
                  onChange={handleChange}
                  placeholder="Indica la marca, modelo y año de tu vehículo junto con lo que necesitas (ej. Cambio de pastillas de freno para Toyota Yaris 2018)"
                  required
                  className="w-full rounded-lg border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-900/15 transition resize-none"
                />
                <p className="mt-1.5 text-xs text-slate-400">
                  * Por favor mantén un lenguaje respetuoso. No se permiten
                  palabras ofensivas o groseras.
                </p>
              </div>

              {/* Feedback visual */}
              {loading && (
                <div className="flex justify-center py-2">
                  <Loader />
                </div>
              )}

              {error && <Message msg={error} bgColor="#dc2626" />}

              {enviado && (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 space-y-3">
                  <div className="flex items-center gap-2.5 text-emerald-900">
                    <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs font-bold shrink-0">
                      ✓
                    </span>
                    <p className="text-sm font-bold">
                      ¡Consulta registrada y enviada a nuestro correo!
                    </p>
                  </div>

                  <WhatsAppButton
                    estatico
                    mensaje={mensajeWhatsApp}
                    texto="Continuar conversación en WhatsApp"
                    classNamePersonalizada="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white hover:bg-emerald-700 transition-colors"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-lg bg-blue-900 px-6 py-3.5 text-sm font-extrabold uppercase tracking-wider text-white shadow-sm hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
              >
                {loading
                  ? "Enviando solicitud..."
                  : "Enviar consulta y abrir WhatsApp"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}