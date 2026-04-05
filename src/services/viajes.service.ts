const API_URL = "http://localhost:3000/api/viajes";

// interfaz para mostrar la informacion que se esta sacando
export interface Viaje {
  _id: string;
  continente: "EUROPA" | "ASIA" | "AFRICA" | "AMERICA";
  nombre: string;
  tipologia: "plaza_a_plaza_en_grupo" | "plaza_a_plaza" | "cupo" | null;
  dias: number;
  fechas: string;
  mes: string;
  ciudadSalida: "Valencia" | "Madrid" | "Madrid/Valencia" | null;
  precioHabDoble: number | null;
  precioIndividual: number | null;
  proveedor: string | null;
  linkWeb: string | null;
  activo: boolean;
}

export interface ViajesResponse {
  total: number;
  data: Viaje[];
}

// filtros de busqueda
export const getViajes = async (): Promise<ViajesResponse> => {
  const res = await fetch(API_URL);
  return res.json();
};

export const getViajesById = async (id: string): Promise<Viaje> => {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};

// export const getViajesContinente = async (continente: string) => {
//   const res = await fetch(`${API_URL}?continente=${continente}`);
//   return res.json();
// };
