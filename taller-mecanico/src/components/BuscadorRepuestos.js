/* ============================================================================
   COMPONENTE: BuscadorRepuestos
   Panel de filtrado combinado (Marca + Categoría + Texto), con contador
   de resultados y etiquetas removibles para los filtros activos.
   ============================================================================ */
"use client";

import React, { useMemo } from "react";

export default function BuscadorRepuestos({
  marcaActiva,
  setMarcaActiva,
  marcasDisponibles,
  categoriaActiva,
  setCategoriaActiva,
  categoriasDisponibles,
  busqueda,
  setBusqueda,
  totalRepuestos,
  totalFiltrados,
  onLimpiarFiltros,
}) {
  /* Verifica si existe al menos un filtro aplicado */
  const hayFiltrosActivos =
    marcaActiva !== "TODAS" ||
    categoriaActiva !== "TODAS" ||
    busqueda.trim() !== "";

  /* Obtiene el nombre legible de la categoría seleccionada */
  const nombreCategoriaActiva = useMemo(() => {
    if (categoriaActiva === "TODAS") return null;
    return (
      categoriasDisponibles.find((c) => String(c.id) === String(categoriaActiva))
        ?.nombre || null
    );
  }, [categoriaActiva, categoriasDisponibles]);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-xs p-5 sm:p-6 space-y-4">
      {/* Fila 1: 3 controles principales (Marca, Categoría y Buscador) */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Select Marca con icono de etiqueta y borde activo */}
        <div className="md:col-span-4">
          <label
            htmlFor="filtro-marca"
            className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5"
          >
            Marca de vehículo
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-blue-900">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
            </span>

            <select
              id="filtro-marca"
              value={marcaActiva}
              onChange={(e) => setMarcaActiva(e.target.value)}
              className={`w-full appearance-none rounded-lg border pl-10 pr-10 py-2.5 text-sm font-bold transition focus:outline-none cursor-pointer ${
                marcaActiva !== "TODAS"
                  ? "border-blue-900 bg-blue-50/70 text-blue-950"
                  : "border-slate-300 bg-slate-50/60 text-slate-900 focus:bg-white focus:border-blue-900"
              }`}
            >
              <option value="TODAS">Todas las marcas</option>
              {marcasDisponibles.map((marca) => (
                <option key={marca} value={marca}>
                  {marca}
                </option>
              ))}
            </select>

            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>
          </div>
        </div>

        {/* Select Categoría con icono de cuadrícula y borde activo */}
        <div className="md:col-span-4">
          <label
            htmlFor="filtro-categoria"
            className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5"
          >
            Categoría
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-blue-900">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                />
              </svg>
            </span>

            <select
              id="filtro-categoria"
              value={categoriaActiva}
              onChange={(e) => setCategoriaActiva(e.target.value)}
              className={`w-full appearance-none rounded-lg border pl-10 pr-10 py-2.5 text-sm font-bold transition focus:outline-none cursor-pointer ${
                categoriaActiva !== "TODAS"
                  ? "border-blue-900 bg-blue-50/70 text-blue-950"
                  : "border-slate-300 bg-slate-50/60 text-slate-900 focus:bg-white focus:border-blue-900"
              }`}
            >
              <option value="TODAS">Todas las categorías</option>
              {categoriasDisponibles.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.nombre}
                </option>
              ))}
            </select>

            <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-slate-500">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>
          </div>
        </div>

        {/* Buscador Pieza o Modelo de Auto con icono de lupa y botón X */}
        <div className="md:col-span-4">
          <label
            htmlFor="filtro-texto"
            className="block text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mb-1.5"
          >
            Pieza, auto o código
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-blue-900">
              <svg
                className="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
                />
              </svg>
            </span>

            <input
              id="filtro-texto"
              type="text"
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              placeholder="Ej. Pastillas, Yaris, Hilux..."
              className={`w-full rounded-lg border pl-10 pr-9 py-2.5 text-sm transition focus:outline-none ${
                busqueda.trim() !== ""
                  ? "border-blue-900 bg-blue-50/70 font-semibold text-blue-950"
                  : "border-slate-300 bg-slate-50/60 text-slate-900 placeholder-slate-400 focus:bg-white focus:border-blue-900"
              }`}
            />

            {busqueda && (
              <button
                type="button"
                onClick={() => setBusqueda("")}
                aria-label="Borrar búsqueda"
                className="absolute inset-y-0 right-2.5 flex items-center text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.4}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Fila inferior: Etiquetas de filtros activos y contador de resultados */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
        <div className="flex flex-wrap items-center gap-2">
          {hayFiltrosActivos && (
            <>
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 mr-1">
                Seleccionados:
              </span>

              {marcaActiva !== "TODAS" && (
                <button
                  type="button"
                  onClick={() => setMarcaActiva("TODAS")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-blue-900/10 border border-blue-900/20 px-3 py-1 text-xs font-bold text-blue-950 hover:bg-blue-900/20 transition cursor-pointer"
                >
                  <span>Marca: {marcaActiva}</span>
                  <span className="font-black">×</span>
                </button>
              )}

              {nombreCategoriaActiva && (
                <button
                  type="button"
                  onClick={() => setCategoriaActiva("TODAS")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-blue-900/10 border border-blue-900/20 px-3 py-1 text-xs font-bold text-blue-950 hover:bg-blue-900/20 transition cursor-pointer"
                >
                  <span>Categoría: {nombreCategoriaActiva}</span>
                  <span className="font-black">×</span>
                </button>
              )}

              {busqueda.trim() !== "" && (
                <button
                  type="button"
                  onClick={() => setBusqueda("")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-blue-900/10 border border-blue-900/20 px-3 py-1 text-xs font-bold text-blue-950 hover:bg-blue-900/20 transition cursor-pointer"
                >
                  <span>Búsqueda: &ldquo;{busqueda.trim()}&rdquo;</span>
                  <span className="font-black">×</span>
                </button>
              )}

              <button
                type="button"
                onClick={onLimpiarFiltros}
                className="text-xs font-extrabold text-red-600 hover:underline cursor-pointer ml-1"
              >
                Limpiar todo
              </button>
            </>
          )}
        </div>

        <span className="text-xs font-bold text-slate-500 ml-auto">
          Mostrando {totalFiltrados} de {totalRepuestos} repuestos
        </span>
      </div>
    </div>
  );
}