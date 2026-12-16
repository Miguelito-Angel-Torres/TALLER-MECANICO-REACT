import Link from "next/link";

const MARCAS_ESPECIALIZADAS = [
  {
    nombre: "TOYOTA",
    logo: (
      <svg className="h-11 w-auto" viewBox="0 0 120 76" fill="none">
        <ellipse
          cx="60"
          cy="38"
          rx="52"
          ry="33"
          stroke="#475569"
          strokeWidth="5.5"
        />
        <ellipse
          cx="60"
          cy="38"
          rx="14"
          ry="32"
          stroke="#475569"
          strokeWidth="5"
        />
        <ellipse
          cx="60"
          cy="21"
          rx="34"
          ry="13"
          stroke="#475569"
          strokeWidth="5"
        />
      </svg>
    ),
  },
  {
    nombre: "NISSAN",
    logo: (
      <svg className="h-11 w-auto" viewBox="0 0 120 76" fill="none">
        <circle
          cx="60"
          cy="38"
          r="30"
          stroke="#334155"
          strokeWidth="5.5"
        />
        <rect
          x="12"
          y="29"
          width="96"
          height="18"
          rx="2"
          fill="#FFFFFF"
          stroke="#334155"
          strokeWidth="3.5"
        />
        <text
          x="60"
          y="42"
          textAnchor="middle"
          fill="#0F172A"
          fontSize="11.5"
          fontWeight="900"
          letterSpacing="2"
        >
          NISSAN
        </text>
      </svg>
    ),
  },
  {
    nombre: "MITSUBISHI",
    logo: (
      <svg className="h-11 w-auto" viewBox="0 0 100 82" fill="none">
        <polygon points="50,4 64,28 50,52 36,28" fill="#E60012" />
        <polygon points="50,52 36,76 8,76 22,52" fill="#E60012" />
        <polygon points="50,52 78,52 92,76 64,76" fill="#E60012" />
      </svg>
    ),
  },
  {
    nombre: "HYUNDAI",
    logo: (
      <svg className="h-11 w-auto" viewBox="0 0 120 76" fill="none">
        <ellipse
          cx="60"
          cy="38"
          rx="48"
          ry="26"
          stroke="#002C5F"
          strokeWidth="5.5"
        />
        <path
          d="M36 53 L47 23 L54 23 L48 37 L71 33 L77 23 L84 23 L73 53 L66 53 L71 39 L47 43 L43 53 Z"
          fill="#002C5F"
        />
      </svg>
    ),
  },
  {
    nombre: "MULTIMARCA",
    logo: (
      <svg className="h-11 w-auto" viewBox="0 0 80 76" fill="none">
        <circle
          cx="40"
          cy="38"
          r="28"
          stroke="#1E3A8A"
          strokeWidth="5.5"
        />
        <circle
          cx="40"
          cy="38"
          r="8"
          stroke="#1E3A8A"
          strokeWidth="4.5"
        />
        <line
          x1="12"
          y1="38"
          x2="32"
          y2="38"
          stroke="#1E3A8A"
          strokeWidth="5"
        />
        <line
          x1="48"
          y1="38"
          x2="68"
          y2="38"
          stroke="#1E3A8A"
          strokeWidth="5"
        />
        <line
          x1="40"
          y1="46"
          x2="40"
          y2="66"
          stroke="#1E3A8A"
          strokeWidth="5"
        />
      </svg>
    ),
  },
];

export default function MarcasConfianza() {
  return (
    <section className="bg-white border-b border-slate-200 py-8 px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="text-center lg:text-left shrink-0">
          <p className="text-xs font-extrabold uppercase tracking-widest text-blue-900">
            ESPECIALISTAS EN
          </p>
          <h2 className="text-lg md:text-xl font-black text-slate-900 uppercase tracking-tight">
            MARCAS DE CONFIANZA
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-center lg:justify-end gap-8 md:gap-12">
          {MARCAS_ESPECIALIZADAS.map((marca) => (
            <Link
              key={marca.nombre}
              href="/repuestos"
              title={`Ver catálogo de repuestos ${marca.nombre}`}
              className="flex flex-col items-center justify-center group transition-transform duration-200 hover:scale-105 cursor-pointer"
            >
              {marca.logo}
              <span className="mt-2 text-[11px] font-black uppercase tracking-[0.18em] text-slate-800 group-hover:text-blue-900 transition-colors">
                {marca.nombre}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}