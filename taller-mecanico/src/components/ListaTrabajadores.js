"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { helpHttp } from "@/helpers/helpHttp";

const TRABAJADOR_RESPALDO = {
  id: 1,
  nombre: "Cerna",
  especialidad: "Mecánica General Integral, Motores y Diagnóstico Electrónico",
  experiencia_anios: 20,
  descripcion:
    "Con más de 20 años de trayectoria en el rubro automotriz, lidera cada reparación con diagnóstico preciso, repuestos de calidad y total transparencia en motores, frenos, suspensión y sistema eléctrico.",
  foto_url: "mecanico-cerna.jpg",
  activo: true,
};

function resolverRutaFoto(fotoUrl) {
  if (!fotoUrl) return null;
  if (fotoUrl.startsWith("http") || fotoUrl.startsWith("/")) return fotoUrl;
  return `/images_mecanico/${fotoUrl}`;
}

export default function ListaTrabajadores() {
  const [trabajadores, setTrabajadores] = useState([TRABAJADOR_RESPALDO]);
  const [errorFoto, setErrorFoto] = useState({});

  useEffect(() => {
    const api = helpHttp();

    api.get("/api/mecanicos/").then((res) => {
      if (Array.isArray(res)) {
        const activos = res.filter((m) => m.activo !== false && m.activo !== 0);
        if (activos.length > 0) {
          setTrabajadores(activos);
        }
      }
    });
  }, []);

  return (
    <div>
      <div className="border-l-4 border-slate-800 pl-3 mb-4">
        <h2 className="text-lg font-extrabold uppercase tracking-wide text-slate-900">
          Trabajadores
        </h2>
        <p className="text-xs font-medium text-slate-500">
          Equipo técnico a cargo de tu vehículo
        </p>
      </div>

      <div className="space-y-6">
        {trabajadores.map((trab) => {
          const rutaFoto = resolverRutaFoto(trab.foto_url);
          const falloImg = Boolean(errorFoto[trab.id]);

          return (
            <div
              key={trab.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
            >
              {/* Foto superior enfocada en el rostro */}
              <div className="h-72 bg-slate-900 flex items-center justify-center relative overflow-hidden">
                {rutaFoto && !falloImg ? (
                  <img
                    src={rutaFoto}
                    alt={`Maestro ${trab.nombre}`}
                    onError={() =>
                      setErrorFoto((prev) => ({ ...prev, [trab.id]: true }))
                    }
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="text-center p-6">
                    <div className="w-16 h-16 mx-auto rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl font-bold text-slate-200 mb-2">
                      {trab.nombre?.charAt(0) || "C"}
                    </div>
                    <p className="text-xs text-slate-400">Foto del especialista</p>
                  </div>
                )}

                {trab.experiencia_anios != null && (
                  <span className="absolute bottom-3 left-3 bg-slate-900/90 backdrop-blur-sm text-white border border-white/15 text-xs font-semibold px-3 py-1 rounded-full shadow-md">
                    +{trab.experiencia_anios} años de exp.
                  </span>
                )}
              </div>

              {/* Información del mecánico */}
              <div className="p-5">
                <h3 className="text-xl font-extrabold text-slate-900">
                  Maestro {trab.nombre}
                </h3>
                <p className="mt-2 text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-lg px-3 py-1.5 leading-snug">
                  {trab.especialidad}
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-3">
                  {trab.descripcion}
                </p>

                <Link
                  href="/Contacto"
                  className="mt-5 block w-full text-center bg-slate-800 hover:bg-slate-900 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition-colors shadow-sm"
                >
                  Agendar revisión
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}