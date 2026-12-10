// TODO sesión 7

export function actualizarPublicacionEnLista(lista, id, cambios) {
  return lista.map(post => {
    if (post.id !== id) {
      return post; 
    }
    return { ...post, ...cambios }; 
  });
}

export function cambiarLikeLocal(lista, idPost) {
  return lista.map(post => {
    if (post.id !== idPost) {
      return post;
    }
    return { ...post, likes: post.likes + 1 };
  });
}