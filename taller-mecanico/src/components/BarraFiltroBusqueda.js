"use client";

/**
 * Componente reutilizable de barra de búsqueda + selector de categorías.
 *
 * Props:
 * - busqueda: Texto actual escrito en el input.
 * - onBusquedaChange: Función que actualiza el estado del texto (ej. setBusqueda).
 * - categoria: Categoría seleccionada actualmente en el <select>.
 * - onCategoriaChange: Función que actualiza el estado de la categoría (ej. setCategoria).
 * - categorias: Arreglo de strings con las opciones del desplegable.
 * - onLimpiar: (Opcional) Función para reiniciar ambos filtros.
 * - placeholder: (Opcional) Texto guía dentro del input de búsqueda.
 * - textoTodas: (Opcional) Texto de la primera opción del <select>.
 */
export default function BarraFiltroBusqueda({
  busqueda,
  onBusquedaChange,
  categoria,
  onCategoriaChange,
  categorias = [],
  onLimpiar,
  placeholder = "Buscar por modelo de auto, falla o servicio...",
  textoTodas = "Todas las categorías",
}) {
  // Detecta si el usuario escribió algo o eligió una categoría distinta a "Todas"
  const hayFiltrosActivos = busqueda.trim() !== "" || categoria !== "Todas";

  // Reinicia búsqueda y categoría (usa onLimpiar si se envió, o limpia directo)
  const manejarLimpiar = () => {
    if (onLimpiar) {
      onLimpiar();
    } else {
      onBusquedaChange("");
      onCategoriaChange("Todas");
    }
  };

  return (
    <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-sm mb-8 flex flex-col md:flex-row gap-3 items-stretch md:items-center">
      {/* Caja de búsqueda por texto con ícono de lupa */}
      <div className="relative flex-1">
        <svg
          className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"
          />
        </svg>

        <input
          type="text"
          value={busqueda}
          onChange={(e) => onBusquedaChange(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-11 pr-9 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition"
        />

        {/* Botón X para borrar solo el texto escrito */}
        {busqueda && (
          <button
            type="button"
            onClick={() => onBusquedaChange("")}
            aria-label="Borrar búsqueda"
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 font-bold text-base cursor-pointer"
          >
            ×
          </button>
        )}
      </div>

      {/* Selector desplegable por categoría */}
      <div className="md:w-72">
        <select
          value={categoria}
          onChange={(e) => onCategoriaChange(e.target.value)}
          aria-label="Filtrar por categoría"
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 focus:bg-white text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition cursor-pointer"
        >
          <option value="Todas">{textoTodas}</option>
          {categorias.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      {/* Botón oscuro para limpiar ambos filtros cuando alguno está activo */}
      {hayFiltrosActivos && (
        <button
          type="button"
          onClick={manejarLimpiar}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer whitespace-nowrap"
        >
          Limpiar
        </button>
      )}
    </div>
  );
}