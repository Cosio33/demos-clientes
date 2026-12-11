# Luz de Barro

Sitio web adaptable para una marca de figuras de cerámica para pintar. Incluye búsqueda, filtros por temática, detalles de piezas, favoritos y preguntas frecuentes.

## Abrir el sitio

Descomprime la carpeta y abre `index.html` en un navegador moderno. La página, las imágenes, los estilos y el código compilado están incluidos; no necesitas conexión ni instalar nada para verla.

## Personalizar

La marca Luz de Barro, las figuras y las imágenes se crearon para este diseño. Antes de usar el sitio para un negocio real, ajusta el nombre, las piezas y sus descripciones, y añade datos de contacto, condiciones comerciales y disponibilidad verificados. Las imágenes son ilustraciones generadas con Duck.ai y no son fotografías del inventario real. La página es estática: no procesa pedidos ni pagos.

Para cambiar textos y figuras, edita `src/main.jsx`. Para cambiar el diseño, edita `src/site.css`. Las imágenes están en `assets/`. Los favoritos se mantienen mientras la página está abierta.

Para recompilar después de modificar el código fuente, instala Node.js, ejecuta `npm install` y después `npm run build` en esta carpeta. El sitio ya se entrega compilado y listo para abrir.

## Liquid Glass

El motor WebGL está en `src/vendor/liquid-glass/` y se integra en la navegación, botones y tarjetas. Si el navegador no admite WebGL2, la interfaz conserva una alternativa visual en CSS. Su licencia original está en `LIQUID-GLASS-LICENSE.txt`.
