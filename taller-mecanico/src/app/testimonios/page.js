"use client";

import { useState, useEffect, useCallback } from "react";
import { helpHttp } from "@/helpers/helpHttp";
import Loader from "@/Loader/Loader";
import Message from "@/Loader/Message";
import FormularioTestimonio from "@/components/FormularioTestimonio";
import ListaTrabajadores from "@/components/ListaTrabajadores";

const TESTIMONIOS_POR_PAGINA = 4;

function Estrellas({ cantidad = 5 }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${cantidad} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((num) => (
        <span
          key={num}
          className={`text-2xl leading-none ${
            num <= cantidad ? "text-amber-400" : "text-slate-300"
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function TestimoniosPage() {
  const [testimonios, setTestimonios] = useState([]);
  const [paginaActual, setPaginaActual] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const cargarTestimonios = useCallback(() => {
    const api = helpHttp();
    setLoading(true);

    api.get("/api/testimonios/").then((res) => {
      if (Array.isArray(res)) {
        const publicados = res.filter((item) => Boolean(item.esta_publicado));
        setTestimonios(publicados);
        setError(null);
      } else {
        setTestimonios([]);
        setError({
          status: res?.status || "500",
          statusText: res?.statusText || "No se pudieron cargar los testimonios",
        });
      }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    cargarTestimonios();
  }, [cargarTestimonios]);

  const manejarNuevoPublicado = () => {
    setPaginaActual(1);
    cargarTestimonios();
  };

  const totalPaginas = Math.max(1, Math.ceil(testimonios.length / TESTIMONIOS_POR_PAGINA));
  const indiceInicio = (paginaActual - 1) * TESTIMONIOS_POR_PAGINA;
  const testimoniosVisibles = testimonios.slice(
    indiceInicio,
    indiceInicio + TESTIMONIOS_POR_PAGINA
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* COLUMNA IZQUIERDA: TESTIMONIOS + PAGINACIÓN + FORMULARIO */}
          <div className="lg:col-span-8 space-y-8">
            <section>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 border-l-4 border-slate-800 pl-3">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-wide text-slate-900">
                    Testimonios
                  </h1>
                  <p className="text-sm sm:text-base font-medium text-slate-600 mt-0.5">
                    Experiencias reales de nuestros clientes en el taller
                  </p>
                </div>
                <span className="text-xs font-bold bg-white border border-slate-300 text-slate-800 px-3.5 py-1.5 rounded-full shadow-xs">
                  {testimonios.length} reseña{testimonios.length === 1 ? "" : "s"}
                </span>
              </div>
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm min-h-[280px]">
                {loading ? (
                  <div className="flex justify-center items-center py-16">
                    <Loader />
                  </div>
                ) : error ? (
                  <Message
                    msg={`Error ${error.status}: ${error.statusText}`}
                    bgColor="#dc3545"
                  />
                ) : testimoniosVisibles.length === 0 ? (
                  <div className="h-56 flex items-center justify-center text-center text-slate-500 text-sm">
                    Aún no hay testimonios publicados. ¡Sé el primero en dejar el tuyo abajo!
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {testimoniosVisibles.map((item) => {
                      const nombre = item.nombre_cliente || "Cliente Anónimo";
                      return (
                        <article
                          key={item.id}
                          className="border border-slate-200 rounded-xl p-5 bg-slate-50/70 flex flex-col justify-between"
                        >
                          <div>
                            <div className="flex items-center justify-between mb-3">
                              <Estrellas cantidad={item.calificacion || 5} />
                              <span className="text-2xl text-slate-300 font-serif leading-none">
                                ”
                              </span>
                            </div>
                            <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                              “{item.comentario}”
                            </p>
                          </div>

                          <div className="flex items-center gap-3 mt-4 pt-3 border-t border-slate-200">
                            <div className="w-9 h-9 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center shrink-0">
                              {nombre.charAt(0).toUpperCase()}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-bold text-slate-900 leading-tight truncate">
                                {nombre}
                              </p>
                              {item.vehiculo && (
                                <span className="inline-flex items-center gap-1.5 mt-1 text-xs font-medium text-slate-700 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-md max-w-full truncate">
                                  <svg
                                    className="w-3.5 h-3.5 shrink-0 text-slate-500"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    viewBox="0 0 24 24"
                                    aria-hidden="true"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      d="M5 13l1.5-4.5A2 2 0 018.4 7h7.2a2 2 0 011.9 1.5L19 13m-14 0h14m-14 0v4a1 1 0 001 1h1a1 1 0 001-1v-1h8v1a1 1 0 001 1h1a1 1 0 001-1v-4M7.5 13h.01M16.5 13h.01"
                                    />
                                  </svg>
                                  <span className="truncate">{item.vehiculo}</span>
                                </span>
                              )}
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* PAGINACIÓN (1 2 3 ->) */}
              {totalPaginas > 1 && (
                <div className="flex items-center justify-center gap-2 mt-4">
                  {Array.from({ length: totalPaginas }, (_, idx) => idx + 1).map(
                    (num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setPaginaActual(num)}
                        className={`w-9 h-9 rounded-lg text-sm font-semibold transition-colors cursor-pointer ${
                          paginaActual === num
                            ? "bg-slate-900 text-amber-400"
                            : "bg-white border border-slate-200 text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        {num}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    disabled={paginaActual >= totalPaginas}
                    onClick={() =>
                      setPaginaActual((prev) => Math.min(totalPaginas, prev + 1))
                    }
                    className="px-3 h-9 rounded-lg bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 disabled:opacity-40 text-sm font-semibold cursor-pointer"
                    title="Siguiente página"
                  >
                    →
                  </button>
                </div>
              )}
            </section>

            {/* FORMULARIO SEPARADO */}
            <FormularioTestimonio onTestimonioPublicado={manejarNuevoPublicado} />
          </div>

          {/* COLUMNA DERECHA: TRABAJADORES SEPARADO */}
          <aside className="lg:col-span-4 lg:border-l lg:border-slate-300 lg:pl-8 lg:sticky lg:top-24">
            <ListaTrabajadores />
          </aside>
        </div>
      </div>
    </main>
  );
}