import { seleccionarPublicaciones, prepararTarjetas, buscarPublicaciones, ordenarPorPopulares, ordenarPorRecientes  } from './feed.js';
import { crearPuntuador, ordenarParaTi } from './recomendaciones.js';
import { calcularEstadisticas } from './estadisticas.js';
import { actualizarPublicacionEnLista, cambiarLikeLocal } from './estado.js';
import { Publicacion } from './modelos/Publicacion.js';
import { repositorio } from './repositorio.js';
import { guardarInteresesLocales, leerInteresesLocales } from './preferencias.js';

// sesión 1
const contenedorPosts = document.querySelector('#posts');
const contenedorEstado = document.querySelector('#feed-status');

//Sesion 3:
const inputBusqueda = document.querySelector('#search');
const selectTema = document.querySelector('#topic');
let publicacionesDescargadas = [];
let interesesSeleccionados = leerInteresesLocales();
let catalogoFeedCache = null;

const predicado = () => true;

// Sesión 9
const state = {
  usuario: null,
  likedPosts: new Set()
};

const registerForm = document.querySelector('#register-form');
const loginForm = document.querySelector('#login-form');
const logoutButton = document.querySelector('#logout-button');
const userNameIndicator = document.querySelector('#user-name-indicator');
const createPostForm = document.querySelector('#create-post-form');
const createPostStatus = document.querySelector('#create-post-status');

function renderizarTarjetas(publicaciones, contenedor, { append = false } = {}) {
  const tarjetas = publicaciones.map(post => {
    const articulo = document.createElement('article');
    articulo.className = 'post-card';

    const autor = document.createElement('h3');
    autor.textContent = post.author;

    const contenido = document.createElement('p');
    contenido.textContent = post.content;

    const metadatos = document.createElement('footer');
    metadatos.textContent = `Tema: ${post.topic} · Likes: ${post.likes}`;

    const botonLike = document.createElement('button');
    botonLike.type = 'button';
    botonLike.className = `like-btn${state.likedPosts.has(String(post.id)) ? ' liked' : ''}`;
    botonLike.setAttribute('aria-label', state.likedPosts.has(String(post.id)) ? 'Quitar me gusta' : 'Me gusta');
    botonLike.textContent = state.likedPosts.has(String(post.id)) ? '♥' : '♡';
    botonLike.addEventListener('click', (e) => {
      e.stopPropagation();
      cambiarLike(post.id);
    });

    metadatos.append(' · ', botonLike);
    articulo.append(autor, contenido, metadatos);

    articulo.addEventListener('click', () => abrirDetalle(post.id));
    return articulo;
  });

  if (append) contenedor.append(...tarjetas);
  else contenedor.replaceChildren(...tarjetas);
}

function mostrarEstado(mensaje) {
  contenedorEstado.textContent = mensaje;
}

async function cargarPublicaciones() {
  mostrarEstado('Cargando publicaciones…');
  contenedorPosts.replaceChildren();

  try {
    const datos = await repositorio.listar(); 
    const publicaciones = datos.posts;
    publicacionesDescargadas = publicaciones;

    if (publicaciones.length === 0) {
      mostrarEstado('No hay publicaciones todavía.');
      return;
    }

    const seleccionadas = seleccionarPublicaciones(publicaciones, predicado);
    const tarjetas = prepararTarjetas(seleccionadas, post => ({
      id: post.id,
      author: post.author,
      content: post.content,
      topic: post.topic,
      likes: post.likes
    }));

    if (tarjetas.length === 0) {
      mostrarEstado('No hay publicaciones que coincidan con el criterio.');
      return;
    }

    renderizarTarjetas(tarjetas, contenedorPosts);
    actualizarEstadisticas(publicaciones);
    mostrarEstado('');
  } catch (error) {
    mostrarEstado(`Error al cargar publicaciones: ${error.message}`);
  }
}


// Sesion 3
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
console.log('Post 1 original sin modificar:', post1);

try {
  puntuarParaAna({ id: '4', topic: 'CSS', likes: -1 });
} catch (error) {
  console.log('TypeError capturado (likes: -1):', error instanceof TypeError, error.message);
}
try {
  puntuarParaAna(null);
} catch (error) {
  console.log('TypeError capturado (argumento nulo):', error instanceof TypeError, error.message);
}

//  sesión 4
function actualizarVistaFiltrada() {
  const texto = inputBusqueda ? inputBusqueda.value : '';
  const tema = selectTema ? selectTema.value : '';

  const filtradas = buscarPublicaciones(publicacionesDescargadas, texto, tema);

  if (filtradas.length === 0) {
    contenedorPosts.replaceChildren();
    mostrarEstado('No se encontraron publicaciones que coincidan con los criterios seleccionados');
    actualizarEstadisticas([]);
    return;
  }

  const tarjetas = prepararTarjetas(filtradas, post => ({
    id: post.id, author: post.author, content: post.content, topic: post.topic, likes: post.likes
  }));

  renderizarTarjetas(tarjetas, contenedorPosts);
  actualizarEstadisticas(filtradas);
  mostrarEstado('');
}


// sesión 5
const selectOrden = document.querySelector('#order');
const botonMostrarMas = document.querySelector('#show-more');
const limit = 12;
let offset = 0;

const dialog = document.querySelector('#post-dialog');
const dialogAuthor = document.querySelector('#dialog-author');
const dialogBody = document.querySelector('#dialog-body');
const dialogTopic = document.querySelector('#dialog-topic');
const dialogMeta = document.querySelector('#dialog-meta');
const dialogClose = document.querySelector('#dialog-close-btn');

async function cargarPagina({ reiniciar }) {
  const tema = selectTema ? selectTema.value : '';
  const search = inputBusqueda ? inputBusqueda.value.trim() : '';
  const sortSeleccionado = selectOrden ? selectOrden.value : 'recent';

  if (reiniciar) {
    offset = 0;
    publicacionesDescargadas = [];
    contenedorPosts.replaceChildren();
    mostrarEstado('Cargando publicaciones…');
  }

  try {
    let pagina = [];
    let hayMas = false;

    if (sortSeleccionado === 'popular' || sortSeleccionado === 'for-you') {
      if (!catalogoFeedCache) catalogoFeedCache = await repositorio.catalogoCompleto();
      const consulta = search.toLocaleLowerCase('es');
      let catalogoFiltrado = catalogoFeedCache.filter(post => {
        const coincideTema = !tema || String(post.topic || '').trim().toLocaleLowerCase('es') === tema.trim().toLocaleLowerCase('es');
        const coincideTexto = !consulta ||
          String(post.content || '').toLocaleLowerCase('es').includes(consulta) ||
          String(post.author || '').toLocaleLowerCase('es').includes(consulta);
        const coincideInteres = sortSeleccionado !== 'for-you' ||
          interesesSeleccionados.some(interes => interes.trim().toLocaleLowerCase('es') === String(post.topic || '').trim().toLocaleLowerCase('es'));
        return coincideTema && coincideTexto && coincideInteres;
      });

      if (sortSeleccionado === 'popular') {
        catalogoFiltrado = ordenarPorPopulares(catalogoFiltrado);
      } else {
        catalogoFiltrado = ordenarParaTi(catalogoFiltrado, interesesSeleccionados);
      }

      publicacionesDescargadas = catalogoFiltrado;
      pagina = catalogoFiltrado.slice(offset, offset + limit);
      hayMas = offset + limit < catalogoFiltrado.length;
    } else {
      const datos = await repositorio.listar({ limit, offset, topic: tema, search, sort: 'recent' });
      publicacionesDescargadas = reiniciar ? datos.posts : publicacionesDescargadas.concat(datos.posts);
      pagina = publicacionesDescargadas;
      hayMas = Boolean(datos.hasMore);
    }

    if (sortSeleccionado === 'for-you' && interesesSeleccionados.length === 0) {
      mostrarEstado('Selecciona tus temáticas en «Para ti» para personalizar este feed.');
      if (botonMostrarMas) botonMostrarMas.style.display = 'none';
      actualizarEstadisticas([]);
      return;
    }

    if (publicacionesDescargadas.length === 0) {
      mostrarEstado('No se encontraron publicaciones que coincidan con los criterios seleccionados');
      if (botonMostrarMas) botonMostrarMas.style.display = 'none';
      actualizarEstadisticas([]);
      return;
    }

    const tarjetas = prepararTarjetas(pagina, post => ({
      id: post.id, author: post.author, content: post.content, topic: post.topic, likes: post.likes
    }));

    renderizarTarjetas(tarjetas, contenedorPosts);
    actualizarEstadisticas(publicacionesDescargadas);
    mostrarEstado('');

    if (botonMostrarMas) botonMostrarMas.style.display = hayMas ? 'inline-flex' : 'none';
  } catch (error) {
    mostrarEstado(`Error al cargar publicaciones: ${error.message}`);
  }
}

inputBusqueda?.addEventListener('input', () => cargarPagina({ reiniciar: true }));
selectTema?.addEventListener('change', () => cargarPagina({ reiniciar: true }));
selectOrden?.addEventListener('change', () => cargarPagina({ reiniciar: true }));

botonMostrarMas?.addEventListener('click', () => {
  offset += limit;
  cargarPagina({ reiniciar: false });
});


cargarPagina({ reiniciar: true });

// Detalle con <dialog>
async function abrirDetalle(id) {
  try {
    const post = await repositorio.obtenerPorId(id);

    dialogAuthor.textContent = post.author;
    dialogBody.textContent = post.content;
    dialogTopic.textContent = post.topic;

    const fecha = post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('es-ES') : '';
    dialogMeta.textContent = `${fecha} · ${post.likes} likes`;

    dialog.showModal();
  } catch (error) {
    console.error('Error al cargar el detalle:', error.message);
  }
}

dialogClose?.addEventListener('click', () => dialog.close());

// sesión 6
const statsContainer = document.querySelector('#stats');

function actualizarEstadisticas(publicacionesVisibles) {
  const { totalLikes, totalVistas, mediaLikes, porTematica } = calcularEstadisticas(publicacionesVisibles);
  if (!statsContainer) return;

  const crearIndicador = (id, etiqueta, valor) => {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'stat-card';
    const nombre = document.createElement('span');
    nombre.className = 'stat-label';
    nombre.textContent = etiqueta;
    const cifra = document.createElement('strong');
    cifra.className = 'stat-value';
    cifra.id = id;
    cifra.textContent = valor;
    tarjeta.append(nombre, cifra);
    return tarjeta;
  };

  const resumen = document.createElement('div');
  resumen.className = 'stats-summary';
  resumen.append(
    crearIndicador('stat-total-posts', 'Publicaciones totales', publicacionesVisibles.length),
    crearIndicador('stat-total-likes', 'Likes totales', totalLikes),
    crearIndicador('stat-avg-likes', 'Media de likes', mediaLikes),
    crearIndicador('stat-total-views', 'Visualizaciones', totalVistas)
  );

  const bloqueTemas = document.createElement('section');
  bloqueTemas.className = 'stats-topics';
  const tituloTemas = document.createElement('h3');
  tituloTemas.textContent = 'Publicaciones por Interés';
  const lista = document.createElement('ul');
  Object.entries(porTematica).forEach(([tema, cantidad]) => {
    const item = document.createElement('li');
    const nombre = document.createElement('span');
    nombre.textContent = tema;
    const valor = document.createElement('strong');
    valor.textContent = cantidad;
    item.append(nombre, valor);
    lista.appendChild(item);
  });
  bloqueTemas.append(tituloTemas, lista);
  statsContainer.replaceChildren(resumen, bloqueTemas);
}

// sesión 7
const listaOriginal = [
  { id: '1', author: 'Ana', likes: 10 },
  { id: '2', author: 'Carlos', likes: 4 },
  { id: '3', author: 'Elena', likes: 15 }
];
const listaNueva = actualizarPublicacionEnLista(listaOriginal, '2', { likes: 5 });

console.assert(listaOriginal !== listaNueva, 'La lista nueva debe ser una referencia distinta');
console.assert(listaOriginal[1].likes === 4, 'El post original no debe mutarse');
console.assert(listaNueva[1].likes === 5, 'El post actualizado debe tener los nuevos cambios');
console.assert(listaOriginal[0] === listaNueva[0], 'Los posts no afectados conservan su referencia');

const listaConLike = cambiarLikeLocal(listaOriginal, '2');
console.assert(listaOriginal[1].likes === 4, 'El post original sigue intacto tras cambiarLikeLocal');
console.assert(listaConLike[1].likes === 5, 'cambiarLikeLocal incrementa los likes del post indicado');

// sesión 9
function mostrarPerfil() {
  if (state.usuario) {
    const nombre = state.usuario.displayName || state.usuario.name ||
      (state.usuario.email ? state.usuario.email.split('@')[0] : 'Mi cuenta');
    if (userNameIndicator) {
      userNameIndicator.textContent = nombre;
      userNameIndicator.hidden = false;
      userNameIndicator.title = `Sesión iniciada como ${nombre}`;
    }
    if (logoutButton) logoutButton.style.display = 'inline-flex';
  } else {
    if (userNameIndicator) {
      userNameIndicator.textContent = '';
      userNameIndicator.hidden = true;
      userNameIndicator.removeAttribute('title');
    }
    if (logoutButton) logoutButton.style.display = 'none';
  }
}

async function refrescarLikes() {
  if (!state.usuario) {
    state.likedPosts.clear();
    return;
  }
  try {
    const ids = await repositorio.obtenerMisLikes(); 
    state.likedPosts = new Set(ids.map(String));
  } catch (error) {
    console.error('No se pudieron cargar los likes:', error.message);
    state.likedPosts.clear();
  }
}

async function cambiarLike(idPost) {
  if (!state.usuario) {
    alert('Inicia sesión para poder tomar acciones en el Feed');
    return;
  }
  const id = String(idPost);
  const teniaLike = state.likedPosts.has(id);

  try {
    let respuesta;
    if (teniaLike) {
      respuesta = await repositorio.quitarLike(id);
      state.likedPosts.delete(id);
    } else {
      respuesta = await repositorio.darLike(id);
      state.likedPosts.add(id);
    }

    catalogoFeedCache = null;
    const postIndex = publicacionesDescargadas.findIndex(p => String(p.id) === id);
    if (postIndex !== -1 && respuesta && respuesta.likes !== undefined) {
      const postViejo = publicacionesDescargadas[postIndex];
      publicacionesDescargadas[postIndex] = new Publicacion({
        id: postViejo.id, author: postViejo.author, content: postViejo.content,
        topic: postViejo.topic, views: postViejo.views, publishedAt: postViejo.publishedAt,
        likes: respuesta.likes
      });
    }

    if (contenedorPosts && contenedorPosts.children.length > 0) {
      await cargarPagina({ reiniciar: true });
    }
    if (contenedorParaTi && contenedorParaTi.children.length > 0) await activarModoParaTi();

  } catch (error) {
    console.error('Error al alternar like:', error.message);
    if (teniaLike) state.likedPosts.add(id);
    else state.likedPosts.delete(id);
  }
}

registerForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const datos = new FormData(registerForm);
  try {
    await repositorio.registrar({
      displayName: datos.get('displayName'),
      email: datos.get('email'),
      password: datos.get('password')
    });
    alert('Registro exitoso. Ahora puedes iniciar sesión.');
    registerForm.reset();
    document.querySelector('#auth-flip-card')?.classList.remove('is-flipped');
  } catch (error) {
    alert(`Error al registrarse: ${error.message}`);
  }
});

loginForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  const datos = new FormData(loginForm);
  try {
    const user = await repositorio.login(datos.get('email'), datos.get('password'));
    state.usuario = user;
    await refrescarLikes();
    mostrarPerfil();
    loginForm.reset();
    window.feedlabShowView?.('inicio');
    await cargarPagina({ reiniciar: true });
  } catch (error) {
    alert(`Error al iniciar sesión: ${error.message}`);
  }
});

logoutButton?.addEventListener('click', () => {
  repositorio.logout();
  state.usuario = null;
  state.likedPosts.clear();
  mostrarPerfil();
  window.feedlabShowView?.('cuenta');
  cargarPagina({ reiniciar: true });
});

async function cargarTematicas() {
  const temas = await repositorio.listarTematicas(); 
  
  if (selectTema) {
    temas.forEach(tema => {
      const option = document.createElement('option');
      option.value = tema;
      option.textContent = tema;
      selectTema.appendChild(option);
    });
  }

  const selectNuevaTematica = document.querySelector('#new-post-topic');
  if (selectNuevaTematica) {
    temas.forEach(tema => {
      const option = document.createElement('option');
      option.value = tema;
      option.textContent = tema;
      selectNuevaTematica.appendChild(option);
    });
  }
}
cargarTematicas();

createPostForm?.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (createPostStatus) createPostStatus.textContent = '';

  if (!state.usuario) {
    if (createPostStatus) createPostStatus.textContent = 'Inicia sesión para publicar';
    return;
  }

  const datos = new FormData(createPostForm);
  const content = datos.get('content');
  const topic = datos.get('topic');

  try {
    const validado = Publicacion.validarParaEnvio({ content, topic });
    await repositorio.publicar(validado); 
    catalogoFeedCache = null;
    createPostForm.reset();
    if (createPostStatus) createPostStatus.textContent = 'Publicación creada';
    await cargarPagina({ reiniciar: true });
  } catch (error) {
    if (createPostStatus) createPostStatus.textContent = `Error: ${error.message}`;
  }
});
mostrarPerfil();

// Feed personalizado: solo muestra publicaciones de las temáticas seleccionadas.
const contenedorParaTi = document.querySelector('#recommendations');
const limiteRecomendaciones = 12;
let recomendacionesActuales = [];
let recomendacionesMostradas = 0;
let solicitudRecomendaciones = 0;
const botonMasRecomendaciones = document.querySelector('#recommendations-more');

function actualizarBotonRecomendaciones() {
  if (!botonMasRecomendaciones) return;
  const hayMas = recomendacionesMostradas < recomendacionesActuales.length;
  botonMasRecomendaciones.hidden = false;
  botonMasRecomendaciones.disabled = false;
  botonMasRecomendaciones.removeAttribute('aria-disabled');
  botonMasRecomendaciones.title = hayMas
    ? 'Ver las siguientes publicaciones de tus temáticas'
    : 'Comprueba si hay nuevas publicaciones de tus temáticas';
}

function mostrarSiguientesRecomendaciones() {
  const siguientes = recomendacionesActuales.slice(recomendacionesMostradas, recomendacionesMostradas + limiteRecomendaciones);
  if (siguientes.length) {
    const tarjetas = prepararTarjetas(siguientes, post => ({
      id: post.id, author: post.author, content: post.content, topic: post.topic, likes: post.likes
    }));
    renderizarTarjetas(tarjetas, contenedorParaTi, { append: recomendacionesMostradas > 0 });
    recomendacionesMostradas += siguientes.length;
  }
  actualizarBotonRecomendaciones();
}

async function cargarMasParaTi() {
  if (!botonMasRecomendaciones || botonMasRecomendaciones.disabled) return;
  if (recomendacionesMostradas < recomendacionesActuales.length) {
    mostrarSiguientesRecomendaciones();
    return;
  }

  // Si el catálogo está agotado, consultar de nuevo la API por si se han publicado entradas nuevas.
  const solicitud = solicitudRecomendaciones;
  botonMasRecomendaciones.disabled = true;
  botonMasRecomendaciones.textContent = 'Comprobando publicaciones…';
  try {
    const catalogo = await repositorio.catalogoCompleto();
    if (solicitud !== solicitudRecomendaciones) return;
    const temasElegidos = new Set(interesesSeleccionados.map(tema => tema.trim().toLocaleLowerCase('es')));
    const coincidentes = catalogo.filter(post =>
      temasElegidos.has(String(post.topic || '').trim().toLocaleLowerCase('es'))
    );
    recomendacionesActuales = ordenarParaTi(coincidentes, interesesSeleccionados);
    if (recomendacionesMostradas < recomendacionesActuales.length) {
      mostrarSiguientesRecomendaciones();
      document.querySelector('#recommendations-more-status').textContent = '';
    } else {
      document.querySelector('#recommendations-more-status').textContent =
        'No hay más publicaciones de las temáticas seleccionadas por ahora.';
    }
  } catch (error) {
    if (solicitud === solicitudRecomendaciones) {
      document.querySelector('#recommendations-more-status').textContent =
        `No se pudieron consultar más publicaciones: ${error.message}`;
    }
  } finally {
    if (solicitud === solicitudRecomendaciones) {
      botonMasRecomendaciones.textContent = 'Mostrar más publicaciones';
      actualizarBotonRecomendaciones();
    }
  }
}

botonMasRecomendaciones?.addEventListener('click', cargarMasParaTi);

async function crearSelectorIntereses() {
  const seccionParaTi = document.querySelector('#para-ti');
  if (!seccionParaTi || document.querySelector('#selector-intereses')) return;

  const interesesDisponibles = await repositorio.listarTematicas();
  const bloque = document.createElement('div');
  bloque.className = 'interest-filter';
  bloque.id = 'selector-intereses';

  const encabezado = document.createElement('div');
  encabezado.className = 'interest-filter-heading';
  const titulo = document.createElement('h3');
  titulo.textContent = 'Filtra por tus intereses';
  const ayuda = document.createElement('p');
  encabezado.append(titulo, ayuda);

  const opciones = document.createElement('div');
  opciones.className = 'interest-options';

  const actualizarBotones = () => {
    opciones.querySelectorAll('button[data-topic]').forEach(btn => {
      const seleccionado = interesesSeleccionados.includes(btn.dataset.topic);
      btn.classList.toggle('selected', seleccionado);
      btn.setAttribute('aria-pressed', String(seleccionado));
    });
  };

  interesesDisponibles.forEach(tema => {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'interest-chip';
    boton.dataset.topic = tema;
    boton.textContent = tema;
    boton.addEventListener('click', () => {
      if (interesesSeleccionados.includes(tema)) {
        interesesSeleccionados = interesesSeleccionados.filter(interes => interes !== tema);
      } else {
        interesesSeleccionados = [...interesesSeleccionados, tema];
      }
      guardarInteresesLocales(interesesSeleccionados);
      actualizarBotones();
      activarModoParaTi();
      if (selectOrden?.value === 'for-you') cargarPagina({ reiniciar: true });
    });
    opciones.appendChild(boton);
  });

  bloque.append(encabezado, opciones);
  seccionParaTi.insertBefore(bloque, contenedorParaTi);
  actualizarBotones();
}

async function activarModoParaTi() {
  if (!contenedorParaTi) return;
  const solicitud = ++solicitudRecomendaciones;
  recomendacionesMostradas = 0;
  recomendacionesActuales = [];
  actualizarBotonRecomendaciones();
  contenedorParaTi.replaceChildren();
  const estadoMas = document.querySelector('#recommendations-more-status');
  if (estadoMas) estadoMas.textContent = '';

  if (interesesSeleccionados.length === 0) {
    const aviso = document.createElement('p');
    aviso.className = 'recommendations-empty';
    aviso.textContent = 'Selecciona al menos una temática para ver publicaciones recomendadas.';
    contenedorParaTi.appendChild(aviso);
    recomendacionesActuales = [];
    return;
  }

  const avisoCarga = document.createElement('p');
  avisoCarga.className = 'recommendations-empty';
  avisoCarga.textContent = 'Buscando publicaciones de tus temáticas…';
  contenedorParaTi.appendChild(avisoCarga);

  try {
    const catalogo = await repositorio.catalogoCompleto();
    if (solicitud !== solicitudRecomendaciones) return;
    const temasElegidos = new Set(interesesSeleccionados.map(tema => tema.trim().toLocaleLowerCase('es')));
    const coincidentes = catalogo.filter(post =>
      temasElegidos.has(String(post.topic || '').trim().toLocaleLowerCase('es'))
    );
    recomendacionesActuales = ordenarParaTi(coincidentes, interesesSeleccionados);

    if (recomendacionesActuales.length === 0) {
      const vacio = document.createElement('p');
      vacio.className = 'recommendations-empty';
      vacio.textContent = 'Todavía no hay publicaciones en las temáticas que has seleccionado.';
      contenedorParaTi.replaceChildren(vacio);
      return;
    }

    mostrarSiguientesRecomendaciones();
  } catch (error) {
    if (solicitud !== solicitudRecomendaciones) return;
    const fallo = document.createElement('p');
    fallo.className = 'recommendations-empty';
    fallo.textContent = `No se pudieron cargar las recomendaciones: ${error.message}`;
    contenedorParaTi.replaceChildren(fallo);
  }
}

crearSelectorIntereses().then(activarModoParaTi).catch(error => {
  if (contenedorParaTi) contenedorParaTi.textContent = `No se pudieron cargar las temáticas: ${error.message}`;
});
