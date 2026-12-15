# Helvella · Flores eternas

Tienda en español de Costa Rica. React, Vite y HTML estático generado para inicio, catálogo, rosas, broche de loto, galería, calendario, nosotros y la página 404.

## Desarrollo y revisión local

Usar Node 24 y ejecutar `npm ci` al clonar. El servidor de desarrollo se inicia con `npm run dev`. Para ver las 25 creaciones y 54 fotos, incluidas las publicaciones programadas, en HTML de revisión local, ejecutar en orden

```sh
npm run lint
npm run build:review
npm run test:site -- --review
npm run preview
```

La vista previa sirve `dist` en http://127.0.0.1:4173 y permite probar rutas limpias y el estado HTTP 404. Usar `PORT` para otro puerto. Las tipografías se sirven desde el paquete compilado.

## Compilación para publicar

```sh
npm run build
npm run test:site
```

Publicar únicamente el resultado de ese flujo. El calendario está en `scripts/gallery-edition.mjs`. La compilación normal incorpora los elefantitos (post25) desde el 16 de diciembre de 2026 y los dos arreglos de rosas (post24 y post26) desde el 30 de diciembre de 2026, a las 18 h de Costa Rica. Hasta entonces se excluyen las fotos, miniaturas y referencias en HTML, sitemap y datos estructurados. Cada estreno requiere volver a compilar y desplegar. El modo de revisión es solo para uso local. Si el repositorio es público, esperar al estreno antes de subir los archivos pendientes.

La dirección canónica se configura con `VITE_SITE_URL`, sin barra final. El alojamiento debe servir `catalogo.html` en `/catalogo` y los dos HTML anidados en sus rutas sin extensión. Comprobar tanto `/catalogo` como `/catalogo/rosas-eternas` al recargar, y devolver `404.html` con estado 404 en rutas desconocidas.

## Contenido

El calendario de 2027 vive en `src/data/calendar.ts`. Las ocasiones personales solo se guardan en el navegador. Al preparar otro año, revisar fechas móviles, textos, validación y pruebas. Referencias de fechas del [MEP](https://www.mep.go.cr/sites/default/files/2025-03/Efemerides%20con%20enfoque%20de%20genero%20DOCENTES.pdf), [Naciones Unidas](https://www.un.org/es/observances/list-days-weeks), [Día de la Maestra y del Maestro](https://mep.go.cr/noticias/dia-maestra-maestro) y [flores amarillas en Costa Rica](https://www.lateja.cr/tiempo-libre/por-que-muchas-ticas-esperan-flores-amarillas-este/O3K4XRRRCJDYVIBTYVJVBJ3KYM/story/).

- Productos, precios y disponibilidad en `src/data/catalogProducts.ts`. La selección inicial se ordena en `src/data/products.ts`. Verificar el precio de las macetitas y que todos los broches mantengan el mismo precio antes de cambiar la descripción de catálogo.
- Fotos WebP en `public/gallery/postN/`. Registrar imágenes y descripciones individuales en `src/data/gallery.ts`. La primera foto es la portada. Verificar los anchos reales en el srcset y ejecutar `npm run gallery:thumbs`. Actualizar las cantidades esperadas en `scripts/test-site.mjs` y los identificadores admitidos en `functions/api/shop.js` al sumar publicaciones.
- Contacto, equipo y redes en `src/data/contact.ts` y `src/data/site.ts`. Agregar retratos reales solo cuando estén disponibles.
- Metadatos en `src/data/seo.ts`, datos estructurados en `src/utils/seo.ts`. Las rutas se comparten entre navegador y prerender. Probar el producto de precio fijo en la prueba de resultados enriquecidos después de publicar.

### Pedidos y calendario

El carrito conserva en el navegador los identificadores y las cantidades, sin guardar las notas de entrega. Relee los precios del catálogo al abrir la web. Las piezas por cotizar no se suman al subtotal. El pedido se confirma en WhatsApp y el carrito se conserva al regresar.

El enlace de [Google Calendar](https://developers.google.com/workspace/calendar/api/concepts/inviting-attendees-to-events) prepara un evento de día completo para la ocasión o para planear el regalo siete días antes. Solo se crea cuando el visitante lo guarda en Google. Las fechas populares de 2027 incluyen [Mejores Amigos](https://www.timeanddate.com/holidays/fun/best-friends-day), [Día de la Novia](https://www.calendarr.com/espana/dia-de-la-novia/), [Día de la Pareja](https://www.holidayscalendar.com/event/national-couples-day/) y [Día del Novio](https://www.noticiasrcn.com/tendencias/por-que-el-3-de-octubre-se-celebra-el-dia-del-novio-455180).

## Medición opcional

En la web pública se detectó el beacon de Cloudflare. No inyectar otro contador de vistas. El navegador emite el evento local `helvella:shop` con nombre de acción, ruta, sección, identificador de la pieza y canal de llegada. No incluye mensajes, teléfonos, identificadores de visitante ni parámetros libres. Un clic no equivale a una conversación ni a un pedido.

El envío adicional de acciones está apagado por defecto. Si se usa Cloudflare Pages Functions, vincular un conjunto de Analytics Engine llamado por ejemplo `helvella_shop` con el nombre de variable `SHOP_EVENTS`. Desplegar la función de `functions/api/shop.js` y activar `VITE_SHOP_EVENTS=true` al compilar solo en ese entorno. Si se publican únicamente archivos estáticos, dejar la opción apagada hasta contar con un receptor compatible. No hay credenciales del proveedor en el frontend.

Verificar una petición con respuesta 204 por apertura del catálogo, apertura de una creación y clic saliente a WhatsApp. Comprobar que cambiar de foto en la misma creación no genere otra apertura. Las columnas de Analytics Engine son `blob1` acción, `blob2` ruta, `blob3` sección, `blob4` pieza y `blob5` canal. Analizar clics y aperturas por separado, sin extrapolar usuarios únicos de estos eventos.

Documentación de Cloudflare sobre [navegación SPA](https://developers.cloudflare.com/web-analytics/get-started/web-analytics-spa/) y [Analytics Engine en Pages Functions](https://developers.cloudflare.com/pages/functions/bindings/#analytics-engine).
