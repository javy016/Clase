import { casos } from "./datos.js";
import { crearEstado, validarProgreso, barajarCasos } from "./reglas.js";

const CLAVE_PROGRESO = "caso404:v2:progreso";

export function cargarEstado() {
  try {
    const guardado = localStorage.getItem(CLAVE_PROGRESO);
    if (!guardado) return crearEstado(barajarCasos(casos.map((c) => c.id)));

    const parseado = JSON.parse(guardado);
    if (!validarProgreso(parseado)) throw new Error("Progreso inválido");
    return parseado;
  } catch (error) {
    console.warn("Error al cargar", error);
    return crearEstado(barajarCasos(casos.map((c) => c.id)));
  }
}

export function guardarEstado(estado) {
  try {
    localStorage.setItem(CLAVE_PROGRESO, JSON.stringify(estado));
  } catch (error) {
    document.querySelector("#aviso").textContent =
      "No se pudo guardar el progreso.";
  }
}
