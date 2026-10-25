import { cargarEstado, guardarEstado } from "./almacenamiento.js";
import { mapaCasos, acusar, siguienteCaso, investigar } from "./reglas.js";

let estado = cargarEstado();
const numCaso = document.querySelector("#numero-caso");
const titulo = document.querySelector("#caso-titulo");
const introduccion = document.querySelector("#caso-intro");
const visitas = document.querySelector("#visitas");
const pistasContador = document.querySelector("#pistas-contador");
const pistas = document.querySelector("#pistas");
const resultado = document.querySelector("#resultado");
const sospechar = document.querySelector("#acusar");
const bSiguiente = document.querySelector("#siguiente");
const barraProgreso = document.querySelector("#progreso-casos");
const bAvisar = document.querySelector("#resultado");
const botonLugar = document.querySelectorAll("[data-lugar]");

function actualizarPantalla() {
  const casoActual = mapaCasos.get(estado.caso);

  numCaso.textContent = `Expediente ${estado.turno + 1} de 10`;
  titulo.textContent = casoActual.titulo;

  let textoIntro = casoActual.suceso;
  if (casoActual.horas && casoActual.horas.length > 0) {
    const formatear = new Intl.DateTimeFormat("es-ES", {
      timeStyle: "short",
      dateStyle: "short",
    });
    const horasFormateadas = casoActual.horas
      .map((h) => formatear.format(new Date(h)))
      .join(", ");
    textoIntro = textoIntro + ` \n(Horas relevantes: ${horasFormateadas})`;
  }
  introduccion.textContent = textoIntro;

  visitas.textContent = estado.visitasRestantes;

  barraProgreso.innerHTML = "";
  for (let i = 0; i < 10; i++) {
    const li = document.createElement("li");
    li.textContent = i + 1;
    if (i === estado.turno) li.className = "actual";
    if (i < estado.turno) li.className = "resuelto";
    barraProgreso.appendChild(li);
  }

  pistas.innerHTML = "";
  if (estado.pistasDescubiertas.length === 0) {
    pistas.innerHTML =
      '<li class="sin-pistas">Todavía no hay pistas anotadas. <br> Selecciona un lugar para empezar.</li>';
  } else {
    for (const pista of estado.pistasDescubiertas) {
      const li = document.createElement("li");
      li.textContent = pista;
      pistas.appendChild(li);
    }
  }

  const totalPistas = Object.values(casoActual.pistas).flat().length;
  pistasContador.textContent = `${estado.pistasDescubiertas.length} de ${totalPistas} pistas`;

  botonLugar.forEach((boton) => {
    const nombreLugar = boton.dataset.lugar;
    boton.disabled =
      estado.estado !== "enCurso" ||
      estado.visitasRestantes <= 0 ||
      estado.lugaresVisitados.includes(nombreLugar);
  });

  if (estado.estado === "victoria") {
    resultado.textContent = `Acertaste. ${casoActual.solucion.sospechoso} usó ${casoActual.solucion.metodo}.`;
    resultado.className = "exito";
    bSiguiente.hidden = false;
    sospechar.disabled = true;
  } else if (estado.estado === "derrota") {
    resultado.textContent = `Fallaste. La solución es ${casoActual.solucion.sospechoso} con ${casoActual.solucion.metodo}.`;
    resultado.className = "";
    bSiguiente.hidden = false;
    sospechar.disabled = true;
  } else {
    resultado.textContent = "Reune pistas antes de acusar al sospechoso.";
    resultado.className = "";
    bSiguiente.hidden = true;
    sospechar.disabled = false;

    const seleccionarSospechoso = document.querySelector("#sospechoso");
    const seleccionarMetodo = document.querySelector("#metodo");
    if (seleccionarSospechoso && seleccionarMetodo && !estado.acusacion) {
      seleccionarSospechoso.selectedIndex = 0;
      seleccionarMetodo.selectedIndex = 0;
    }
  }
}

botonLugar.forEach((boton) => {
  boton.addEventListener("click", () => {
    const nombreLugar = boton.dataset.lugar;
    const respuesta = investigar(estado, nombreLugar);
    if (respuesta.mensaje) {
      bAvisar.textContent = respuesta.mensaje;
      return;
    }
    bAvisar.textContent = "";
    estado = respuesta.estado;
    guardarEstado(estado);
    actualizarPantalla();
  });
});

sospechar.addEventListener("click", () => {
  const sospechoso = document.querySelector("#sospechoso").value;
  const metodo = document.querySelector("#metodo").value;

  if (!sospechoso || !metodo) {
    bAvisar.textContent = "Selecciona sospechoso y método.";
    return;
  }

  bAvisar.textContent = "";
  const respuesta = acusar(estado, sospechoso, metodo);
  estado = respuesta.estado;
  guardarEstado(estado);
  actualizarPantalla();
});

bSiguiente.addEventListener("click", () => {
  estado = siguienteCaso(estado);
  guardarEstado(estado);

  const seleccionarSospechoso = document.querySelector("#sospechoso");
  const seleccionarMetodo = document.querySelector("#metodo");
  if (seleccionarSospechoso && seleccionarMetodo) {
    seleccionarSospechoso.selectedIndex = 0;
    seleccionarMetodo.selectedIndex = 0;
  }

  actualizarPantalla();
});

document.querySelector("#expediente").addEventListener("click", () => {
  const casoActual = mapaCasos.get(estado.caso);

  console.log("Caso guardado en estado:", estado.caso);
  console.log("Caso encontrado:", casoActual);

  const url = new URL("/ficha", window.location.origin);
  url.searchParams.set("caso", casoActual.id);
  console.log("URL de la ficha:", url.href);

  const ventana = window.open(url.href, "ficha", "width=630,height=650");
});

actualizarPantalla();
