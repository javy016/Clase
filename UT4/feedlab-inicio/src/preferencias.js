// sesión 11:
const CLAVE_INTERESES = 'proyecto_feedlab';

export function guardarInteresesLocales(intereses) {
  try {
    localStorage.setItem(CLAVE_INTERESES, JSON.stringify(intereses));
  } catch (error) {
    console.error('No se pudo guardar en localStorage:', error);
  }
}

export function leerInteresesLocales() {
  try {
    const texto = localStorage.getItem(CLAVE_INTERESES);
    if (!texto) return [];

    const datos = JSON.parse(texto);
    if (Array.isArray(datos) && datos.every(t => typeof t === 'string')) {
      return datos;
    }
    return [];
  } catch {
    return [];
  }
}