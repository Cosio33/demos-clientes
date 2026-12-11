# Demostración de gimnasio con Liquid Glass

Propuesta visual en español para mostrar cómo podría verse el sitio de un gimnasio. Incluye una fotografía de muestra generada en Duck.ai y textos editables como «Tu logo aquí» y «Así se vería tu sitio aquí».

Secciones: Método, El espacio, Planes, Prueba de botones Liquid Glass (botones, filtros y un interruptor interactivos), Horarios y ubicación, Galería (3 fotos de muestra, dos generadas con IA) y Testimonios de ejemplo. Los horarios, la ubicación y los testimonios son ejemplos: no hay precios, datos de contacto ni resultados atribuidos a un negocio real.

## Ver la página

Abre `index.html` con un navegador moderno. La página no requiere servidor ni conexión a internet para mostrar su versión compilada: sus estilos, JavaScript y fotografía están incluidos en esta carpeta.

Los efectos ópticos de Liquid Glass usan WebGL2. Si el navegador no lo admite, los componentes originales conservan un acabado de vidrio con desenfoque, transparencia y borde mediante CSS.

## Cambiar el contenido

- Edita `src/main.jsx` para cambiar los textos, etiquetas, planes de muestra y enlaces.
- Sustituye `assets/gimnasio.png` por la fotografía del negocio (conserva ese nombre o actualiza la ruta en el JSX).
- Personaliza colores, espacios y adaptación móvil en `src/site.css`.
- Tras esos cambios, instala las dependencias con `npm install` y genera otra versión local con `npm run build`. Esto vuelve a crear `app.js` y `styles.css`; no publica ni despliega el sitio.

Los planes, prestaciones y llamadas a la acción son ejemplos. El sitio no incluye precios, datos de contacto ni resultados atribuidos a un negocio real.

## Motor Liquid Glass

Los archivos originales `engine.ts`, `dom-snapshot.ts`, `glass-layer.tsx` y `glass-card.tsx` están en `src/vendor/liquid-glass/`; se conservaron sin cambios. Se incluyen bajo la licencia MIT en `LIQUID-GLASS-LICENSE.txt`.

- Repositorio: https://github.com/bilalgursen/liquid-glass
- Componentes usados: `GlassCard` y `GlassLayer`
- El fondo óptico se lee de elementos del documento y se refracta con el motor WebGL2 del repositorio.
