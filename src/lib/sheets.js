// Envío de respuestas a Google Sheets vía Apps Script web app.
// La URL del web app se configura en .env.local como VITE_SHEETS_URL.
import { ZONAS } from "../components/SembradoraInteractiva";

const ENDPOINT = import.meta.env.VITE_SHEETS_URL;

// Etiquetas legibles para el paso 1. Deben coincidir con las opciones
// definidas en Step1Profile (TAMANIOS, TIPOS_FERT, SEMBRADORAS, MODOS_FERT).
const LABELS = {
  tamanio: {
    "hasta-200": "Hasta 200 ha",
    "200-800": "200 – 800 ha",
    "800-2500": "800 – 2500 ha",
    "+2500": "+2500 ha",
  },
  tipoFertilizacion: {
    liquida: "Líquida",
    solida: "Sólida",
    ambas: "Ambas",
    "no-usa": "No usa",
  },
  sembradora: {
    "tiro-de-punta": "Tiro de punta",
    "air-drill": "Air drill",
  },
  modoFertilizacion: {
    "en-sembradora": "En sembradora",
    "al-voleo": "Al voleo",
    presiembra: "Presiembra",
    "servicio-contratado": "Servicio contratado",
    combinado: "Combinado",
  },
};

const zonaLabel = (id) => ZONAS.find((z) => z.id === id)?.label ?? id;

function fmtProblemas(problemas = {}, problemasOtro = {}) {
  return Object.entries(problemas)
    .filter(([, arr]) => arr?.length)
    .map(([zonaId, arr]) => {
      const labels = arr.map((p) =>
        p === "Otro" && problemasOtro[zonaId] ? `Otro: ${problemasOtro[zonaId]}` : p,
      );
      return `${zonaLabel(zonaId)}: ${labels.join(", ")}`;
    })
    .join(" | ");
}

function fmtSoluciones(soluciones = []) {
  return soluciones
    .map((key) => {
      const [zonaId, label] = key.split("::");
      return `${zonaLabel(zonaId)} → ${label}`;
    })
    .join(" | ");
}

// Arma el objeto plano y legible que se guarda como fila en la planilla.
export function buildPayload(s) {
  return {
    provincia: s.provincia?.provincia || "",
    region: s.provincia?.regionNombre || "",
    tamanio: LABELS.tamanio[s.tamanio] || s.tamanio || "",
    tipoFertilizacion: LABELS.tipoFertilizacion[s.tipoFertilizacion] || "",
    sembradora: LABELS.sembradora[s.sembradora] || "",
    modoFertilizacion: LABELS.modoFertilizacion[s.modoFertilizacion] || "",
    problemas: fmtProblemas(s.problemas, s.problemasOtro),
    soluciones: fmtSoluciones(s.soluciones),
    comentario: s.comentario || "",
  };
}

// Envía la respuesta. Usa form-urlencoded para evitar preflight CORS.
export async function submitRespuesta(payload) {
  if (!ENDPOINT) {
    throw new Error("Falta configurar VITE_SHEETS_URL en .env.local");
  }
  const body = new URLSearchParams();
  body.append("payload", JSON.stringify(payload));

  const res = await fetch(ENDPOINT, { method: "POST", body, redirect: "follow" });

  // Apps Script responde { ok: true }. Si CORS impide leer el cuerpo pero
  // la request no falló, lo damos por enviado igual.
  let data = null;
  try {
    data = await res.json();
  } catch {
    return true;
  }
  if (data && data.ok === false) {
    throw new Error(data.error || "No se pudo guardar la respuesta");
  }
  return true;
}
