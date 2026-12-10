// TODO sesión 11
import {
  obtenerPublicaciones,
  obtenerCatalogoParaTi,
  registrarUsuario,
  iniciarSesion,
  cerrarSesion,
  crearPublicacion,
  obtenerMisLikes,
  darLike,
  quitarLike,
  obtenerTematicas
} from './api.js';

export const repositorio = {
  listar: (params) => obtenerPublicaciones(params),
  catalogoCompleto: () => obtenerCatalogoParaTi(),
  obtenerPorId: async (id) => {
    const respuesta = await fetch(`https://feedlab-api.vercel.app/api/feedlab/posts/${id}`);
    if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);
    const datos = await respuesta.json();
    return datos.post ?? datos;
  },
  publicar: (datos) => crearPublicacion(datos),
  darLike: (id) => darLike(id),
  quitarLike: (id) => quitarLike(id),
  obtenerMisLikes: () => obtenerMisLikes(),
  listarTematicas: () => obtenerTematicas(),
  // Autenticación
  registrar: (datos) => registrarUsuario(datos),
  login: (email, password) => iniciarSesion(email, password),
  logout: () => cerrarSesion()
};