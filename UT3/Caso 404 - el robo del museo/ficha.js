import { casos } from "./datos.js";
const parametros = new URLSearchParams(window.location.search);
const idSolicitado = parametros.get("caso");

const caso = casos.find((c) => String(c.id) === idSolicitado);
const titulo = document.querySelector("#ficha-titulo");
const suceso = document.querySelector("#ficha-suceso");

if (caso) {
  titulo.textContent = caso.titulo;
  let texto = caso.suceso;
  // Horas
  if (Array.isArray(caso.horas) && caso.horas.length > 0) {
    const formato = new Intl.DateTimeFormat("es-ES", {
      dateStyle: "short",
      timeStyle: "short",
      timeZone: "Europe/Madrid",
    });
    const horas = caso.horas.map((valor) => {
      const fecha = new Date(valor);
      return Number.isNaN(fecha.getTime())
        ? String(valor)
        : formato.format(fecha);
    });
    texto = texto + "\nHoras relevantes: " + horas.join(", ");
  }
  suceso.textContent = texto;
} else {
  titulo.textContent = "Expediente desconocido";
  
}
