import { casos } from './datos.js';
export const mapaCasos = new Map(casos.map((caso) => [caso.id, caso]));

export function barajarCasos(identificadores) {
  const copia = [...identificadores];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function crearEstado(orden) {
  return {
    version: 2,
    orden: orden,
    turno: 0,
    caso: orden[0],
    visitasRestantes: 3,
    lugaresVisitados: [],
    pistasDescubiertas: [],
    estado: "enCurso",
    acusacion: null,
  };
}

export function investigar(estado, lugar) {
  if (estado.estado !== "enCurso") return { estado, mensaje: "El caso ya está cerrado." };
  if (estado.visitasRestantes <= 0) return { estado, mensaje: "No quedan visitas." };

  const setLugaresVisitados = new Set(estado.lugaresVisitados);
  if (setLugaresVisitados.has(lugar)) return { estado, mensaje: "Este lugar ya fue inspeccionado." };

  const nuevoEstado = { ...estado };
  nuevoEstado.visitasRestantes = nuevoEstado.visitasRestantes - 1;
  nuevoEstado.lugaresVisitados = [...nuevoEstado.lugaresVisitados, lugar];

  const casoActual = mapaCasos.get(estado.caso);
  const pistas = casoActual.pistas[lugar] || [];

  const setPistas = new Set(nuevoEstado.pistasDescubiertas);
  for (const pista of pistas) {
    setPistas.add(pista);
  }
  nuevoEstado.pistasDescubiertas = Array.from(setPistas);

  return { estado: nuevoEstado, mensaje: null };
}

export function acusar(estado, sospechoso, metodo) {
  if (estado.estado !== "enCurso") return { estado, mensaje: "El caso ya está cerrado." };

  const casoActual = mapaCasos.get(estado.caso);
  const acierto = casoActual.solucion.sospechoso === sospechoso && casoActual.solucion.metodo === metodo;

  const nuevoEstado = { ...estado };
  nuevoEstado.estado = acierto ? "victoria" : "derrota";
  nuevoEstado.acusacion = { sospechoso, metodo };
  return { estado: nuevoEstado, mensaje: null };
}

export function siguienteCaso(estado) {
  const siguienteTurno = estado.turno + 1;
  if (siguienteTurno >= 10) {
    return crearEstado(barajarCasos(casos.map((c) => c.id)));
  }
  const nuevoEstado = { ...estado };
  nuevoEstado.turno = siguienteTurno;
  nuevoEstado.caso = estado.orden[siguienteTurno];
  nuevoEstado.visitasRestantes = 3;
  nuevoEstado.lugaresVisitados = [];
  nuevoEstado.pistasDescubiertas = [];
  nuevoEstado.estado = "enCurso";
  nuevoEstado.acusacion = null;
  return nuevoEstado;
}

export function validarProgreso(valor) {
  if (!valor || typeof valor !== "object") return false;
  if (valor.version !== 2) return false;
  if (!Array.isArray(valor.orden) || valor.orden.length !== 10) return false;
  if (typeof valor.turno !== "number" || valor.turno < 0 || valor.turno > 9) return false;
  if (!valor.orden.includes(valor.caso)) return false;
  if (typeof valor.visitasRestantes !== "number" || valor.visitasRestantes < 0 || valor.visitasRestantes > 3) return false;
  if (!Array.isArray(valor.lugaresVisitados)) return false;
  if (!Array.isArray(valor.pistasDescubiertas)) return false;
  if (!["enCurso", "victoria", "derrota"].includes(valor.estado)) return false;
  return true;
}