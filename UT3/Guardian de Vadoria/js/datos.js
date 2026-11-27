window.catalogoVisitantes = null;
window.reglasPulso = null;
window.estadoInicial = null;
window.visitantesPorId = null;
window.idsValidos = null;

async function cargarCatalogo() {
  const respuesta = await fetch("datos-valdoria.json");
  if (!respuesta.ok) throw new Error("No se pudo cargar el catálogo (HTTP " + respuesta.status + ")");

  let datos;
  try {
    datos = await respuesta.json();
  } catch (e) {
    throw new TypeError("El JSON del catálogo está corrupto: " + e.message);
  }

  if (!datos || !Array.isArray(datos.catalogoVisitantes)) {
    throw new TypeError("El catálogo no contiene catalogoVisitantes[]");
  }
  if (!datos.pulso || !datos.pulso.mantenimiento) {
    throw new TypeError("El catálogo no contiene reglas de pulso");
  }

  window.catalogoVisitantes = datos.catalogoVisitantes;
  window.reglasPulso = datos.pulso;
  window.estadoInicial = datos.estadoInicial || null;

  window.visitantesPorId = new Map();
  for (const v of datos.catalogoVisitantes) {
    if (!window.visitantesPorId.has(v.id)) {
      window.visitantesPorId.set(v.id, v);
    }
  }

  window.idsValidos = new Set(window.visitantesPorId.keys());

  return datos;
}

function obtenerVisitantePorId(identificador) {
  if (!window.visitantesPorId) return null;
  return window.visitantesPorId.get(identificador) || null;
}

function barajar() {
  if (!window.catalogoVisitantes) return [];
  const copia = window.catalogoVisitantes.slice();
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = copia[i];
    copia[i] = copia[j];
    copia[j] = tmp;
  }
  return copia.slice(0, 20);
}

const formateadorFecha = new Intl.DateTimeFormat("es-ES", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Europe/Madrid"
});

function formatearFecha(isoString) {
  const instante = new Date(isoString);
  if (Number.isNaN(instante.getTime())) return "fecha inválida";
  return formateadorFecha.format(instante);
}