"use client";

import { useState } from "react";
import Link from "next/link";
import ServiciosDropdown from "./ServiciosDropdown";

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <nav className="bg-white text-slate-900 px-6 md:px-10 py-4 flex justify-between items-center relative z-50 border-b border-slate-200">
      {/* Marca / Logo en negro con detalle azul mínimo */}
      <Link href="/" onClick={cerrarMenu} className="flex items-center gap-2.5 group">
        <span className="w-1.5 h-7 bg-blue-900 rounded-xs transition" />
        <div className="leading-none">
          <span className="font-black text-lg sm:text-xl tracking-wider uppercase text-slate-900 block">
            MECÁNICA CERNA
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 block mt-0.5">
            Taller Automotriz
          </span>
        </div>
      </Link>

      {/* Enlaces en escritorio (ocultos en celular) */}
      <div className="hidden md:flex items-center space-x-6 lg:space-x-8 text-xs md:text-sm font-extrabold uppercase tracking-wider text-slate-800">
        <Link href="/" className="hover:text-blue-900 transition">
          Inicio
        </Link>

        <ServiciosDropdown />

        <Link href="/repuestos" className="hover:text-blue-900 transition">
          Repuestos
        </Link>

        <Link href="/galeria" className="hover:text-blue-900 transition">
          Galería
        </Link>

        <Link href="/testimonios" className="hover:text-blue-900 transition">
          Testimonios
        </Link>

        <Link href="/contacto" className="hover:text-blue-900 transition">
          Contáctanos
        </Link>
      </div>

      {/* Botón hamburguesa solo para celular */}
      <button
        type="button"
        onClick={() => setMenuAbierto(!menuAbierto)}
        aria-label="Abrir o cerrar menú"
        className="md:hidden p-2 rounded-md text-slate-800 hover:text-blue-900 hover:bg-slate-100 transition"
      >
        {menuAbierto ? (
          /* Ícono X (cerrar) */
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          /* Ícono ☰ (menú) */
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {/* Menú desplegable en celular  http://127.0.0.1:8000*/}
      {menuAbierto && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-lg px-6 py-5 flex flex-col space-y-4 text-sm font-extrabold uppercase tracking-wider text-slate-800">
          <Link href="/" onClick={cerrarMenu} className="hover:text-blue-900 transition">
            Inicio
          </Link>

          <ServiciosDropdown />

          <Link href="/repuestos" onClick={cerrarMenu} className="hover:text-blue-900 transition">
            Repuestos
          </Link>

          <Link href="/galeria" onClick={cerrarMenu} className="hover:text-blue-900 transition">
            Galería
          </Link>

          <Link href="/testimonios" onClick={cerrarMenu} className="hover:text-blue-900 transition">
            Testimonios
          </Link>

          <Link href="/contacto" onClick={cerrarMenu} className="hover:text-blue-900 transition">
            Contáctanos
          </Link>
        </div>
      )}
    </nav>
  );
}