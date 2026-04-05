import React, { useEffect, useState } from "react";
import Hero from "../components/heroSection";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { getViajes } from "../services/viajes.service";

const LandingPage = () => {
  const [continentesActivos, setContinentesActivos] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    getViajes().then(({ data }) => {
      // Filtra solo viajes activos y agrupa por continente
      const viajesActivos = data.filter((v) => v.activo);
      const continentes = [...new Set(viajesActivos.map((v) => v.continente))];
      setContinentesActivos(continentes);
      setLoading(false);
    });
  }, []);

  if (loading) return <p className="text-center mt-10">Cargando destinos...</p>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold uppercase mb-1">
        ¿Dónde quieres viajar?
      </h1>
      <p className="text-gray-500 mb-8">
        Descubre los destinos del mundo con nosotros
      </p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {continentesActivos.map((continente) => (
          <div
            key={continente}
            onClick={() => navigate(`/continente/${continente}`)}
            className="relative cursor-pointer rounded-lg overflow-hidden h-56 group"
          >
            <img
              src={imagenesContintente[continente]}
              alt={continente}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all" />
            <span className="absolute bottom-4 left-4 text-white text-xl font-semibold capitalize">
              {continente.charAt(0) + continente.slice(1).toLowerCase()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
