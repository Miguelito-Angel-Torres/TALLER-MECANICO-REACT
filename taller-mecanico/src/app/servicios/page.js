/*"use client";
import { useEffect, useState } from "react";
import { helpHttp } from "@/helpers/helpHttp";
import Loader from "@/Loader/Loader";   // Ajusta la ruta si tu carpeta Loader está en otro lado
import Message from "@/Loader/Message"; // Importamos tu nuevo componente de mensaje

export default function ServiciosPage() {
  const [serviciosPorCategoria, setServiciosPorCategoria] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // 1. Creamos el estado para el error
  const api = helpHttp();

  useEffect(() => {
    api.get("http://127.0.0.1:8000/api/servicios/").then((res) => {
      if (!res.err) {
        const agrupados = res.reduce((acc, servicio) => {
          const categoria = servicio.categoria_nombre || "Otros Servicios";
          if (!acc[categoria]) acc[categoria] = [];
          acc[categoria].push(servicio);
          return acc;
        }, {});
        
        setServiciosPorCategoria(agrupados);
        setError(null); // Limpiamos el estado de error por si antes había fallado
      } else {
        console.error("Error al cargar:", res);
        setError(res); // 2. Guardamos el objeto de error que nos devuelve helpHttp
      }
      setLoading(false);
    });
  }, []);

  // 3. Renderizado Condicional del Loader
  if (loading) return (
    <div className="flex justify-center items-center py-20">
      <Loader />
    </div>
  );

  // 4. Renderizado Condicional del Error
  // Si existe un error, detenemos el renderizado de la página y mostramos tu componente Message
  if (error) return (
    <div className="max-w-6xl mx-auto py-10 px-5">
      <Message 
        msg={`Error ${error.status}: ${error.statusText}`} 
        bgColor="#dc3545" 
      />
    </div>
  );

  // 5. Renderizado Normal de la página (Si no está cargando y no hay error)
  return (
    <div className="max-w-6xl mx-auto py-10 px-5">
      <h1 className="text-4xl font-bold mb-12 text-center text-blue-900">Nuestros Servicios</h1>

      {Object.entries(serviciosPorCategoria).map(([categoria, servicios]) => (
        <div key={categoria} className="mb-12">
          <h2 className="text-2xl font-semibold mb-6 border-b-2 border-blue-900 pb-2">
            {categoria}
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicios.map((servicio) => (
              <div key={servicio.id} className="bg-white rounded-lg shadow-md overflow-hidden border flex flex-col">
                <div className="p-5 flex flex-col flex-grow">
                  <h3 className="text-xl font-bold mb-2 text-gray-800">{servicio.nombre}</h3>
                  <p className="text-gray-600 mb-4 text-sm flex-grow">{servicio.descripcion}</p>
                  
                  <div className="mt-auto border-t pt-4 flex justify-between items-center">
                    <p className="font-black text-xl text-blue-700">
                      S/ {Number(servicio.precio_base).toFixed(2)}
                    </p>
                    <button className="bg-blue-600 text-white px-4 py-2 rounded text-sm font-semibold hover:bg-blue-700 transition">
                      Reservar Cita
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      
      {Object.keys(serviciosPorCategoria).length === 0 && (
         <p className="text-center text-gray-500">No hay servicios disponibles en este momento.</p>
      )}
    </div>
  );
}*/