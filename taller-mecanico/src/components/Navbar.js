import Link from "next/link";
import ServiciosDropdown from "./ServiciosDropdown";

export default function Navbar() {
  return (
    <nav className="bg-white text-slate-900 px-6 md:px-10 py-4 flex justify-between items-center relative z-50 border-b border-slate-200">
      {/* Marca / Logo en negro con detalle azul mínimo */}
      <Link href="/" className="flex items-center gap-2.5 group">
        <span className="w-1.5 h-7 bg-blue-900 rounded-xs transition" />
        <div className="leading-none">
          <span className="font-black text-xl tracking-wider uppercase text-slate-900 block">
            MECÁNICA CERNA
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-500 block mt-0.5">
            Taller Automotriz
          </span>
        </div>
      </Link>

      {/* Enlaces uniformes en negro/gris oscuro */}
      <div className="flex items-center space-x-6 lg:space-x-8 text-xs md:text-sm font-extrabold uppercase tracking-wider text-slate-800">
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
    </nav>
  );
}