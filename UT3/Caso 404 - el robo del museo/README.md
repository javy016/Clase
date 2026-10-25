# 1. Actividad Caso 404:  
Juego de investigación en el que un jugador abre un expediente y tiene que descubrir al sospechoso 
de un robo o algun caso, también se le ofrecen pistas para ayudarle a adivinarlo.  

# 2. Reglas:  
- 10 Expedientes, 3 visitas a ciertos lugares para descubrir pistas en cada uno.  
- Una vez visitado el sitio no puede mostrar más pistas, ya que estarán todas recabadas en el panel derecho.  
- La acusación combina el sospechoso y el método con el que lo realiza.  
- En caso de acertar ambas habras acertado y ganado dicho expediente, en caso contrario perderas.  
- Cuenta con una barra de progreso.  
- Los expedientes están ordenados en orden aleatorio.  
- Una vez acabado los 10 expedientes, se reunen todos y se vuelven a barajar.  
 
# 3. Estructura:  

1. index.html: Pantalla del juego.  
2. ficha.html: Muestra una ventana exterior en la que se muestra en el caso que nos encontramos.  
3. ficha.js: Contiene la lógica para recabar la información sobre la URL y mostrar los datos actualizados.  
4. estilos.css: Estilos que se usa para index.html.  
5. ficha.css: Estilos que se usa para ficha.html.  
6. datos.js: Toda la información de los expedientes, con su sospechoso, método y pistas.  
7. reglas.js: Cumple con las reglas del juego, con validaciones, barajar aleatoriamente los 10 expedientes, pasar a siguiente caso y ver el estado en que se encuentra la investigación.   
8. almacenamiento.js: Guardado y carga en LocalStorage, con la clave "caso404:v2:progreso".  
9. app.js: Conexión entre la página (generando su DOM), y los scripts de almacenamiento.js y reglas.js.   

## Recordatorio  
Si no estas en un servidor para abrirlo se necesita usar el comando npx serve . , con node.js instalado.   