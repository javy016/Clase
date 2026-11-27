document.addEventListener("DOMContentLoaded", async () => {
  const pantallaInicio = document.querySelector("#pantalla-inicio");
  const pantallaJuego = document.querySelector("#juego");

  const btnNuevaInicio = document.querySelector("#btn-nueva-inicio");
  const btnContinuarInicio = document.querySelector("#btn-continuar-inicio");
  const btnVolverInicio = document.querySelector("#btn-volver-inicio");
  const btnFinalNueva = document.querySelector("#btn-final-nueva");
  const btnFinalInicio = document.querySelector("#btn-final-inicio");
  const btnFinalDiario = document.querySelector("#btn-ver-diario-final");

  const modalInicio = document.querySelector("#modal-inicio-nueva");
  const btnConfirmarInicio = document.querySelector("#btn-confirmar-inicio");
  const btnCancelarInicio = document.querySelector("#btn-cancelar-inicio");

  let estado = null;

  const pestañas = document.querySelectorAll(".tab-btn");
  const vistas = {
    puerta: document.querySelector("#vista-puerta"),
    habitantes: document.querySelector("#vista-habitantes"),
    relaciones: document.querySelector("#vista-relaciones"),
    diario: document.querySelector("#vista-diario"),
    final: document.querySelector("#vista-final")
  };

  try {
    await cargarCatalogo();
  } catch (error) {
    console.error(error);
    const aviso = document.querySelector("#aviso");
    if (aviso) aviso.textContent = "Error al cargar el catálogo: " + error.message;
    return;
  }

  const guardada = cargarPartida();
  if (guardada === null) {
    btnContinuarInicio.style.display = "none";
  }

  btnNuevaInicio.addEventListener("click", (e) => {
    e.preventDefault();
    const g = cargarPartida();
    if (g !== null && g.estado === "enCurso") {
      modalInicio.classList.remove("oculto");
    } else {
      borrarPartida();
      pantallaInicio.classList.add("oculto");
      pantallaJuego.classList.remove("oculto");
      iniciarJuego("nueva");
    }
  });

  if (btnConfirmarInicio) {
    btnConfirmarInicio.addEventListener("click", () => {
      modalInicio.classList.add("oculto");
      borrarPartida();
      pantallaInicio.classList.add("oculto");
      pantallaJuego.classList.remove("oculto");
      iniciarJuego("nueva");
    });
  }

  if (btnCancelarInicio) {
    btnCancelarInicio.addEventListener("click", () => {
      modalInicio.classList.add("oculto");
      pantallaInicio.classList.add("oculto");
      pantallaJuego.classList.remove("oculto");
      iniciarJuego("continuar");
    });
  }

  btnContinuarInicio.addEventListener("click", (e) => {
    e.preventDefault();
    pantallaInicio.classList.add("oculto");
    pantallaJuego.classList.remove("oculto");
    iniciarJuego("continuar");
  });

  btnVolverInicio.addEventListener("click", (e) => {
    e.preventDefault();
    pantallaJuego.classList.add("oculto");
    pantallaInicio.classList.remove("oculto");
  });

  btnFinalNueva.addEventListener("click", (e) => {
    e.preventDefault();
    borrarPartida();
    iniciarJuego("nueva");
  });

  btnFinalInicio.addEventListener("click", (e) => {
    e.preventDefault();
    pantallaJuego.classList.add("oculto");
    pantallaInicio.classList.remove("oculto");
  });

  if (btnFinalDiario) {
    btnFinalDiario.addEventListener("click", (e) => {
      e.preventDefault();
      vistas.final.classList.add("oculto");
      cambiarPestana("diario");
    });
  }

  function iniciarJuego(accion) {
    if (accion === "nueva") {
      estado = crearEstadoInicial(barajar());
      guardarPartida(estado);
    } else {
      const g = cargarPartida();
      if (g !== null && g.estado === "enCurso") {
        estado = g;
      } else {
        estado = crearEstadoInicial(barajar());
        guardarPartida(estado);
      }
    }
    mostrarPuerta();
  }

  function cambiarPestana(nombre) {
    if (!vistas[nombre]) return;
    pestañas.forEach(btn => btn.classList.remove("activo"));
    const tabBtn = document.querySelector(`#tab-${nombre}`);
    if (tabBtn) tabBtn.classList.add("activo");

    Object.values(vistas).forEach(v => v.classList.add("oculto"));
    vistas[nombre].classList.remove("oculto");
  }

  document.querySelector("#tab-puerta").addEventListener("click", () => {
    mostrarPuerta();
    cambiarPestana("puerta");
  });
  document.querySelector("#tab-habitantes").addEventListener("click", () => {
    procesarHabitantes();
    cambiarPestana("habitantes");
  });
  document.querySelector("#tab-relaciones").addEventListener("click", () => {
    procesarRelaciones();
    cambiarPestana("relaciones");
  });
  document.querySelector("#tab-diario").addEventListener("click", () => {
    procesarDiario();
    cambiarPestana("diario");
  });

  function mostrarPuerta() {
    if (!estado) return;

    const params = new URLSearchParams(window.location.search);
    const solicitado = params.get("visitante");
    if (solicitado && window.idsValidos && window.idsValidos.has(solicitado)) {
      if (estado.visitantes.includes(solicitado)) {
        const idx = estado.visitantes.indexOf(solicitado);
        const tmp = estado.visitantes[estado.turno];
        estado.visitantes[estado.turno] = estado.visitantes[idx];
        estado.visitantes[idx] = tmp;
      }
    }

    if (estado.estado !== "enCurso" || estado.turno >= 20) {
      mostrarFinal();
      return;
    }

    cambiarPestana("puerta");

    const turnoVisual = estado.turno + 1;
    document.querySelector("#turno-header").textContent = turnoVisual;

    const visitanteId = estado.visitantes[estado.turno];
    const visitante = obtenerVisitantePorId(visitanteId);

    if (visitante) {
      const ficha = document.querySelector("#ficha");
      ficha.textContent = "";

      const retrato = document.createElement("img");
      retrato.src = "assets/faces/" + visitante.retrato;
      retrato.alt = "Retrato de " + visitante.nombre;
      ficha.append(retrato);

      const nombre = document.createElement("h2");
      nombre.textContent = visitante.nombre;
      ficha.append(nombre);

      const datos = document.createElement("p");
      datos.textContent = visitante.oficio + " · " + visitante.procedencia;
      ficha.append(datos);

      const historia = document.createElement("p");
      historia.textContent = "«" + visitante.historia + "»";
      ficha.append(historia);

      const pistasDiv = document.querySelector("#contenido-pistas");
      pistasDiv.textContent = "";

      const pista1 = document.createElement("p");
      pista1.textContent = "Pista conocida: " + visitante.pistaInicial;
      pistasDiv.append(pista1);

      if (estado.interrogados.includes(visitanteId)) {
        const pista2 = document.createElement("p");
        pista2.textContent =
          "Pista tras el interrogatorio: " + visitante.pistaInterrogatorio;
        pista2.style.backgroundColor = "#d4ebd5";
        pista2.style.borderLeft = "3px solid green";
        pista2.style.padding = "0.5rem";
        pistasDiv.append(pista2);
        document.querySelector("#interrogar").disabled = true;
      } else {
        document.querySelector("#interrogar").disabled = false;
      }
    }

    document.querySelector("#moral").textContent = estado.moral;
    document.querySelector("#seguridad").textContent = estado.seguridad;
    document.querySelector("#prosperidad").textContent = estado.prosperidad;

    const baseHab = (window.estadoInicial && window.estadoInicial.habitantesIniciales) || 8;
    document.querySelector("#header-habitantes").textContent =
      baseHab + estado.poblacion.length;

    document.querySelector("#barra-moral").style.width = estado.moral + "%";
    document.querySelector("#barra-seguridad").style.width = estado.seguridad + "%";
    document.querySelector("#barra-prosperidad").style.width = estado.prosperidad + "%";

    const cTotales = document.querySelector("#circulos-totales");
    cTotales.textContent = "";
    for (let i = 1; i <= 20; i++) {
      const div = document.createElement("div");
      div.className = "circulo " + (i <= turnoVisual ? "completado" : "");
      cTotales.append(div);
    }

    const cPulso = document.querySelector("#circulos-pulso");
    cPulso.textContent = "";
    const turnoEnPulso = ((turnoVisual - 1) % 4) + 1;
    const restantes = 4 - ((turnoVisual - 1) % 4);
    document.querySelector("#etiqueta-turno-pulso").textContent =
      "Turno " + turnoVisual + " / 20";
    document.querySelector("#texto-pulso").textContent =
      "Quedan " + (restantes === 4 ? 4 : restantes) +
      " decisiones para el siguiente pulso.";
    for (let i = 1; i <= 4; i++) {
      const div = document.createElement("div");
      div.className = "circulo " +
        (i <= turnoEnPulso ? "completado verde" : "");
      cPulso.append(div);
    }

    const listaResidentes = document.querySelector("#listaResidentesidentes");
    listaResidentes.textContent = "";
    for (let i = 0; i < estado.poblacion.length; i++) {
      const residenteId = estado.poblacion[i];
      const residente = obtenerVisitantePorId(residenteId);
      if (residente !== null) {
        const elemento = document.createElement("li");
        elemento.textContent = residente.nombre + " (" + residente.oficio + ")";
        listaResidentes.append(elemento);
      }
    }
  }

  function abrirDecision(visitante, paso) {
    const modal = document.querySelector("#modal-decision");
    modal.classList.remove("oculto");

    const etiqueta = document.querySelector("#decision-etiqueta");
    const retrato = document.querySelector("#decision-retrato");
    const divEf = document.querySelector("#decision-efectos");

    retrato.style.display = "block";
    divEf.textContent = "";

    if (paso) {
      etiqueta.textContent = "DECISIÓN TOMADA";
      etiqueta.style.backgroundColor = "#dcfce7";
      etiqueta.style.color = "#166534";
      document.querySelector("#decision-titulo").textContent =
        "¡" + visitante.nombre + " ha entrado en Valdoria!";
      document.querySelector("#decision-texto").textContent =
        "Sus habilidades podrán beneficiar a la villa. Solo el tiempo revelará sus verdaderas intenciones.";
    } else {
      etiqueta.textContent = "DECISIÓN TOMADA";
      etiqueta.style.backgroundColor = "#fee2e2";
      etiqueta.style.color = "#991b1b";
      document.querySelector("#decision-titulo").textContent =
        "Has rechazado a " + visitante.nombre;
      document.querySelector("#decision-texto").textContent =
        "Ha tenido que marcharse. Quizás sus habilidades no encajaban en la villa.";
    }

    retrato.src = "assets/faces/" + visitante.retrato;

    const efecto = paso ? visitante.efectoEntrada : visitante.efectoRechazo;
    if (efecto.moral !== 0) {
      const span = document.createElement("span");
      span.className = "efecto-badge " + (efecto.moral > 0 ? "positivo" : "negativo");
      span.textContent = "Moral " + efecto.moral;
      divEf.append(span);
    }
    if (efecto.seguridad !== 0) {
      const span = document.createElement("span");
      span.className = "efecto-badge " + (efecto.seguridad > 0 ? "positivo" : "negativo");
      span.textContent = "Seguridad " + efecto.seguridad;
      divEf.append(span);
    }
    if (efecto.prosperidad !== 0) {
      const span = document.createElement("span");
      span.className = "efecto-badge " + (efecto.prosperidad > 0 ? "positivo" : "negativo");
      span.textContent = "Prosperidad " + efecto.prosperidad;
      divEf.append(span);
    }

    const btnCont = document.querySelector("#btn-continuar-decision");
    btnCont.textContent = "Siguiente aldeano →";
  }

  document.querySelector("#interrogar").addEventListener("click", () => {
    const vId = estado.visitantes[estado.turno];
    const salida = interrogar(estado, vId);
    if (salida.error !== null) {
      document.querySelector("#aviso").textContent = salida.error;
      return;
    }
    estado = salida.estado;
    if (!guardarPartida(estado)) {
      document.querySelector("#aviso").textContent =
        "No se pudo guardar la partida; los cambios podrían perderse al recargar.";
    }
    mostrarPuerta();
  });

  document.querySelector("#pasar").addEventListener("click", () => {
    const v = obtenerVisitantePorId(estado.visitantes[estado.turno]);
    const salida = dejarPasar(estado, v);
    if (salida.error !== null) {
      document.querySelector("#aviso").textContent = salida.error;
      return;
    }
    estado = salida.estado;
    if (!guardarPartida(estado)) {
      document.querySelector("#aviso").textContent =
        "No se pudo guardar la partida; los cambios podrían perderse al recargar.";
    }
    abrirDecision(v, true);
  });

  document.querySelector("#rechazar").addEventListener("click", () => {
    const v = obtenerVisitantePorId(estado.visitantes[estado.turno]);
    const salida = rechazar(estado, v);
    if (salida.error !== null) {
      document.querySelector("#aviso").textContent = salida.error;
      return;
    }
    estado = salida.estado;
    if (!guardarPartida(estado)) {
      document.querySelector("#aviso").textContent =
        "No se pudo guardar la partida; los cambios podrían perderse al recargar.";
    }
    abrirDecision(v, false);
  });

  document.querySelector("#btn-continuar-decision").addEventListener("click", () => {
    const turnoActual = estado.turno;
    document.querySelector("#modal-decision").classList.add("oculto");

    if (turnoActual >= 20) {
      if (estado.moral <= 0 || estado.seguridad <= 0 || estado.prosperidad <= 0) {
        estado.estado = "derrota";
      } else {
        estado.estado = "victoria";
      }
      guardarPartida(estado);
      mostrarFinal();
      return;
    }

    if (esTurnoDePulso(turnoActual)) {
      estado = aplicarPulso(estado);
      if (estado.estado !== "enCurso") {
        guardarPartida(estado);
        mostrarFinal();
        return;
      }
      guardarPartida(estado);
      mostrarModalPulso(turnoActual);
      return;
    }

    mostrarPuerta();
  });

  function mostrarModalPulso(turnoVisual) {
    const modal = document.querySelector("#modal-pulso");
    modal.classList.remove("oculto");

    document.querySelector("#pulso-titulo").textContent =
      "Han pasado 4 turnos (Turno " + turnoVisual + ")";
    document.querySelector("#pulso-texto").textContent =
      "Esto es lo que ha ocurrido tras las murallas:";

    const lista = document.querySelector("#pulso-acontecimientos");
    lista.textContent = "";

    const eventos = (estado.resumenPulso && estado.resumenPulso.eventos) || [];

    if (eventos.length === 0) {
      const item = document.createElement("li");
      item.textContent = "No hubo acontecimientos destacados.";
      lista.append(item);
    } else {
      for (const ev of eventos) {
        const item = document.createElement("li");
        item.style.padding = "0.6rem 0";
        item.style.borderBottom = "1px dashed #e5e7eb";
        const titulo = document.createElement("strong");
        titulo.textContent = ev.titulo;
        item.append(titulo);
        const desc = document.createElement("p");
        desc.style.margin = "0.2rem 0 0 0";
        desc.style.fontSize = "0.85rem";
        desc.style.color = "#6b7280";
        desc.textContent = ev.texto;
        item.append(desc);
        lista.append(item);
      }
    }

    const balance = document.querySelector("#pulso-balance");
    balance.textContent =
      "Moral: " + estado.moral +
      " / Seguridad: " + estado.seguridad +
      " / Prosperidad: " + estado.prosperidad;
  }

  document.querySelector("#btn-continuar-pulso").addEventListener("click", () => {
    document.querySelector("#modal-pulso").classList.add("oculto");

    if (estado.estado !== "enCurso" || estado.turno >= 20) {
      if (estado.estado === "enCurso") {
        estado.estado = "victoria";
        guardarPartida(estado);
      }
      mostrarFinal();
      return;
    }
    mostrarPuerta();
  });

  function procesarHabitantes() {
    const cont = document.querySelector("#contenedor-habitantes");
    cont.textContent = "";
    for (let i = 0; i < estado.poblacion.length; i++) {
      const r = obtenerVisitantePorId(estado.poblacion[i]);
      if (r !== null) {
        const div = document.createElement("div");
        div.className = "panel-ficha";
        const img = document.createElement("img");
        img.src = "assets/faces/" + r.retrato;
        div.append(img);
        const h2 = document.createElement("h2");
        h2.textContent = r.nombre;
        div.append(h2);
        const p = document.createElement("p");
        p.textContent = r.oficio;
        div.append(p);
        cont.append(div);
      }
    }
  }

  function procesarRelaciones() {
    const listaA = document.querySelector("#lista-amistades");
    const listaR = document.querySelector("#lista-rivalidades");
    listaA.textContent = "";
    listaR.textContent = "";
    const liA = document.createElement("li");
    liA.textContent = "No hay amistades registradas.";
    listaA.append(liA);
    const liR = document.createElement("li");
    liR.textContent = "No hay rivalidades registradas.";
    listaR.append(liR);
  }

  function procesarDiario() {
    const lista = document.querySelector("#lista-diario");
    lista.textContent = "";
    document.querySelector("#diario-contador").textContent =
      estado.diario.length + " acontecimientos";

    for (const e of estado.diario) {
      const item = document.createElement("li");
      item.className = "acontecimiento";

      const meta = document.createElement("small");
      meta.style.display = "block";
      meta.style.color = "#9ca3af";
      meta.style.fontSize = "0.75rem";
      meta.textContent = "Turno " + e.turno + " · " +
        (e.fecha ? formatearFecha(e.fecha) : "sin fecha");
      item.append(meta);

      const titulo = document.createElement("strong");
      titulo.textContent = e.titulo;
      item.append(titulo);

      const texto = document.createElement("p");
      texto.textContent = e.texto;
      item.append(texto);

      lista.append(item);
    }
  }

  function mostrarFinal() {
    vistas.puerta.classList.add("oculto");
    vistas.habitantes.classList.add("oculto");
    vistas.relaciones.classList.add("oculto");
    vistas.diario.classList.add("oculto");
    vistas.final.classList.remove("oculto");

    document.querySelector("#final-turno").textContent = estado.turno;
    document.querySelector("#final-moral").textContent = estado.moral;
    document.querySelector("#final-seguridad").textContent = estado.seguridad;
    document.querySelector("#final-prosperidad").textContent = estado.prosperidad;

    const baseHab = (window.estadoInicial && window.estadoInicial.habitantesIniciales) || 8;
    document.querySelector("#final-admitidos").textContent =
      baseHab + estado.poblacion.length;

    document.querySelector("#final-barra-moral").style.width = estado.moral + "%";
    document.querySelector("#final-barra-seguridad").style.width = estado.seguridad + "%";
    document.querySelector("#final-barra-prosperidad").style.width = estado.prosperidad + "%";

    const badge = document.querySelector("#final-badge");
    if (badge) {
      if (estado.estado === "victoria") {
        badge.textContent = "Villa próspera";
        badge.style.background = "#dcfce7";
        badge.style.color = "#166534";
        badge.style.borderColor = "#86efac";
      } else {
        badge.textContent = "Villa colapsada";
        badge.style.background = "#fee2e2";
        badge.style.color = "#991b1b";
        badge.style.borderColor = "#fca5a5";
      }
    }

    const lista = document.querySelector("#final-lista-residentes");
    lista.textContent = "";
    for (let i = 0; i < estado.poblacion.length; i++) {
      const r = obtenerVisitantePorId(estado.poblacion[i]);
      if (r !== null) {
        const li = document.createElement("li");
        li.className = "fila-residente";
        const img = document.createElement("img");
        img.src = "assets/faces/" + r.retrato;
        li.append(img);
        const nombre = document.createElement("span");
        nombre.textContent = r.nombre;
        li.append(nombre);
        const badgeAd = document.createElement("span");
        badgeAd.className = "badge-admitido";
        badgeAd.textContent = "Admitido";
        li.append(badgeAd);
        const intencion = document.createElement("span");
        intencion.className = "intencion";
        intencion.textContent = r.intencionReal;
        li.append(intencion);
        lista.append(li);
      }
    }
  }
});