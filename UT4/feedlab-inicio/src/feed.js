// sesión 2

export function seleccionarPublicaciones(posts, predicado) {
  return posts.filter(predicado);
}

export function prepararTarjetas(posts, transformadora) {
  return posts.map(transformadora);
}
// sesión 4

function normalizar(texto= '') {
  return texto.trim().toLocaleLowerCase('es');
}

export function buscarPublicaciones(lista, consultaTexto='', temaSeleccionado='') {
  const query = normalizar(consultaTexto);

  return lista.filter(post => {
    const coincideTema = !temaSeleccionado || post.topic === temaSeleccionado;
    const coincideTexto = !query ||
      normalizar(post.content).includes(query) ||
      normalizar(post.author).includes(query);
    return coincideTema && coincideTexto;
  });
}


// sesión 5
export function ordenarPorRecientes(lista) {
  return [...lista].sort((a, b) => {
    const tiempoA = Date.parse(a.publishedAt);
    const tiempoB = Date.parse(b.publishedAt);
    const diferencia = tiempoB - tiempoA;
    if (diferencia !== 0) return diferencia;
    return String(a.id).localeCompare(String(b.id));
  });
}

export function ordenarPorPopulares(lista) {
  return [...lista].sort((a, b) => {
    const diferencia = Number(b.likes || 0) - Number(a.likes || 0);
    if (diferencia !== 0) return diferencia;
    return String(a.id).localeCompare(String(b.id));
  });
}