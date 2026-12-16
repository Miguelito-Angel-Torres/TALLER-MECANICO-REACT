import Link from "next/link";
import WhatsAppButton from "@/components/WhatsAppButton";
import MarcasConfianza from "@/components/MarcasConfianza";

const SERVICIOS_TALLER = [
  {
    numero: "01",
    titulo: "Mantenimiento Preventivo",
    detalle:
      "Cambio de aceite sintético, filtros, fluidos de motor, bujías y afinamiento integral.",
    imagen: "/images/servicio-mantenimiento.jpeg",
    enlace: "/servicios/mantenimiento-preventivo",
  },
  {
    numero: "02",
    titulo: "Frenos, Dirección y Suspensión",
    detalle:
      "Pastillas de freno, rectificación de discos, amortiguadores, terminales y alineamiento.",
    imagen: "/images/servicio-frenos.jpeg",
    enlace: "/servicios/frenos-direccion-y-suspension",
  },
  {
    numero: "03",
    titulo: "Reparación de Motor y Diagnóstico",
    detalle:
      "Mecánica compleja, escaneo por computadora, fallas eléctricas y reparación completa.",
    imagen: "/images/servicio-motor.jpeg",
    enlace: "/servicios/reparacion-de-motor",
  },
  {
    numero: "04",
    titulo: "Venta de Repuestos",
    detalle:
      "Filtros, pastillas, bujías, fajas y componentes originales y alternos garantizados.",
    imagen: "/images/servicio-repuestos.jpeg",
    enlace: "/repuestos",
  },
];

export default function Home() {
  const googleMapsLink = "https://maps.app.goo.gl/e6Ckn8H3JgHE5XPQA";

  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3906.2797748245384!2d-77.1474593!3d-11.745329900000002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91067f08117ed243%3A0x64bc303c50c5c0dd!2sMec%C3%A1nica%20Automotriz%20En%20General%20Cerna!5e0!3m2!1ses!2spe!4v1797366269566!5m2!1ses!2spe";

  return (
    <div className="flex flex-col bg-white text-slate-900 font-sans">
      {/* 1. PORTADA PRINCIPAL */}
      <section
        className="relative min-h-[560px] w-full bg-slate-950 bg-cover bg-center flex items-center text-white py-20"
        style={{ backgroundImage: "url('/images/banner-taller.jpeg')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-900/75 to-slate-900/45" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <p className="text-slate-300 font-bold text-sm md:text-base uppercase tracking-[0.22em] mb-3">
            MECÁNICA AUTOMOTRIZ EN GENERAL
          </p>

          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight leading-none mb-5 text-white">
            TALLER MECÁNICO <br />
            <span className="text-slate-200">CERNA</span>
          </h1>

          <p className="text-lg md:text-2xl text-slate-200 font-normal leading-relaxed max-w-2xl mb-9">
            Diagnóstico, puesta a punto y reparación de vehículos en general.
            Atención especializada en{" "}
            <span className="text-white font-bold">
              Toyota, Nissan, Mitsubishi, Hyundai
            </span>{" "}
            y multimarca.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/contacto"
              className="min-w-[180px] inline-flex items-center justify-center bg-blue-800 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-md shadow-md transition text-sm md:text-base tracking-wide"
            >
              Contacto
            </Link>

            <a
              href="#especialidades"
              className="bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/40 text-white font-bold px-8 py-3.5 rounded-lg transition-colors"
            >
              Especialidades
            </a>
          </div>
        </div>
      </section>

      {/* 2. MARCAS DE CONFIANZA (COMPONENTE SEPARADO CON ENLACE A /repuestos) */}
      <MarcasConfianza />

      {/* 3. SERVICIOS DE REPARACIÓN Y REPUESTOS */}
      <section className="py-16 px-6 bg-slate-50" id="especialidades">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
            <div>
              <h2 className="text-2xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">
                NUESTROS SERVICIOS
              </h2>
              <div className="w-20 h-1 bg-blue-900 mt-2" />
              <p className="text-slate-600 text-sm mt-2">
                Soluciones mecánicas garantizadas y repuestos para tu vehículo.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICIOS_TALLER.map((item) => (
              <Link
                key={item.titulo}
                href={item.enlace}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md hover:border-blue-900 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-44 w-full bg-slate-100 overflow-hidden">
                    <img
                      src={item.imagen}
                      alt={item.titulo}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 bg-slate-900/85 text-white text-[11px] font-black px-2 py-0.5 rounded">
                      {item.numero}
                    </span>
                  </div>

                  <div className="p-5">
                    <h3 className="text-base font-black text-slate-900 group-hover:text-blue-900 transition mb-2 min-h-[48px] line-clamp-2">
                      {item.titulo}
                    </h3>
                    <p className="text-slate-600 text-xs leading-relaxed line-clamp-3">
                      {item.detalle}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-slate-100 mt-2">
                  <span className="text-blue-900 font-extrabold text-sm md:text-base flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                    {item.titulo.includes("Repuestos")
                      ? "Ver Repuestos"
                      : "Ver detalles"}
                    <span className="text-lg leading-none">→</span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SECCIÓN: TU TALLER DE CONFIANZA + MAPA */}
      <section className="py-16 px-6 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-extrabold uppercase tracking-widest text-blue-900 mb-1">
                ¿DÓNDE ESTAMOS?
              </p>
              <h2 className="text-3xl md:text-4xl font-black text-slate-900 uppercase tracking-tight">
                TU TALLER DE CONFIANZA
              </h2>
              <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                Ven directo al taller para una evaluación técnica. Brindamos
                diagnóstico transparente y presupuestos acordados antes de
                iniciar cualquier reparación.
              </p>
            </div>

            <div className="space-y-4 pt-1">
              <div className="flex items-start gap-3">
                <span className="bg-slate-100 border border-slate-300 text-blue-900 font-bold px-2.5 py-0.5 rounded-md text-sm mt-0.5">
                  ✓
                </span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm uppercase">
                    Diagnóstico Claro
                  </h3>
                  <p className="text-slate-600 text-xs mt-0.5">
                    Sin sorpresas. Sabrás exactamente qué necesita tu auto.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="bg-slate-100 border border-slate-300 text-blue-900 font-bold px-2.5 py-0.5 rounded-md text-sm mt-0.5">
                  ✓
                </span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm uppercase">
                    Horario de Atención
                  </h3>
                  <p className="text-slate-600 text-xs mt-0.5">
                    Lunes a Sábado de 8:00 a.m. a 6:00 p.m.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="bg-slate-100 border border-slate-300 text-blue-900 font-bold px-2.5 py-0.5 rounded-md text-sm mt-0.5">
                  ✆
                </span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm uppercase">
                    Consultas y Citas
                  </h3>
                  <p className="text-slate-600 text-xs mt-0.5">
                    Teléfono / WhatsApp:{" "}
                    <span className="font-black text-slate-900">
                      984 071 115
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-900 hover:bg-blue-800 text-white font-bold text-sm px-6 py-3.5 rounded-lg transition shadow-xs"
              >
                Cómo llegar (Google Maps)
              </a>

              <WhatsAppButton
                estatico
                mensaje="Hola Mecánica Cerna, quisiera hacer una consulta sobre mi vehículo."
                texto="Escribir por WhatsApp"
                classNamePersonalizada="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-6 py-3.5 rounded-lg transition shadow-xs"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="w-full h-[360px] md:h-[400px] rounded-2xl overflow-hidden border border-slate-300 shadow-md bg-slate-100">
              <iframe
                title="Ubicación Taller Mecánico Cerna"
                src={mapEmbedUrl}
                className="w-full h-full border-0"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}