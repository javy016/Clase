// TODO sesión 6
export function calcularEstadisticas(lista) {
  if (lista.length === 0) {
    return { totalLikes: 0, totalVistas: 0, mediaLikes: 0, porTematica: {} };
  }

  const resumen = lista.reduce((acc, post) => {
    acc.totalLikes += post.likes;
    acc.totalVistas += post.views;
    acc.porTematica[post.topic] = (acc.porTematica[post.topic] || 0) + 1;
    return acc;
  }, { totalLikes: 0, totalVistas: 0, porTematica: {} });

  return {
    totalLikes: resumen.totalLikes,
    totalVistas: resumen.totalVistas,
    mediaLikes: Number((resumen.totalLikes / lista.length).toFixed(1)),
    porTematica: resumen.porTematica
  };
}