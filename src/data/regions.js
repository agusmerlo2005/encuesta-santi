// Regiones productivas de Argentina con sus provincias.
// El SVG ArgentinaMap usa estos `id` para mapear paths a regiones.

export const REGIONS = [
  {
    id: "centro",
    nombre: "Región Centro",
    detalle: "Núcleo agrícola",
    provincias: ["Córdoba", "Santa Fe", "Entre Ríos", "La Pampa", "Buenos Aires"],
  },
  {
    id: "noa",
    nombre: "NOA",
    detalle: "Noroeste",
    provincias: ["Salta", "Jujuy", "Tucumán", "Catamarca", "Santiago del Estero"],
  },
  {
    id: "nea",
    nombre: "NEA",
    detalle: "Noreste",
    provincias: ["Chaco", "Formosa", "Corrientes", "Misiones"],
  },
  {
    id: "cuyo",
    nombre: "Cuyo",
    detalle: "Oeste",
    provincias: ["Mendoza", "San Juan", "San Luis"],
  },
  {
    id: "patagonia",
    nombre: "Patagonia",
    detalle: "Sur",
    provincias: ["Río Negro", "Neuquén", "Chubut", "Santa Cruz", "Tierra del Fuego"],
  },
];

export const ALL_PROVINCIAS = REGIONS.flatMap((r) =>
  r.provincias.map((p) => ({ provincia: p, region: r.id, regionNombre: r.nombre })),
);
