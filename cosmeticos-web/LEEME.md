# NÁCAR · tienda de cosméticos

Una tienda en español con catálogo, búsqueda, filtros, favoritos, carrito y dos temas. La marca, los productos y las fotografías son conceptos editables.

## Abrir la tienda

1. Descomprime todo el archivo ZIP en una carpeta.
2. Abre `index.html` en un navegador moderno. Los recursos de la tienda están incluidos en la carpeta `assets`.
3. Si tu navegador restringe el portapapeles o el almacenamiento para archivos locales, abre una terminal en la carpeta y ejecuta `python3 -m http.server 8000`. Visita `http://localhost:8000` en el mismo equipo. Esto inicia únicamente un servidor local; no publica el sitio en internet.

El carrito y el tema se guardan en el navegador del visitante, cuando el navegador permite almacenamiento local.

## Personalizar el catálogo

Abre `src/products.js` en un editor. Cada producto tiene identificador único (`id`), nombre (`name`), categoría (`category`), descripción (`description`), imagen (`image`) y precio (`price`). Al principio los precios están en `null`, lo que muestra «Precio por confirmar». Si ya conoces un precio, cambia `null` por un número en pesos mexicanos, por ejemplo `price: 250.50`. El total solo se calcula si todos los artículos del carrito tienen precio.

Las imágenes en `assets` se generaron con Duck.ai y son conceptos visuales de productos genéricos, no fotografías de inventario real. Sustitúyelas por fotos de los productos que vas a vender y actualiza las rutas si cambias los nombres.

Para modificar los textos y la marca, edita `src/App.jsx` y el título y la descripción de `index.html`. Para ajustar colores, tipografía y diseño, edita `src/styles.css`. Después de cambiar archivos en `src`, recompila para actualizar los archivos que carga el navegador:

```bash
npm install
npm run build
```

Necesitas Node.js y conexión para instalar las dependencias. `app.js` y `styles.css` ya están compilados, así que no necesitas instalar nada para abrir la versión incluida.

## Carrito y ventas

El carrito permite seleccionar productos, cambiar cantidades y copiar un resumen. El resumen no envía pedidos ni cobra pagos. Para vender con pedidos reales es necesario integrar un canal de recepción, inventario y una pasarela de pago; define también precios, condiciones y políticas reales antes de ponerlo a disposición de clientes.

## Liquid Glass

La interfaz integra el motor original de [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass), incluido en `src/vendor/liquid-glass/` con su licencia MIT en `LIQUID-GLASS-LICENSE.txt`. El motor utiliza WebGL2; cuando no está disponible, los controles mantienen una apariencia alternativa en CSS. También respeta la preferencia de movimiento reducido.
