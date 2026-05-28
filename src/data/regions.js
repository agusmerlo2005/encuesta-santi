// Regiones productivas de Argentina con sus provincias.
// El SVG ArgentinaMap usa estos `id` para mapear paths a regiones.

export const REGIONS = [
  {
    id: "noa",
    nombre: "NOA",
    detalle: "Noroeste",
    provincias: ["Jujuy", "Salta", "Tucumán", "Catamarca", "Santiago del Estero", "La Rioja"],
  },
  {
    id: "nea",
    nombre: "NEA",
    detalle: "Noreste",
    provincias: ["Formosa", "Chaco", "Misiones", "Corrientes"],
  },
  {
    id: "cuyo",
    nombre: "Cuyo",
    detalle: "Oeste",
    provincias: ["Mendoza", "San Juan", "San Luis"],
  },
  {
    id: "pampa",
    nombre: "Pampa Húmeda",
    detalle: "Núcleo agrícola",
    provincias: ["Buenos Aires", "Córdoba", "Santa Fe", "La Pampa", "Entre Ríos"],
  },
  {
    id: "patagonia",
    nombre: "Patagonia",
    detalle: "Sur",
    provincias: ["Neuquén", "Río Negro", "Chubut", "Santa Cruz", "Tierra del Fuego"],
  },
];

export const ALL_PROVINCIAS = REGIONS.flatMap((r) =>
  r.provincias.map((p) => ({ provincia: p, region: r.id, regionNombre: r.nombre })),
);
