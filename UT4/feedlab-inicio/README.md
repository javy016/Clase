# FEEDLAB  
Página web de red social que permite explorar publicaciones, búsqueda, filtros, consultar estadisticas, personalizar recomendaciones e iniciar sesión, crear publicaciones y gestiones me gustas, usando a su vez una API.  

## ACCESO  
Para acceder a la página web con node abrir la carpeta y abrir la cmd en dicha ruta y usar el comando "npx serve ."  
Una vez abierto la dirección + puerto acceder al que diga en la cmd desde el navegador y podras ya navegar en dicha web.  

## Tecnologías  
1. HTML: Estructura, formularios, navegación, dialog.  
2. CSS: Diseño visual.  
3. Javascript: Lógica interfaz, peticiones, reglas de web.  
4. API: Lectura de publicaciones, temáticas, autenticación, creación de publicaciones y me gustas.  
5. LocalStorage: Guardar selección de interes.  
6. Node.js: Ejecución en pruebas  

## Estructura del proyeto  
```text
feedlab-inicio/
├── index.html                 # Estructura de la web
├── styles.css                 # Diseño
├── favicon.svg                # Icono 
├── datos-practica.json        # Ejemplos de publicaciones 
├── package.json               # Metadatos, dependencias y scripts
├── package-lock.json          # Versiones resueltas de dependencias
├── README.md                  # Documentación del proyecto
└── src/
    ├── main.js                # Coordinación general y eventos
    ├── config.js              # URL de la API
    ├── api.js                 # Comunicación HTTP y autenticación
    ├── repositorio.js         # Interfaz unificada para acceder a los datos
    ├── feed.js                # Filtrado, búsqueda y ordenación
    ├── recomendaciones.js     # Puntuación y ranking
    ├── estadisticas.js        # Cálculo de estadisticas
    ├── estado.js              # Utilidades de actualización inmutable
    ├── preferencias.js        # Persistencia de intereses
    ├── auth.js                # (No se usó)
    └── modelos/
        └── Publicacion.js     # Modelo y validación de publicaciones
```  

## Atención  
No se usa el archivo auth.js puesto que lo que se iba a realizar en dicho archivo se repartio en la practica de la demo en "main.js" y "api.js".  

## API utilizada  

URL API: `https://feedlab-api.vercel.app/api/feedlab`  

| Método | Ruta | Uso |
|---|---|---|
| GET | `/posts` | Listar y consultar publicaciones con filtros y paginación. |
| GET | `/posts/:id` | Consultar el detalle de una publicación. |
| GET | `/topics` | Consultar temáticas. |
| POST | `/auth/register` | Registrar una cuenta. |
| POST | `/auth/login` | Iniciar sesión. |
| POST | `/posts` | Crear publicación; requiere autenticación. |
| GET | `/users/me/likes` | Consultar likes del usuario; requiere autenticación. |
| POST | `/posts/:id/like` | Dar like; requiere autenticación. |
| DELETE | `/posts/:id/like` | Quitar like; requiere autenticación. |