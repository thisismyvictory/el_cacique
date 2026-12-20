# El Cacique — demo web

Sitio de demostración para la barbería El Cacique, hecho con Astro y Tailwind CSS.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera /dist
```

## Dónde cambiar las cosas

| Qué | Dónde |
| --- | --- |
| Precios, servicios, duración | `src/data/mockData.js` → `services` (y `servicesNote`) |
| Barberos: nombre, foto, horario propio | `src/data/mockData.js` → `barbers` |
| Horario del local, intervalo de turnos | `src/data/mockData.js` → `schedule` |
| Productos de la tienda | `src/data/mockData.js` → `products` (y `shopNote`) |
| Rifa activa: premio, boleta, sorteo, números ocupados | `src/data/mockData.js` → `raffle` |
| Dirección, WhatsApp, Instagram, mapa | `src/data/mockData.js` → `business` |
| Fotos | `public/images/` (`hero.jpg`, `galeria-1.jpg` … `galeria-6.jpg`, `barbero-1.jpg` … `barbero-3.jpg`, `producto-1.jpg` … `producto-6.jpg`, `rifa.jpg`) |
| Colores y tipografías | `src/styles/global.css` (`@theme`) |

## Páginas

- `/` — sitio público con servicios, galería y reserva en 3 pasos: barbero (o "Cualquiera
  disponible"), día y hora según el horario de ese barbero, servicio y datos.
- `/tienda` — productos con carrito (guardado en `localStorage`); el pedido completo se manda
  en un solo mensaje de WhatsApp.
- `/rifas` — rifa activa con los números del 00 al 99; el número libre elegido se aparta por WhatsApp.
- `/admin` — panel por barbero (enlace "Panel" en el footer; `?barbero=barbero-2` abre uno
  directo): agenda del día, completar, cancelar, bloquear o liberar horas. Pestaña `Rifa` (`/admin#rifa`) para marcar números
  como libres, apartados o pagados.

No hay backend: las reservas se guardan en `localStorage` del navegador. Por eso el panel
solo ve las reservas hechas desde el mismo navegador. Para producción se reemplazan
`src/scripts/store.js`, `src/scripts/raffle.js` y `src/scripts/cart.js` por llamadas a una API real.
