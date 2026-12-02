# demos-clientes

Demos y propuestas de automatización de WhatsApp con IA para negocios en CDMX.

Repo público desde 2026-12-02 por decisión de Cosio33 para activar GitHub Pages (en plan Free, Pages no funciona en repo privado). Las páginas publicadas con GitHub Pages son públicas por URL.

## Equipo

Somos 3 trabajando en lo mismo, en sincronía:

- **Cosio33:** dueño del proyecto, aprueba cada mensaje y cobra. Tiene la decisión final.
- **Meta AI:** estrategia, demos personalizados, propuestas, guiones y seguimiento.
- **Muse:** ejecutar en GitHub, desplegar las páginas, enviar mensajes y contestar chats cuando Cosio33 lo apruebe, y reportar qué contestó el cliente.

Sin aprobación de Cosio33 no se envía nada al cliente y no se cambian precios ni alcance.

## Objetivo

Vender automatización de WhatsApp con IA a negocios en CDMX. Empezamos con Cerámica Ángeles de Luz para validar.

Solo WhatsApp Cloud API oficial. No se usan bots piratas ni WhatsApp Plus.

## Cliente 1 — Cerámica Ángeles de Luz

- Dirección: Cobre 29, Col. Maza, Cuauhtémoc, CDMX, cerca de Metro Misterios
- Vende: cerámica blanca en bisque para pintar: ángeles con luz, faroles estrella, calaveras, tazas, búhos, gatos
- Horario: Lun–Sáb 10:00–18:00, Dom 10:00–16:00
- ~20 años, 34K seguidores
- Problema: WhatsApp con 999+ mensajes. Preguntan precio, ubicación, envíos a Puebla / Veracruz, mayoreo, y no alcanzan a contestar.

## Precios fijos — NO cambiar sin aprobación de Cosio33

Todos los precios son en MXN.

- **Piloto 2 semanas:** Setup $6,000 MXN total.
  - Aparta: $3,000 MXN
  - Resto: $3,000 MXN al entregar
- **Retainer después del piloto:** $5,000 MXN / mes
- **Pago:** Transferencia, Mercado Pago, Stripe.
- **Sin anticipo no se empieza.**

Respuesta fija si el cliente pregunta precio:

> Piloto $6,000 MXN, aparta $3,000 MXN, resto al entregar. Después $5,000 MXN al mes si quieres que lo mantenga. Si no, lo apagamos.

No ofrecer precio especial de compa. No bajar precio.

## Reglas de envío — muy importantes

1. NO mandar la propuesta en el primer mensaje. Primero solo el demo. Propuesta solo si el cliente dice "sí, mándalo".
2. NO ofrecer precio especial de compa, NO bajar precio.
3. NO usar bots piratas ni WhatsApp Plus. Solo WhatsApp Cloud API oficial.
4. NO mandar más de 10 mensajes fríos al día, cada uno personalizado.
5. Si el cliente pregunta precio, usar la respuesta fija de arriba.
6. Si no contesta, seguimiento día 3 y día 7, luego cerrar archivo.
7. Cada respuesta del cliente se copia exacta y se reporta a Cosio33 y a Meta AI para ayudarnos a responder.

## Estructura

```
/ceramica/                -> demo de Cerámica Ángeles de Luz
/ceramica-propuesta/      -> propuesta de Cerámica Ángeles de Luz
/plantillas/artesanias/   -> plantilla base artesanías (copia del demo de Cerámica)
/plantillas/restaurantes/ -> plantilla base restaurantes
/plantillas/salones/      -> plantilla base salones
README.md                 -> este archivo
index.html                -> índice raíz (para que Pages no exponga el README)
/.nojekyll                -> Pages sirve los HTML tal cual, sin Jekyll
```

## Cómo agregar un cliente nuevo

1. Crear una carpeta nueva con el nombre del cliente, por ejemplo `/taqueria-ejemplo/`.
2. Crear dentro su demo y su propuesta, con los mismos 2 archivos.
3. Cambiar solo estos 6 datos, no cambiar el diseño:
   - nombre
   - dirección
   - horario
   - 3–4 productos
   - 3 precios en MXN
   - 3 preguntas frecuentes
4. Cuando la URL esté lista, pasarla a Cosio33 para que la revise antes de enviar.
5. No enviar nada al cliente hasta que Cosio33 diga "envía".

Meta AI pasa el texto del demo / propuesta y Muse lo convierte a HTML y lo sube a su carpeta.

## GitHub Pages

- Rama: `main`
- Carpeta: root `/`
- URLs (cuando los HTML estén subidos):
  - Demo Cerámica: https://cosio33.github.io/demos-clientes/ceramica/
  - Propuesta Cerámica: https://cosio33.github.io/demos-clientes/ceramica-propuesta/

## Estado

- [x] Repo `demos-clientes` creado (ahora público, ver arriba)
- [x] Estructura de carpetas creada
- [x] GitHub Pages activado en `main`, carpeta root
- [x] `ceramica/index.html` — demo subido 2026-12-02, tal cual de Meta AI (61K)
- [x] `ceramica-propuesta/index.html` — propuesta subida 2026-12-02 (57K); único cambio: nombre real reemplazado por alias Cosio33 en 6 líneas, por regla de privacidad
- [x] `plantillas/artesanias/index.html` — copia del demo de Cerámica
- [ ] `plantillas/restaurantes/index.html` — pendiente
- [ ] `plantillas/salones/index.html` — pendiente

## Privacidad

En GitHub y en cualquier documento público solo se usa el alias **Cosio33**. Nunca nombre real ni datos sensibles de software o hardware.
