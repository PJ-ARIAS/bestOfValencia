import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getViajes } from "../services/viajes.service";
import type { Viaje } from "../services/viajes.service";

const Continente = () => {
  const { nombre = "" } = useParams();
  const navigate = useNavigate();
  const [viajesPorCiudad, setViajesPorCiudad] = useState<
    Record<string, Viaje[]>
  >({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    getViajes()
      .then(({ data }) => {
        // Filtro más robusto (ignora mayúsculas/minúsculas)
        const filtrados = data.filter(
          (v) =>
            v.activo && v.continente.toLowerCase() === nombre.toLowerCase(),
        );

        const agrupados = filtrados.reduce(
          (acc: Record<string, Viaje[]>, viaje: Viaje) => {
            const ciudad = viaje.ciudadSalida || "Sin ciudad";
            if (!acc[ciudad]) acc[ciudad] = [];
            acc[ciudad].push(viaje);
            return acc;
          },
          {},
        );

        setViajesPorCiudad(agrupados);
      })
      .catch((err) => console.error("Error al cargar viajes:", err))
      .finally(() => setLoading(false));
  }, [nombre]);

  if (loading) return <p className="text-center mt-10">Cargando viajes...</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <button
        onClick={() => navigate("/")}
        className="mb-6 text-sm text-gray-500 hover:text-black flex items-center gap-1 transition-colors"
      >
        ← Volver al inicio
      </button>

      <h1 className="text-3xl font-bold uppercase mb-8 border-l-4 border-blue-500 pl-4">
        {nombre}
      </h1>

      {Object.keys(viajesPorCiudad).length === 0 ? (
        <p className="text-gray-500">
          No hay viajes disponibles para este continente en este momento.
        </p>
      ) : (
        Object.entries(viajesPorCiudad).map(([ciudad, viajes]) => (
          <div key={ciudad} className="mb-12">
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2">
              <span className="text-2xl">✈️</span> Salida desde {ciudad}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {viajes.map((viaje) => (
                <div
                  key={viaje._id}
                  className="border rounded-xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 bg-white"
                >
                  <h3 className="text-lg font-bold mb-3 text-blue-900">
                    {viaje.nombre}
                  </h3>

                  <div className="space-y-1 mb-4">
                    <p className="text-sm text-gray-600 flex items-center gap-2">
                      <span>🗓️</span> {viaje.dias} días
                    </p>
                    <p className="text-sm text-gray-600 flex items-center gap-2">
                      <span>📅</span> {viaje.fechas}
                    </p>
                    <p className="text-sm text-gray-600 flex items-center gap-2">
                      <span>🌍</span> {viaje.mes}
                    </p>
                    <p className="text-sm text-gray-600 flex items-center gap-2">
                      <span>🏷️</span> {viaje.tipologia}
                    </p>
                  </div>

                  <div className="border-t pt-3">
                    {viaje.precioHabDoble && (
                      <p className="text-sm font-bold text-gray-800">
                        Doble: {viaje.precioHabDoble} €
                      </p>
                    )}
                    {viaje.precioIndividual && (
                      <p className="text-sm text-gray-700">
                        Individual: {viaje.precioIndividual} €
                      </p>
                    )}
                  </div>

                  {viaje.linkWeb && (
                    <a
                      href={viaje.linkWeb}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 block text-center bg-blue-50 text-blue-600 py-2 rounded-lg text-sm font-semibold hover:bg-blue-600 hover:text-white transition-colors"
                    >
                      Ver más info
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default Continente;
