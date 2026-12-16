"use client";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { helpHttp } from "@/helpers/helpHttp";
import { crearSlug } from "@/helpers/crearSlug";
import Loader from "@/Loader/Loader";
import Message from "@/Loader/Message";
import WhatsAppButton from "@/components/WhatsAppButton";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export default function ServiciosPorCategoriaPage() {
  const { slug } = useParams();

  const [servicios, setServicios] = useState([]);
  const [nombreCategoria, setNombreCategoria] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const api = helpHttp();

  useEffect(() => {
    setLoading(true);
    setError(null);

    api.get(`${API_URL}/api/servicios/`).then((res) => {
      if (!res?.err && Array.isArray(res)) {
        const filtrados = res.filter(
          (servicio) => crearSlug(servicio.categoria_nombre) === slug
        );

        setServicios(filtrados);

        if (filtrados.length > 0) {
          setNombreCategoria(filtrados[0].categoria_nombre);
        }
        setError(null);
      } else if (Array.isArray(res?.data)) {
        const filtrados = res.data.filter(
          (servicio) => crearSlug(servicio.categoria_nombre) === slug
        );
        setServicios(filtrados);
        if (filtrados.length > 0) {
          setNombreCategoria(filtrados[0].categoria_nombre);
        }
      } else {
        setServicios([]);
        setError(res?.err ? res : { status: 500, statusText: "Respuesta inválida de la API" });
      }
      setLoading(false);
    });
  }, [slug]);

  const obtenerRutaImagen = (valorColumna) => {
    if (!valorColumna) return null;
    if (valorColumna.startsWith("/") || valorColumna.startsWith("http")) {
      return valorColumna;
    }
    return `/images_categoria/${valorColumna}`;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-6xl mx-auto py-10 px-5">
        <Message
          msg={`Error ${error.status || ""}: ${error.statusText || "No se pudieron cargar los servicios"}`}
          bgColor="#dc3545"
        />
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto py-12 px-5">
      {/* Encabezado de la categoría */}
      <div className="mb-10 border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-500">
            Especialidad Automotriz
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-950 uppercase tracking-tight mt-1">
            {nombreCategoria || "Servicios de la Categoría"}
          </h1>
        </div>
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {servicios.length}{" "}
          {servicios.length === 1
            ? "servicio disponible"
            : "servicios disponibles"}
        </span>
      </div>

      {/* Cuadrícula con las tarjetas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {Array.isArray(servicios) &&
          servicios.map((servicio) => {
            const rutaImg = obtenerRutaImagen(
              servicio.imagen_url || servicio.img
            );
            const precioAprox = Number(servicio.precio_base).toFixed(2);

            return (
              <article
                key={servicio.id}
                className="group bg-white rounded-xl shadow-sm hover:shadow-xl border border-slate-200 overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1"
              >
                {/* Imagen + etiqueta de categoría */}
                <div className="relative h-52 w-full bg-slate-900 overflow-hidden">
                  {rutaImg && (
                    <img
                      src={rutaImg}
                      alt={servicio.nombre}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}

                  <span className="absolute top-3 left-3 bg-slate-950/85 backdrop-blur-sm text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded">
                    {servicio.categoria_nombre}
                  </span>
                </div>

                {/* Nombre, descripción y precio */}
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="text-lg font-extrabold mb-2 text-slate-900 uppercase tracking-wide">
                    {servicio.nombre}
                  </h3>

                  <p className="text-slate-600 mb-6 text-sm leading-relaxed flex-grow">
                    {servicio.descripcion}
                  </p>

                  <div className="mt-auto border-t border-slate-100 pt-4 flex justify-between items-center gap-3">
                    <div>
                      <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Precio aprox.
                      </span>

                      <p className="font-black text-2xl text-slate-950 leading-tight">
                        S/ {precioAprox}
                      </p>

                      <span className="block text-[11px] font-medium text-slate-500 mt-0.5">
                        *Varía según modelo
                      </span>
                    </div>

                    <WhatsAppButton
                      estatico={true}
                      mensaje={`Hola Mecánica Cerna, quisiera cotizar el servicio de ${servicio.nombre} (ref. S/ ${precioAprox}). Mi vehículo es: `}
                    />
                  </div>
                </div>
              </article>
            );
          })}
      </div>

      {servicios.length === 0 && (
        <div className="text-center py-16 bg-slate-50 rounded-xl border border-slate-200 mt-6">
          <p className="text-slate-600 font-medium">
            No hay servicios registrados en esta categoría.
          </p>
        </div>
      )}
    </div>
  );
}