import { API_BASE_URL } from './config.js';
import { Publicacion } from './modelos/Publicacion.js';

// TODO sesión 1
let tokenSesion = null;
let usuarioActual = null;

async function clienteHTTP(endpoint, { metodo = 'GET', cuerpo = null, requiereAuth = false } = {}) {
  if (requiereAuth && !tokenSesion) {
    throw new Error('Operación protegida: debes iniciar sesión');
  }

  const cabeceras = { Accept: 'application/json' };
  if (cuerpo) cabeceras['Content-Type'] = 'application/json';
  if (requiereAuth && tokenSesion) cabeceras['Authorization'] = `Bearer ${tokenSesion}`;

  const respuesta = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: metodo,
    headers: cabeceras,
    body: cuerpo ? JSON.stringify(cuerpo) : null
  });

  if (respuesta.status === 204) return null;

  let datos = null;
  const tipo = respuesta.headers.get('content-type') || '';
  if (tipo.includes('application/json')) {
    try { datos = await respuesta.json(); } catch { datos = null; }
  }

  if (!respuesta.ok) {
    if (respuesta.status === 401) {
      tokenSesion = null;
      usuarioActual = null;
    }
    const mensaje = datos?.error?.message || `Error HTTP ${respuesta.status}`;
    throw new Error(mensaje);
  }

  return datos;
}

export async function obtenerPublicaciones({ limit, offset, topic, search, sort } = {}) {
  try {
    const params = new URLSearchParams();
    if (limit != null) params.set('limit', limit);
    if (offset != null) params.set('offset', offset);
    if (topic) params.set('topic', topic);
    if (search) params.set('search', search);
    if (sort) params.set('sort', sort);

    const query = params.toString();
    const url = `${API_BASE_URL}/posts${query ? `?${query}` : ''}`;

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
      throw new Error(`Error HTTP: ${respuesta.status}`);
    }

    const datos = await respuesta.json();

    if (!Array.isArray(datos.posts)) {
      throw new TypeError('El contrato de la API no contiene el array posts esperado');
    }

    datos.posts = datos.posts.map(postJSON => new Publicacion(postJSON));

    return datos;
  } catch (error) {
    console.error('Fallo en la comunicación con la API:', error.message);
    throw error;
  }
}

export async function obtenerTematicas() {
  try {
    const respuesta = await fetch(`${API_BASE_URL}/topics`);
    if (!respuesta.ok) throw new Error(`Error HTTP: ${respuesta.status}`);
    const datos = await respuesta.json();
    return Array.isArray(datos) ? datos : (datos.topics || []);
  } catch (error) {
    console.error('Error al cargar temáticas:', error.message);
    return [];
  }
}

//  sesión 10
export async function obtenerCatalogoParaTi() {
  const publicacionesMap = new Map();
  let offset = 0;
  const limit = 50;
  let paginas = 0;
  let hasMore = true;

  while (hasMore && paginas < 100) {
    const datos = await obtenerPublicaciones({ limit, offset, sort: 'recent' });
    
    for (const post of datos.posts) {
      publicacionesMap.set(post.id, post);
    }

    hasMore = (typeof datos.hasMore === 'boolean'
      ? datos.hasMore
      : datos.posts.length === limit) && datos.posts.length > 0;
    offset += limit;
    paginas++;
  }

  return Array.from(publicacionesMap.values());
}

// sesión 9

export async function registrarUsuario({ displayName, email, password }) {
  return clienteHTTP('/auth/register', {
    metodo: 'POST',
    cuerpo: { displayName, email, password }
  });
}

export async function iniciarSesion(email, password) {
  const datos = await clienteHTTP('/auth/login', {
    metodo: 'POST',
    cuerpo: { email, password }
  });
  tokenSesion = datos.token;
  usuarioActual = datos.user;
  return datos.user;
}

export function cerrarSesion() {
  tokenSesion = null;
  usuarioActual = null;
}

export function obtenerUsuarioActual() {
  return usuarioActual;
}

export async function crearPublicacion({ content, topic }) {
  const datos = await clienteHTTP('/posts', {
    metodo: 'POST',
    cuerpo: { content, topic },
    requiereAuth: true
  });
  return datos.post ?? datos;
}

export async function obtenerMisLikes() {
  const datos = await clienteHTTP('/users/me/likes', { requiereAuth: true });
  return datos.postIds;
}

export async function darLike(idPost) {
  return clienteHTTP(`/posts/${idPost}/like`, { metodo: 'POST', requiereAuth: true });
}


export async function quitarLike(idPost) {
  return clienteHTTP(`/posts/${idPost}/like`, { metodo: 'DELETE', requiereAuth: true });
}