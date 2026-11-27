const CLAVE = "valdoria:save:v2";

function estadoValido(valor) {
  if (valor === null || typeof valor !== "object" || Array.isArray(valor)) return false;
  if (valor.version !== 2) return false;

  if (!Array.isArray(valor.visitantes) || valor.visitantes.length !== 20) return false;
  if (new Set(valor.visitantes).size !== 20) return false;
  if (window.idsValidos) {
    for (const id of valor.visitantes) {
      if (!window.idsValidos.has(id)) return false;
    }
  }

  if (typeof valor.turno !== "number" || valor.turno < 0 || valor.turno > 20) return false;

  if (typeof valor.moral !== "number" || valor.moral < 0 || valor.moral > 100) return false;
  if (typeof valor.seguridad !== "number" || valor.seguridad < 0 || valor.seguridad > 100) return false;
  if (typeof valor.prosperidad !== "number" || valor.prosperidad < 0 || valor.prosperidad > 100) return false;

  if (!Array.isArray(valor.poblacion)) return false;
  if (new Set(valor.poblacion).size !== valor.poblacion.length) return false;
  if (window.idsValidos) {
    for (const id of valor.poblacion) {
      if (!window.idsValidos.has(id)) return false;
    }
  }

  if (!Array.isArray(valor.interrogados)) return false;
  if (new Set(valor.interrogados).size !== valor.interrogados.length) return false;
  if (window.idsValidos) {
    for (const id of valor.interrogados) {
      if (!window.idsValidos.has(id)) return false;
    }
  }

  if (!Array.isArray(valor.trabajosUsados)) return false;
  if (!Array.isArray(valor.diario)) return false;

  if (!Array.isArray(valor.relaciones)) return false;
  for (const r of valor.relaciones) {
    if (!r || !r.idA || !r.idB) return false;
    if (r.idA >= r.idB) return false;
    if (window.idsValidos && (!window.idsValidos.has(r.idA) || !window.idsValidos.has(r.idB))) return false;
  }

  if (typeof valor.rechazados !== "number" || valor.rechazados < 0) return false;
  if (typeof valor.casas !== "number" || valor.casas < 0) return false;
  if (typeof valor.fallecimientos !== "number" || valor.fallecimientos < 0) return false;

  if (valor.estado !== "enCurso" && valor.estado !== "victoria" && valor.estado !== "derrota") return false;

  return true;
}

function cargarPartida() {
  try {
    const texto = window.localStorage.getItem(CLAVE);
    if (texto === null) return null;
    const valor = JSON.parse(texto);
    if (!estadoValido(valor)) {
      console.warn("Partida guardada inválida; se descarta.");
      window.localStorage.removeItem(CLAVE);
      return null;
    }
    return valor;
  } catch (error) {
    console.warn("No se pudo recuperar la partida:", error);
    try { window.localStorage.removeItem(CLAVE); } catch (e) {}
    return null;
  }
}

function guardarPartida(estado) {
  try {
    if (!estadoValido(estado)) throw new TypeError("Estado inválido, no se guarda");
    window.localStorage.setItem(CLAVE, JSON.stringify(estado));
    return true;
  } catch (error) {
    console.warn("La partida continuará sin guardado:", error);
    return false;
  }
}

function borrarPartida() {
  try {
    window.localStorage.removeItem(CLAVE);
    return true;
  } catch (error) {
    console.warn("No se pudo borrar la partida:", error);
    return false;
  }
}