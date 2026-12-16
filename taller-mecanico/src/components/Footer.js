import Link from "next/link";

export default function Footer() {
  const whatsappUrl =
    "https://wa.me/51984071115?text=Hola%20Mec%C3%A1nica%20Cerna,%20quisiera%20hacer%20una%20consulta%20sobre%20mi%20veh%C3%ADculo.";
  const googleMapsLink = "https://maps.app.goo.gl/GZqnEhb3fnwAyzfeA";

  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-9 grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Columna 1: Identidad y Marcas (5 columnas) */}
        <div className="md:col-span-5 space-y-3">
          <div className="border-l-4 border-blue-900 pl-3">
            <p className="font-black text-white text-base uppercase tracking-wider leading-tight">
              TALLER MECÁNICO CERNA
            </p>
            <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mt-0.5">
              Mecánica Automotriz en General
            </p>
          </div>

          <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
            Diagnóstico computarizado, mantenimiento preventivo y reparación
            integral con repuestos garantizados y presupuestos transparentes.
          </p>

          <div className="pt-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1.5">
              Especialistas en:
            </p>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-bold text-slate-200">
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                Toyota
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                Nissan
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                Mitsubishi
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                Hyundai
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800">
                Multimarca
              </span>
            </div>
          </div>
        </div>

        {/* Columna 2: Navegación Vertical (3 columnas) */}
        <div className="md:col-span-3">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-white pb-2 mb-3 border-b border-slate-800">
            Navegación
          </h3>
          <ul className="flex flex-col space-y-2 text-xs font-semibold text-slate-300">
            <li>
              <Link
                href="/"
                className="hover:text-white hover:translate-x-0.5 inline-flex items-center gap-1.5 transition"
              >
                <span className="text-slate-500">›</span> Inicio
              </Link>
            </li>
            <li>
              <Link
                href="/servicios"
                className="hover:text-white hover:translate-x-0.5 inline-flex items-center gap-1.5 transition"
              >
                <span className="text-slate-500">›</span> Servicios
              </Link>
            </li>
            <li>
              <Link
                href="/repuestos"
                className="hover:text-white hover:translate-x-0.5 inline-flex items-center gap-1.5 transition"
              >
                <span className="text-slate-500">›</span> Repuestos
              </Link>
            </li>
            <li>
              <Link
                href="/galeria"
                className="hover:text-white hover:translate-x-0.5 inline-flex items-center gap-1.5 transition"
              >
                <span className="text-slate-500">›</span> Galería
              </Link>
            </li>
            <li>
              <Link
                href="/testimonios"
                className="hover:text-white hover:translate-x-0.5 inline-flex items-center gap-1.5 transition"
              >
                <span className="text-slate-500">›</span> Testimonios
              </Link>
            </li>
            <li>
              <Link
                href="/contacto"
                className="hover:text-white hover:translate-x-0.5 inline-flex items-center gap-1.5 transition"
              >
                <span className="text-slate-500">›</span> Contacto
              </Link>
            </li>
          </ul>
        </div>

        {/* Columna 3: Contacto, Ubicación y Redes (4 columnas) */}
        <div className="md:col-span-4 space-y-3">
          <h3 className="text-xs font-extrabold uppercase tracking-widest text-white pb-2 mb-3 border-b border-slate-800">
            Contacto y Ubicación
          </h3>

          <ul className="space-y-2.5 text-xs text-slate-300">
            {/* Dirección */}
            <li className="flex items-start gap-2.5">
              <svg
                className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <div>
                <p className="text-slate-300">
                  Av. República de Panamá, Surquillo
                </p>
                <a
                  href={googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-slate-200 hover:text-white underline underline-offset-2"
                >
                  Abrir en Google Maps →
                </a>
              </div>
            </li>

            {/* Horario */}
            <li className="flex items-start gap-2.5">
              <svg
                className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Lun – Sáb: 8:00 a.m. a 6:00 p.m.</span>
            </li>

            {/* Teléfono / WhatsApp */}
            <li className="flex items-center gap-2.5">
              <svg
                className="w-4 h-4 text-slate-400 shrink-0"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                />
              </svg>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-white hover:text-slate-300 transition"
              >
                984 071 115 (WhatsApp)
              </a>
            </li>
          </ul>

          {/* Redes Sociales */}
          <div className="pt-1 flex items-center gap-2">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Mecánica Cerna"
              className="w-8 h-8 rounded-md bg-slate-900 border border-slate-800 hover:bg-blue-900 hover:border-blue-800 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Mecánica Cerna"
              className="w-8 h-8 rounded-md bg-slate-900 border border-slate-800 hover:bg-blue-900 hover:border-blue-800 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* TikTok */}
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok Mecánica Cerna"
              className="w-8 h-8 rounded-md bg-slate-900 border border-slate-800 hover:bg-blue-900 hover:border-blue-800 text-slate-200 hover:text-white flex items-center justify-center transition"
            >
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Barra inferior dividida */}
      <div className="bg-black/40 border-t border-slate-900 py-3 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 text-[11px] text-slate-400">
          <p>
            © {new Date().getFullYear()} Taller Mecánico Cerna. Todos los
            derechos reservados.
          </p>
          <p className="text-slate-500">
            Surquillo, Lima • Diagnóstico y Reparación Automotriz
          </p>
        </div>
      </div>
    </footer>
  );
}