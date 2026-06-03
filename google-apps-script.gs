/**
 * Banco de respuestas — Encuesta Fertilización en Siembra
 * ------------------------------------------------------------------
 * Pegá este código en la planilla de Google donde querés recibir las
 * respuestas:  Extensiones → Apps Script → (borrá lo que haya y pegá esto).
 *
 * Después: Implementar → Nueva implementación → tipo "Aplicación web":
 *   - Ejecutar como: Yo (tu cuenta)
 *   - Quién tiene acceso: Cualquier persona
 * Copiá la "URL de la aplicación web" que te da y pegala en .env.local
 * del proyecto como VITE_SHEETS_URL.
 *
 * Cada respuesta se agrega como una fila en la hoja "Respuestas".
 */

var SHEET_NAME = "Respuestas";

var HEADERS = [
  "Fecha",
  "Provincia",
  "Región",
  "Tamaño",
  "Tipo de fertilización",
  "Sembradora",
  "Modo de fertilización",
  "Problemas",
  "Soluciones",
  "Comentario",
];

function doPost(e) {
  try {
    var data = JSON.parse(e.parameter.payload);

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME);

    // Encabezados la primera vez.
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
    }

    sheet.appendRow([
      new Date(),
      data.provincia || "",
      data.region || "",
      data.tamanio || "",
      data.tipoFertilizacion || "",
      data.sembradora || "",
      data.modoFertilizacion || "",
      data.problemas || "",
      data.soluciones || "",
      data.comentario || "",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
