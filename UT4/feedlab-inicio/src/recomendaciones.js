// sesión 3
export function puntuarPublicacion(publicacion,intereses){
 if (
    !publicacion ||
    typeof publicacion !== 'object' ||
    !Number.isInteger(publicacion.likes) ||
    publicacion.likes < 0 ||
    !Array.isArray(intereses)
  ) {
    throw new TypeError('Datos inválidos');
}
 // 25 puntos si la temática coincide con los intereses
  const puntosTema = intereses.includes(publicacion.topic) ? 25 : 0;
  // Hasta 20 puntos adicionales por likes
  const puntosLikes = Math.min(publicacion.likes, 20);

  return puntosTema + puntosLikes;
}
export function crearPuntuador(intereses){
  if (!Array.isArray(intereses)) {
    throw new TypeError('intereses debe ser un array');
  }

  // Guarda una copia inmutable de los intereses
  const interesesUsuario = [...intereses];

  return function(publicacion) {
    return puntuarPublicacion(publicacion, interesesUsuario);
  };
}

// Ejemplo de uso 
const puntuarParaAna = crearPuntuador(['JavaScript']);
const puntuarParaCarlos = crearPuntuador(['Videojuegos']);

const post1 = { id: '1', topic: 'JavaScript', likes: 5 };
const post2 = { id: '2', topic: 'Videojuegos', likes: 12 };
const post3 = { id: '3', topic: 'JavaScript', likes: 25 };

console.log('Post 1 para Ana:', puntuarParaAna(post1));       
console.log('Post 1 para Carlos:', puntuarParaCarlos(post1)); 

console.log('Post 2 para Ana:', puntuarParaAna(post2));       
console.log('Post 2 para Carlos:', puntuarParaCarlos(post2));

console.log('Post 3 para Ana:', puntuarParaAna(post3));       
console.log('Post 3 para Carlos:', puntuarParaCarlos(post3)); 
// sesión 10 
export function ordenarParaTi(lista, intereses) {
  const puntuar = crearPuntuador(intereses);

  return [...lista].sort((a, b) => {
    const diferencia = puntuar(b) - puntuar(a); 

    if (diferencia !== 0) {
      return diferencia;
    }

    return a.id.localeCompare(b.id);
  });
}


