# El Guardián de Valdoria  
El jugador recibe 20 visitantes, puede interrogarlos y decidir si los admite o rechaza, y debe mantener la moral, seguridad y prosperidad de la villa.  

## Cómo ejecutar  
1. Descomprime la carpeta del proyecto.  
2. Abre una terminal en la carpeta `Guardian de Vadoria`.  
3. Realiza el siguiente comando:  
   ``` bash
   npx serve .
   ```
4. Abre en el navegador y usa el enlace que te da que normalmente sera `http://localhost:3000`.  
5. Pulsa partida para empezar o continuar partida para recuperar una partida guardada.  

## Estructura  
- `index.html`: estructura de las pantallas, pestañas, ficha de visitante y modals.  
- `estilos.css`: diseño, componentes y  responsive.  
- `datos-valdoria.json`: catálogo de visitantes, estadísticas iniciales y reglas.  
- `js/datos.js`: carga y validación del catálogo, búsqueda de perfiles y selección de 20 visitantes.  
- `js/reglas.js`: estado de partida, decisiones, interrogatorios, pulsos, mantenimiento y trabajos.  
- `js/almacenamiento.js`: validación y persistencia de la partida en localStorage.  
- `js/app.js`: eventos, navegación de vistas y actualización de interfaz.  
- `assets/`: imagen del fondo y retratos.  
- `instrucciones.html`: instrucciones del juego.   

## Guardado  
La partida se guarda automáticamente en `localStorage` con la clave `valdoria:save:v2`. Se guarda el estado después de interrogatorios, decisiones y pulsos. Para comenzar desde cero, pulsa nueva partida y comprueba si ya existe una partida activa.


## Comprobaciones manuales  

| Número | Prueba | Resultado esperado |
|---|---|---|
| 1 | Partida nueva | Se cargan 20 visitantes distintos y aparece la ficha del primero de forma aleatoria ordenados. |
| 2 | Comprobación ficha | Se muestran retrato, nombre, oficio, procedencia, historia y pista inicial. |
| 3 | Interrogar dos veces al mismo visitante | La segunda pista aparece; el botón queda desactivado y no se consume turno. |
| 4 | Admitir un visitante | Se aplican sus efectos, se incorpora a habitantes y avanza un turno. |
| 5 | Rechazar un visitante | Se aplican los efectos de rechazo, no se añade a la población y avanza un turno. |
| 6 | Pulsos | Aparece el resumen del pulso y la partida continua. |
| 7 | Recargar después de una acción | La guardia recupera el estado guardado y no repite la acción ni los efectos ya aplicados. |
| 8 | Final del juego | Se muestra la pantalla final con el resumen del estado de la villa. |


## Capturas para la entrega  
- **Decisión:**   
![Pantalla decisiones](image-1.png)  

![Decision](image-2.png)  

- **Resultado final:**   
![Final resumen](image.png)  

