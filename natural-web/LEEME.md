# Botánica Raíz — sitio de cuidado personal natural

## Abrir la página
- **Rápido:** abre `dist/index.html` con doble clic (Chrome, Edge, Safari o Firefox). La carpeta `dist/images` debe quedarse junto al archivo.
- **Para editar:** necesitas Node.js 20 o superior.
  ```
  npm install
  npm run dev      # vista previa en vivo en http://localhost:5173
  npm run build    # genera dist/index.html listo para usar
  ```
  Después de `npm run build`, copia `public/images` a `dist/images` si no aparece.

## Personalizar
- **Datos del negocio** (nombre, WhatsApp, Instagram, correo, ciudad): `src/config.ts`. Lo que dejes vacío no se muestra. Sin número de WhatsApp, el pedido se abre en WhatsApp para elegir el contacto.
- **Productos:** `src/data/productos.ts` (nombre, descripción, ingredientes, zona, necesidades, imagen).
- **Textos** de ingredientes, rutina y preguntas frecuentes: `src/data/contenido.ts`.
- **Colores y tipografías:** `src/styles.css` (variables `--bosque`, `--acento`, fondos de modo claro y oscuro; tres tamaños de texto `--text-titulo`, `--text-cuerpo`, `--text-chico`). Tipografías: Bricolage Grotesque e Inter.
- **Imágenes:** `public/images/` (generadas con Duck.ai). Reemplázalas con fotos reales usando el mismo nombre de archivo.

## Liquid Glass
Los componentes de vidrio están en `src/components/liquid-glass/`, copiados sin cambios de
https://github.com/bilalgursen/liquid-glass (licencia MIT, incluida en esa carpeta). Se dibujan en WebGL2;
si el navegador no lo tiene, cada componente muestra su aspecto CSS de respaldo. No edites esos archivos:
ajústalos con sus props y clases.

Dependencias: React 19, Tailwind CSS 4, `@ui-sdk/core` y `@ui-sdk/react` 0.1.0-beta.13 (versión exacta), Hugeicons.
