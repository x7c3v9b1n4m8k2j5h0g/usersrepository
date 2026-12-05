# TIU Virtual

Implementación estática de la vista móvil de referencia en HTML, CSS y JavaScript. Abre `index.html` directamente o sirve la carpeta con `python -m http.server 8000 --bind 127.0.0.1` y visita `http://127.0.0.1:8000/`.

El reloj usa la hora de Lima y se actualiza cada segundo. Las nubes se desplazan juntas de derecha a izquierda en un bucle CSS. La animación respeta la preferencia de movimiento reducido. Desde el teclado, el botón de pausa recibe el foco después de la flecha Atrás.

## Comparación visual

La captura de referencia mide 718 × 1600 píxeles. La vista actual comienza con el encabezado TIU Virtual y muestra la foto de perfil con fondo blanco, entre el reloj y la tarjeta. El retrato se distingue sobre el fondo gris claro.

El ciclo de nubes dura 31 segundos y toma como referencia el desplazamiento observado a los cuatro y ocho segundos. El reloj, la fecha y los datos usan Public Sans, la fuente que mostró mayor coincidencia visual al comparar la forma y las proporciones de los caracteres con las capturas. Los títulos usan Bebas Neue por su proporción condensada. En pantallas grandes, la vista móvil queda centrada. [Public Sans y su licencia](https://github.com/google/fonts/tree/main/ofl/publicsans) · [Bebas Neue y su licencia](https://github.com/google/fonts/tree/main/ofl/bebasneue).

Verificado en Chromium a 390 × 844, 718 × 1600, 768 × 1024, 1366 × 768, 1920 × 1080 y 3840 × 2160. La revisión comprobó el reloj, el avance y la pausa de las nubes, la navegación con teclado y la ausencia de desbordamiento horizontal y errores de consola.

- [Captura de 718 × 1600](capturas/718x1600.png)
- [La misma vista ocho segundos después](capturas/718x1600-nubes-8s.png)
- [Captura móvil de 390 × 844](capturas/390x844.png)
- [Captura de escritorio de 1366 × 768](capturas/1366x768.png)
