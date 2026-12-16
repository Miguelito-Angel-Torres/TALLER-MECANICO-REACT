"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { helpHttp } from "@/helpers/helpHttp";
import { crearSlug } from "@/helpers/crearSlug";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function ServiciosDropdown({ onSeleccionar }) {
  const [categorias, setCategorias] = useState([]);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const api = helpHttp();

  useEffect(() => {
    api.get(`${API_URL}/api/servicios/`).then((res) => {
      if (!res?.err && Array.isArray(res)) {
        const nombresUnicos = [
          ...new Set(
            res
              .map((servicio) => servicio.categoria_nombre)
              .filter(Boolean)
          ),
        ];

        setCategorias(nombresUnicos);
      } else {
        setCategorias([]);
      }
    });
  }, []);

  const manejarMouseEnter = () => {
    if (window.innerWidth >= 768) {
      setMenuAbierto(true);
    }
  };

  const manejarMouseLeave = () => {
    if (window.innerWidth >= 768) {
      setMenuAbierto(false);
    }
  };

  const manejarClicOpcion = () => {
    setMenuAbierto(false);
    if (onSeleccionar) onSeleccionar();
  };

  return (
    <div
      className="relative"
      onMouseEnter={manejarMouseEnter}
      onMouseLeave={manejarMouseLeave}
    >
      <button
        type="button"
        onClick={() => setMenuAbierto((prev) => !prev)}
        className="flex items-center justify-between w-full md:w-auto gap-1.5 cursor-pointer uppercase tracking-wider text-slate-800 hover:text-blue-900 transition"
      >
        <span>Servicios</span>
        <span
          className={`text-xs transition-transform duration-200 ${
            menuAbierto ? "rotate-180" : ""
          }`}
        >
          ⌄
        </span>
      </button>

      {menuAbierto && categorias.length > 0 && (
        <div className="mt-2.5 md:mt-0 md:absolute md:left-0 md:top-full md:pt-2 w-full md:w-80 z-50">
          <ul className="bg-slate-50 md:bg-white text-slate-700 md:text-slate-800 font-bold md:font-extrabold text-xs md:text-sm uppercase tracking-wider border-l-2 border-blue-900 md:border md:border-slate-200 md:shadow-xl divide-y divide-slate-200/70 md:divide-slate-100">
            {categorias.map((nombreCategoria) => (
              <li key={nombreCategoria}>
                <Link
                  href={`/servicios/${crearSlug(nombreCategoria)}`}
                  onClick={manejarClicOpcion}
                  className="block px-4 md:px-5 py-3 md:py-4 hover:bg-slate-100 hover:text-blue-900 transition"
                >
                  {nombreCategoria}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}