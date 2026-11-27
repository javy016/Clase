function limitar(valor) {
  if (valor < 0) return 0;
  if (valor > 100) return 100;
  return Math.round(valor);
}

function clonarEstado(estado) {
  return {
    ...estado,
    visitantes: [...estado.visitantes],
    poblacion: [...estado.poblacion],
    interrogados: [...estado.interrogados],
    trabajosUsados: [...estado.trabajosUsados],
    diario: [...estado.diario],
    relaciones: estado.relaciones.map(r => ({ ...r })),
    resumenPulso: estado.resumenPulso ? { ...estado.resumenPulso } : null
  };
}

function crearEstadoInicial(visitantes) {
  const ids = [];
  for (let i = 0; i < visitantes.length; i++) ids.push(visitantes[i].id);

  const base = window.estadoInicial || {};
  return {
    version: 2,
    visitantes: ids,
    turno: 0,
    moral: base.moral ?? 60,
    seguridad: base.seguridad ?? 60,
    prosperidad: base.prosperidad ?? 40,
    poblacion: [],
    rechazados: 0,
    interrogados: [],
    trabajosUsados: [],
    resumenPulso: null,
    diario: [],
    casas: base.casas ?? 4,
    fallecimientos: 0,
    relaciones: [],
    estado: "enCurso"
  };
}

function validarEstado(valor) {
  if (valor === null || typeof valor !== "object" || Array.isArray(valor)) return false;
  if (valor.version !== 2) return false;
  if (!Array.isArray(valor.visitantes) || valor.visitantes.length !== 20) return false;
  if (typeof valor.turno !== "number" || valor.turno < 0 || valor.turno > 20) return false;
  if (typeof valor.moral !== "number" || valor.moral < 0 || valor.moral > 100) return false;
  if (typeof valor.seguridad !== "number" || valor.seguridad < 0 || valor.seguridad > 100) return false;
  if (typeof valor.prosperidad !== "number" || valor.prosperidad < 0 || valor.prosperidad > 100) return false;
  if (!Array.isArray(valor.poblacion)) return false;
  if (!Array.isArray(valor.interrogados)) return false;
  if (!Array.isArray(valor.trabajosUsados)) return false;
  if (!Array.isArray(valor.diario)) return false;
  if (!Array.isArray(valor.relaciones)) return false;
  if (valor.estado !== "enCurso" && valor.estado !== "victoria" && valor.estado !== "derrota") return false;
  return true;
}

function interrogar(estado, visitanteId) {
  if (estado.estado !== "enCurso") return { estado, error: "La guardia ya ha terminado." };
  const set = new Set(estado.interrogados);
  if (set.has(visitanteId)) return { estado, error: "Ya has interrogado a este visitante." };
  const nuevo = clonarEstado(estado);
  nuevo.interrogados.push(visitanteId);
  return { estado: nuevo, error: null };
}

function dejarPasar(estado, visitante) {
  if (estado.estado !== "enCurso") return { estado, error: "La guardia ya ha terminado." };
  const nuevo = clonarEstado(estado);
  const e = visitante.efectoEntrada;
  nuevo.moral = limitar(nuevo.moral + (e.moral || 0));
  nuevo.seguridad = limitar(nuevo.seguridad + (e.seguridad || 0));
  nuevo.prosperidad = limitar(nuevo.prosperidad + (e.prosperidad || 0));
  nuevo.poblacion.push(visitante.id);
  nuevo.turno += 1;
  nuevo.diario.push({
    turno: nuevo.turno,
    fecha: new Date().toISOString(),
    titulo: visitante.nombre + " entró en la villa",
    texto: "Es " + visitante.oficio + " y llega desde " + visitante.procedencia + "."
  });
  return { estado: nuevo, error: null };
}

function rechazar(estado, visitante) {
  if (estado.estado !== "enCurso") return { estado, error: "La guardia ya ha terminado." };
  const nuevo = clonarEstado(estado);
  const e = visitante.efectoRechazo;
  nuevo.moral = limitar(nuevo.moral + (e.moral || 0));
  nuevo.seguridad = limitar(nuevo.seguridad + (e.seguridad || 0));
  nuevo.prosperidad = limitar(nuevo.prosperidad + (e.prosperidad || 0));
  nuevo.rechazados += 1;
  nuevo.turno += 1;
  nuevo.diario.push({
    turno: nuevo.turno,
    fecha: new Date().toISOString(),
    titulo: visitante.nombre + " fue rechazado",
    texto: "Se marchó sin poder entrar en Valdoria."
  });
  return { estado: nuevo, error: null };
}

function esTurnoDePulso(turno) {
  return turno === 4 || turno === 8 || turno === 12 || turno === 16 || turno === 20;
}

function aplicarPulso(estado) {
  const nuevo = clonarEstado(estado);
  const reglas = window.reglasPulso;
  const mant = reglas.mantenimiento;
  const eventos = [];

  nuevo.moral = limitar(nuevo.moral + mant.moral);
  nuevo.seguridad = limitar(nuevo.seguridad + mant.seguridad);
  nuevo.prosperidad = limitar(nuevo.prosperidad + mant.prosperidad);
  if (nuevo.moral <= mant.umbralEstadistica) nuevo.moral = limitar(nuevo.moral + mant.penalizacionAdicional);
  if (nuevo.seguridad <= mant.umbralEstadistica) nuevo.seguridad = limitar(nuevo.seguridad + mant.penalizacionAdicional);
  if (nuevo.prosperidad <= mant.umbralEstadistica) nuevo.prosperidad = limitar(nuevo.prosperidad + mant.penalizacionAdicional);
  eventos.push({ titulo: "Mantenimiento de la villa", texto: "Las reservas disminuyen con el paso del tiempo." });

  nuevo.trabajosUsados = [];
  const efectos = reglas.trabajo.efectosPorOficio;
  let trabajosHechos = 0;
  for (const id of nuevo.poblacion) {
    if (trabajosHechos >= reglas.trabajo.maximoResidentesPorPulso) break;
    const r = obtenerVisitantePorId(id);
    if (!r) continue;
    const ef = efectos[r.oficio];
    if (!ef) continue;
    if (!ef.moral && !ef.seguridad && !ef.prosperidad) continue;
    nuevo.moral = limitar(nuevo.moral + (ef.moral || 0));
    nuevo.seguridad = limitar(nuevo.seguridad + (ef.seguridad || 0));
    nuevo.prosperidad = limitar(nuevo.prosperidad + (ef.prosperidad || 0));
    nuevo.trabajosUsados.push(id);
    trabajosHechos++;
    eventos.push({
      titulo: r.nombre + " trabajó como " + r.oficio,
      texto: "Contribuyó al bienestar de la villa."
    });
  }

  for (const ev of eventos) {
    nuevo.diario.push({
      turno: nuevo.turno,
      fecha: new Date().toISOString(),
      titulo: ev.titulo,
      texto: ev.texto
    });
  }

  nuevo.resumenPulso = {
    moral: nuevo.moral,
    seguridad: nuevo.seguridad,
    prosperidad: nuevo.prosperidad,
    eventos: eventos
  };

  if (nuevo.moral <= 0 || nuevo.seguridad <= 0 || nuevo.prosperidad <= 0) {
    nuevo.estado = "derrota";
  }

  return nuevo;
}