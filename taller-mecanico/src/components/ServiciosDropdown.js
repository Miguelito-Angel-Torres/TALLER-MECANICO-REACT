"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { helpHttp } from "@/helpers/helpHttp";
import { crearSlug } from "@/helpers/crearSlug";

export default function ServiciosDropdown() {
  const [categorias, setCategorias] = useState([]);
  const [menuAbierto, setMenuAbierto] = useState(false);
  const api = helpHttp();

  useEffect(() => {
    api.get("http://127.0.0.1:8000/api/servicios/").then((res) => {
      if (!res.err) {
        const nombresUnicos = [
          ...new Set(
            res
              .map((servicio) => servicio.categoria_nombre)
              .filter(Boolean)
          ),
        ];

        setCategorias(nombresUnicos);
      }
    });
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={() => setMenuAbierto(true)}
      onMouseLeave={() => setMenuAbierto(false)}
    >
      <button
        type="button"
        onClick={() => setMenuAbierto((prev) => !prev)}
        className="flex items-center gap-1 cursor-pointer uppercase tracking-wider text-slate-800 hover:text-black transition py-1"
      >
        <span>Servicios</span>
        <span className="text-xs">⌄</span>
      </button>

      {menuAbierto && categorias.length > 0 && (
        <div className="absolute left-0 top-full pt-1 w-80 z-50">
          <ul className="bg-white text-slate-800 font-extrabold text-sm uppercase tracking-wider shadow-xl border border-slate-200 divide-y divide-slate-100">
            {categorias.map((nombreCategoria) => (
              <li key={nombreCategoria}>
                <Link
                  href={`/servicios/${crearSlug(nombreCategoria)}`}
                  onClick={() => setMenuAbierto(false)}
                  className="block px-5 py-4 hover:bg-slate-100 hover:text-black transition"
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