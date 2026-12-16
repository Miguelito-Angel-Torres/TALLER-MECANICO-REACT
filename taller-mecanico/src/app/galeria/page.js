"use client";
import { useEffect, useState } from "react";
import { helpHttp } from "@/helpers/helpHttp";
import Loader from "@/Loader/Loader";
import WhatsAppButton from "@/components/WhatsAppButton";
import BarraFiltroBusqueda from "@/components/BarraFiltroBusqueda";
import ComparadorImagen from "@/components/ComparadorImagen";

// Carpeta dentro de /public donde se guardan las fotos de esta sección
const CARPETA_GALERIA = "/images_galeria";

// Tarjeta individual de cada trabajo en Galería
function TarjetaGaleria({ trabajo, onVerDetalle }) {
  return (
    <article className="bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
      <ComparadorImagen
        imagenAntes={trabajo.imagen_antes_url}
        imagenDespues={trabajo.imagen_despues_url}
        titulo={trabajo.titulo}
        carpetaBase={CARPETA_GALERIA}
        altura="h-72"
      />

      <div className="p-4 flex flex-col flex-grow">
        <span className="self-start text-[10px] font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2 py-0.5 rounded mb-1.5">
          {trabajo.servicio_nombre || trabajo.categoria_nombre || "Taller"}
        </span>

        <h3 className="text-base font-extrabold text-slate-900 leading-snug line-clamp-2 mb-4">
          {trabajo.titulo}
        </h3>

        <div className="mt-auto pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          {trabajo.descripcion ? (
            <button
              type="button"
              onClick={() => onVerDetalle(trabajo)}
              className="group inline-flex items-center gap-1.5 text-sm md:text-base font-extrabold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer"
            >
              <span>Ver detalles</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </button>
          ) : (
            <span />
          )}
          <WhatsAppButton
            estatico={true}
            mensaje={`Hola Mecánica Cerna, vi en su galería el trabajo "${trabajo.titulo}" y quisiera cotizar algo similar para mi vehículo.`}
          />
        </div>
      </div>
    </article>
  );
}

// Página principal de Galería
export default function GaleriaPage() {
  const [trabajos, setTrabajos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [categoria, setCategoria] = useState("Todas");
  const [trabajoActivo, setTrabajoActivo] = useState(null);
  const [loading, setLoading] = useState(true);
  const api = helpHttp();

  useEffect(() => {
    api.get("/api/galeria/").then((res) => {
      if (Array.isArray(res)) {
        setTrabajos(res);
      }
      setLoading(false);
    });
  }, []);

  const categorias = [
    ...new Set(trabajos.map((t) => t.categoria_nombre).filter(Boolean)),
  ];

  const normalizar = (texto) =>
    (texto || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const trabajosFiltrados = trabajos.filter((t) => {
    const coincideCategoria =
      categoria === "Todas" || t.categoria_nombre === categoria;

    const termino = normalizar(busqueda.trim());
    const coincideTexto =
      !termino ||
      normalizar(t.titulo).includes(termino) ||
      normalizar(t.descripcion).includes(termino) ||
      normalizar(t.servicio_nombre).includes(termino) ||
      normalizar(t.categoria_nombre).includes(termino);

    return coincideCategoria && coincideTexto;
  });

  const limpiarFiltros = () => {
    setBusqueda("");
    setCategoria("Todas");
  };

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <Loader />
      </div>
    );
  }

  return (
    <main className="max-w-6xl mx-auto py-12 px-5">
      {/* Cabecera */}
      <div className="mb-6 border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            Resultados Reales en Taller
          </span>
          <h1 className="text-3xl md:text-4xl font-black text-slate-950 uppercase tracking-tight mt-1">
            Galería: Antes y Después
          </h1>
        </div>

        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {trabajosFiltrados.length} de {trabajos.length} trabajos
        </span>
      </div>

      {/* Buscador y filtro reutilizable */}
      <BarraFiltroBusqueda
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
        categoria={categoria}
        onCategoriaChange={setCategoria}
        categorias={categorias}
        onLimpiar={limpiarFiltros}
      />

      {/* Cuadrícula de trabajos */}
      {trabajosFiltrados.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trabajosFiltrados.map((trabajo) => (
            <TarjetaGaleria
              key={trabajo.id}
              trabajo={trabajo}
              onVerDetalle={setTrabajoActivo}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 px-5 bg-slate-50 rounded-2xl border border-slate-200">
          <p className="text-slate-700 font-bold text-base mb-1">
            No encontramos trabajos con esa búsqueda
          </p>
          <p className="text-slate-500 text-sm mb-5">
            Prueba con otro vehículo o cambia la categoría.
          </p>
          <button
            type="button"
            onClick={limpiarFiltros}
            className="px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold uppercase tracking-wider transition cursor-pointer"
          >
            Ver todos
          </button>
        </div>
      )}

      {/* Modal de detalle */}
      {trabajoActivo && (
        <div
          onClick={() => setTrabajoActivo(null)}
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl"
          >
            <ComparadorImagen
              imagenAntes={trabajoActivo.imagen_antes_url}
              imagenDespues={trabajoActivo.imagen_despues_url}
              titulo={trabajoActivo.titulo}
              carpetaBase={CARPETA_GALERIA}
              altura="h-80 sm:h-96"
            />
            <div className="p-6">
              <div className="flex items-center justify-between gap-4 mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded">
                  {trabajoActivo.categoria_nombre}
                </span>
                <button
                  type="button"
                  onClick={() => setTrabajoActivo(null)}
                  className="text-slate-400 hover:text-slate-800 text-xl font-bold leading-none cursor-pointer"
                >
                  ×
                </button>
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                {trabajoActivo.titulo}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed mb-5">
                {trabajoActivo.descripcion}
              </p>
              <div className="flex justify-end">
                <WhatsAppButton
                  estatico={true}
                  mensaje={`Hola Mecánica Cerna, vi en su galería el trabajo "${trabajoActivo.titulo}" y quisiera cotizar algo similar para mi vehículo.`}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}