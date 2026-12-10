// TODO sesión 8: modelo Publicacion con validación de datos de la API y validación para nueva publicación (content 3-500 caracteres, topic válido).
export class Publicacion {
  #likes;

  constructor({ id, author, content, topic, likes = 0, views = 0, publishedAt = new Date().toISOString() }) {
    if (typeof id !== 'string' || !id.trim()) {
      throw new TypeError('El id de la publicación debe ser una cadena no vacía');
    }
    if (typeof author !== 'string' || !author.trim()) {
      throw new TypeError('El autor debe ser un texto válido');
    }
    if (typeof content !== 'string' || !content.trim()) {
      throw new TypeError('El contenido no puede estar vacío');
    }
    if (typeof topic !== 'string' || !topic.trim()) {
      throw new TypeError('La temática es obligatoria');
    }
    if (!Number.isInteger(likes) || likes < 0) {
      throw new TypeError('Los likes deben ser un entero no negativo');
    }
    if (!Number.isInteger(views) || views < 0) {
      throw new TypeError('Las visualizaciones deben ser un entero no negativo');
    }
    if (typeof publishedAt !== 'string' || Number.isNaN(Date.parse(publishedAt))) {
      throw new TypeError('La fecha de publicación debe ser una cadena ISO válida');
    }

    this.id = id;
    this.author = author.trim();
    this.content = content.trim();
    this.topic = topic.trim();
    this.views = views;
    this.publishedAt = publishedAt;
    this.#likes = likes;
  }

  // Getter para lectura controlada del campo privado
  get likes() {
    return this.#likes;
  }

  darLike() {
    this.#likes++;
    return this.#likes;
  }

  quitarLike() {
    if (this.#likes > 0) this.#likes--;
    return this.#likes;
  }


  obtenerResumen() {
    return `${this.author} en [${this.topic}]: "${this.content.slice(0, 40)}..." (${this.#likes} likes)`;
  }

  static validarParaEnvio({ content, topic }, temasValidos = []) {
    const texto = typeof content === 'string' ? content.trim() : '';
    const tema = typeof topic === 'string' ? topic.trim() : '';

    if (texto.length < 3 || texto.length > 500) {
      throw new Error('El contenido debe tener entre 3 y 500 caracteres');
    }
    if (!tema) {
      throw new Error('Debes seleccionar una temática obligatoriamente');
    }
    if (temasValidos.length > 0 && !temasValidos.includes(tema)) {
      throw new Error(`La temática "${tema}" no está reconocida por el sistema`);
    }

    return { content: texto, topic: tema };
  }
}