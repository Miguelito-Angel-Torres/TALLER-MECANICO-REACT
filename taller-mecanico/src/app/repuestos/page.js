/* ============================================================================
   1. DIRECTIVA E IMPORTACIONES
   Conecta la consulta HTTP (helpHttp), estados visuales (Loader / Message),
   el componente separado BuscadorRepuestos y el botón de WhatsApp.
   ============================================================================ */
"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { helpHttp } from "@/helpers/helpHttp";
import Loader from "@/Loader/Loader";
import Message from "@/Loader/Message";
import WhatsAppButton from "@/components/WhatsAppButton";
import BuscadorRepuestos from "@/components/BuscadorRepuestos";

export default function RepuestosPage() {
  /* ==========================================================================
     2. ESTADOS Y URL BASE
     ========================================================================== */
  const [repuestos, setRepuestos] = useState([]);
  const [categoriaActiva, setCategoriaActiva] = useState("TODAS");
  const [marcaActiva, setMarcaActiva] = useState("TODAS");
  const [busqueda, setBusqueda] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const baseUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

  /* ==========================================================================
     3. CONSULTA AL BACKEND (GET)
     ========================================================================== */
  useEffect(() => {
    const api = helpHttp();
    setLoading(true);
    setError(null);

    api.get(`${baseUrl}/api/repuestos/`).then((res) => {
      setLoading(false);
      if (!res.err) {
        setRepuestos(Array.isArray(res) ? res : []);
      } else {
        setError(
          res.statusText || "No se pudo cargar el catálogo de repuestos."
        );
      }
    });
  }, [baseUrl]);

  /* ==========================================================================
     4. FUNCIONES AUXILIARES Y LISTAS FILTRADAS (useMemo)
     ========================================================================== */
  const obtenerRutaImagen = (nombreArchivo) => {
    if (!nombreArchivo) return "/images/servicio-repuestos.jpeg";
    if (nombreArchivo.startsWith("/") || nombreArchivo.startsWith("http")) {
      return nombreArchivo;
    }
    return `/images_repuesto/${nombreArchivo.trim()}`;
  };

  const marcasDisponibles = useMemo(() => {
    const unicas = new Set(
      repuestos.map((item) => item.marca_repuesto?.trim()).filter(Boolean)
    );
    return Array.from(unicas).sort((a, b) => a.localeCompare(b));
  }, [repuestos]);

  const categoriasDisponibles = useMemo(() => {
    const mapa = new Map();
    repuestos.forEach((item) => {
      if (item.id_categoria && item.categoria_nombre) {
        mapa.set(String(item.id_categoria), item.categoria_nombre);
      }
    });
    return Array.from(mapa.entries()).map(([id, nombre]) => ({ id, nombre }));
  }, [repuestos]);

  const repuestosFiltrados = useMemo(() => {
    const texto = busqueda.toLowerCase().trim();

    return repuestos.filter((item) => {
      const coincideMarca =
        marcaActiva === "TODAS" ||
        item.marca_repuesto?.trim().toLowerCase() === marcaActiva.toLowerCase();

      const coincideCategoria =
        categoriaActiva === "TODAS" ||
        String(item.id_categoria) === String(categoriaActiva);

      const coincideTexto =
        !texto ||
        item.nombre?.toLowerCase().includes(texto) ||
        item.compatibilidad?.toLowerCase().includes(texto) ||
        item.codigo_referencia?.toLowerCase().includes(texto);

      return coincideMarca && coincideCategoria && coincideTexto;
    });
  }, [repuestos, marcaActiva, categoriaActiva, busqueda]);

  const limpiarFiltros = () => {
    setMarcaActiva("TODAS");
    setCategoriaActiva("TODAS");
    setBusqueda("");
  };

  const armarMensajeWhatsApp = (item) => {
    return (
      `Hola Mecánica Cerna, quisiera cotizar el siguiente repuesto:\n\n` +
      `*Repuesto:* ${item.nombre}\n` +
      (item.marca_repuesto ? `*Marca:* ${item.marca_repuesto}\n` : "") +
      (item.compatibilidad ? `*Vehículo:* ${item.compatibilidad}\n` : "") +
      (item.codigo_referencia ? `*Código:* ${item.codigo_referencia}\n` : "") +
      `\n¿Me confirman disponibilidad y precio, por favor?`
    );
  };

  /* ==========================================================================
     5. INTERFAZ VISUAL (JSX)
     ========================================================================== */
  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* CABECERA */}
      <section
        className="relative bg-slate-950 bg-cover bg-center text-white py-14 md:py-16 px-6"
        style={{ backgroundImage: "url('/images/servicio-repuestos.jpeg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-900/85 to-slate-900/70" />

        <div className="relative z-10 max-w-6xl mx-auto">
          <p className="text-blue-400 font-extrabold text-xs md:text-sm uppercase tracking-[0.22em] mb-2">
            CATÁLOGO INFORMATIVO
          </p>
          <h1 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
            VENTA DE REPUESTOS
          </h1>
          <div className="w-20 h-1 bg-blue-700 mt-3 mb-4" />
          <p className="text-slate-300 text-sm md:text-base max-w-2xl leading-relaxed">
            Combina marca de repuesto, categoría o modelo de vehículo en una
            sola pantalla y cotiza al instante por WhatsApp.
          </p>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <section className="py-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-8">
          {/* LLAMADA AL COMPONENTE DE BÚSQUEDA Y FILTROS */}
          <BuscadorRepuestos
            marcaActiva={marcaActiva}
            setMarcaActiva={setMarcaActiva}
            marcasDisponibles={marcasDisponibles}
            categoriaActiva={categoriaActiva}
            setCategoriaActiva={setCategoriaActiva}
            categoriasDisponibles={categoriasDisponibles}
            busqueda={busqueda}
            setBusqueda={setBusqueda}
            totalRepuestos={repuestos.length}
            totalFiltrados={repuestosFiltrados.length}
            onLimpiarFiltros={limpiarFiltros}
          />

          {/* LOADER Y MESSAGE */}
          {loading && (
            <div className="flex justify-center py-12">
              <Loader />
            </div>
          )}

          {error && <Message msg={error} bgColor="#dc2626" />}

          {/* GRILLA DE TARJETAS */}
          {!loading && !error && (
            <>
              {repuestosFiltrados.length === 0 ? (
                <div className="bg-white rounded-xl border border-slate-200 p-10 text-center space-y-4">
                  <p className="text-lg font-black text-slate-900 uppercase">
                    No hay repuestos con esa combinación de filtros
                  </p>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Prueba quitando alguno de los filtros seleccionados o
                    consúltanos directo por WhatsApp.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={limpiarFiltros}
                      className="rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 font-bold text-sm px-5 py-3 transition cursor-pointer"
                    >
                      Ver todos
                    </button>
                    <WhatsAppButton
                      estatico
                      mensaje="Hola Mecánica Cerna, busco un repuesto que no vi en la web. ¿Me pueden ayudar a cotizarlo?"
                      texto="Consultar por WhatsApp"
                      classNamePersonalizada="inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3 rounded-lg transition"
                    />
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {repuestosFiltrados.map((item) => (
                    <article
                      key={item.id_repuesto}
                      className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-blue-900 transition-all flex flex-col justify-between"
                    >
                      <div>
                        <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
                          <img
                            src={obtenerRutaImagen(item.imagen_url)}
                            alt={item.nombre}
                            className="w-full h-full object-cover"
                          />

                          <span className="absolute top-3 left-3 bg-slate-900/90 text-white text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded">
                            {item.categoria_nombre}
                          </span>

                          <span
                            className={`absolute top-3 right-3 text-[11px] font-extrabold uppercase px-2.5 py-1 rounded ${
                              item.en_stock
                                ? "bg-emerald-600 text-white"
                                : "bg-amber-500 text-slate-950"
                            }`}
                          >
                            {item.en_stock ? "En stock" : "A pedido"}
                          </span>
                        </div>

                        <div className="p-5 space-y-3">
                          <div>
                            {item.marca_repuesto && (
                              <p className="text-xs font-extrabold uppercase tracking-wider text-blue-900">
                                {item.marca_repuesto}
                              </p>
                            )}
                            <h2 className="text-lg font-black text-slate-900 leading-snug mt-0.5">
                              {item.nombre}
                            </h2>
                          </div>

                          {item.compatibilidad && (
                            <div className="rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs">
                              <span className="font-bold text-slate-700">
                                Compatibilidad:{" "}
                              </span>
                              <span className="text-slate-600">
                                {item.compatibilidad}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="px-5 pb-5 pt-3 border-t border-slate-100">
                        <WhatsAppButton
                          estatico
                          mensaje={armarMensajeWhatsApp(item)}
                          texto="Cotizar por WhatsApp"
                          classNamePersonalizada="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs uppercase tracking-wider px-4 py-3 transition-colors"
                        />
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}

          {/* BANNER INFERIOR */}
          <div className="rounded-xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-blue-400">
                ¿NO ENCUENTRAS LO QUE BUSCAS?
              </p>
              <h3 className="text-xl font-black uppercase tracking-tight mt-1">
                Conseguimos repuestos bajo pedido para tu vehículo
              </h3>
              <p className="text-sm text-slate-300 mt-1">
                Envíanos la marca, modelo, año o número de chasis (VIN) y te
                cotizamos sin compromiso.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <WhatsAppButton
                estatico
                mensaje="Hola Mecánica Cerna, necesito cotizar un repuesto. Les envío los datos de mi vehículo:"
                texto="Cotizar por WhatsApp"
                classNamePersonalizada="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-6 py-3.5 transition"
              />
              <Link
                href="/contacto"
                className="inline-flex items-center justify-center rounded-lg bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-sm px-5 py-3.5 transition"
              >
                Formulario Web
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}