"use client";
import { useState } from "react";

// Normaliza la carpeta para evitar errores si lleva o no barras "/"
function formatearCarpeta(carpetaBase = "/images_galeria") {
  const limpia = (carpetaBase || "images_galeria").replace(/^\/+|\/+$/g, "");
  return {
    rutaWeb: `/${limpia}`,           // Ej: "/images_galeria"
    rutaPublica: `public/${limpia}/`, // Ej: "public/images_galeria/"
  };
}

/**
 * Recuadro de respaldo cuando una imagen falla o aún no existe.
 */
export function FallbackImagen({
  etiqueta = "Imagen",
  carpetaBase = "/images_galeria",
  mensajeSecundario,
}) {
  const { rutaPublica } = formatearCarpeta(carpetaBase);

  return (
    <div className="w-full h-full bg-slate-800 flex flex-col items-center justify-center text-slate-400 p-4 text-center">
      <span className="text-xs font-bold uppercase tracking-wider">
        Sin foto ({etiqueta})
      </span>
      <span className="text-[11px] text-slate-500 mt-1">
        {mensajeSecundario || `Sube el archivo a ${rutaPublica}`}
      </span>
    </div>
  );
}

/**
 * Visor interactivo Antes / Después reutilizable.
 */
export default function ComparadorImagen({
  imagenAntes,
  imagenDespues,
  titulo = "Comparación de trabajo",
  altura = "h-72",
  carpetaBase = "/images_galeria",
  etiquetaAntes = "Antes",
  etiquetaDespues = "Después",
}) {
  const [posicion, setPosicion] = useState(50);
  const [errorAntes, setErrorAntes] = useState(false);
  const [errorDespues, setErrorDespues] = useState(false);

  const { rutaWeb } = formatearCarpeta(carpetaBase);

  const obtenerRuta = (url) => {
    if (!url) return null;
    if (url.startsWith("/") || url.startsWith("http")) return url;
    return `${rutaWeb}/${url}`;
  };

  const imgAntes = obtenerRuta(imagenAntes);
  const imgDespues = obtenerRuta(imagenDespues);
  const tieneComparacion = Boolean(imgAntes && imgDespues);

  return (
    <div className={`relative ${altura} w-full bg-slate-900 select-none overflow-hidden`}>
      {tieneComparacion ? (
        <>
          {/* Imagen DESPUÉS */}
          {!errorDespues ? (
            <img
              src={imgDespues}
              alt={`${etiquetaDespues} - ${titulo}`}
              onError={() => setErrorDespues(true)}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <FallbackImagen
              etiqueta={etiquetaDespues}
              carpetaBase={carpetaBase}
            />
          )}
          <span className="absolute top-3 right-3 z-10 bg-emerald-600/90 backdrop-blur-sm text-white text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded">
            {etiquetaDespues}
          </span>

          {/* Imagen ANTES */}
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: `inset(0 ${100 - posicion}% 0 0)` }}
          >
            {!errorAntes ? (
              <img
                src={imgAntes}
                alt={`${etiquetaAntes} - ${titulo}`}
                onError={() => setErrorAntes(true)}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <FallbackImagen
                etiqueta={etiquetaAntes}
                carpetaBase={carpetaBase}
              />
            )}
            <span className="absolute top-3 left-3 z-10 bg-amber-600/90 backdrop-blur-sm text-white text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded">
              {etiquetaAntes}
            </span>
          </div>

          {/* Línea divisoria y tirador */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white shadow-[0_0_8px_rgba(0,0,0,0.8)] z-10 pointer-events-none"
            style={{ left: `${posicion}%` }}
          >
            <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white text-slate-900 shadow-lg flex items-center justify-center font-black text-xs border-2 border-slate-900">
              ↔
            </div>
          </div>

          <input
            type="range"
            min="0"
            max="100"
            value={posicion}
            aria-label={`Comparar ${etiquetaAntes} y ${etiquetaDespues}`}
            onChange={(e) => setPosicion(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
          />
        </>
      ) : (
        <img
          src={imgDespues || imgAntes}
          alt={titulo}
          className="w-full h-full object-cover"
        />
      )}
    </div>
  );
}