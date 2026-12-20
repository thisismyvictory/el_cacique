/**
 * Datos de la barbería.
 * Todo lo que el negocio cambia seguido (precios, horario, fotos, contacto)
 * vive aquí. Edita este archivo y la página se actualiza sola.
 */

export const business = {
  name: 'El Cacique',
  city: 'Guacarí',
  region: 'Valle del Cauca',
  address: 'Calle X Carrera X', // dirección de ejemplo
  since: 2014,
  // WhatsApp para los enlaces wa.me: formato internacional, sin "+" ni espacios.
  // Valor FALSO a propósito (no es un número real). Cámbialo por el del local.
  whatsapp: '570000000000',
  // Cómo se muestra el número en la página.
  whatsappDisplay: '30x 40x 2x2x',
  instagram: 'elcacique.barberia',
  payments: 'Efectivo, Nequi o Daviplata',
  // Pega aquí la URL "src" del iframe de Google Maps (Compartir > Insertar mapa).
  // Mientras esté vacío se muestra un espacio reservado.
  mapEmbedUrl: '',
};

/** duration en minutos, price en pesos colombianos. El primero es el que viene marcado en la reserva. */
export const services = [
  {
    id: 'corte-normal',
    name: 'Corte normal (sin lavado)',
    description: 'Tijera y máquina, como lo pidas.',
    duration: 30,
    price: 20000,
  },
];

/** Nota bajo la lista de precios. Déjala en '' para ocultarla. */
export const servicesNote = 'Otros servicios y precios por confirmar en el local.';

/**
 * Horario del local por día de la semana (0 = domingo ... 6 = sábado).
 * Es el que se muestra en el header y el footer; cada barbero tiene el suyo abajo.
 * null = cerrado. Horas en formato 24 h.
 */
export const schedule = {
  slotMinutes: 30, // cada cuánto se puede empezar un turno
  minNoticeMinutes: 20, // anticipación mínima para reservar el mismo día
  bookingDaysAhead: 10, // cuántos días se muestran en la reserva
  days: {
    0: { open: '09:00', close: '14:00' },
    1: { open: '09:00', close: '19:00' },
    2: { open: '09:00', close: '19:00' },
    3: { open: '09:00', close: '19:00' },
    4: { open: '09:00', close: '19:00' },
    5: { open: '09:00', close: '20:00' },
    6: { open: '08:00', close: '18:00' },
  },
};

/**
 * Barberos. Cada uno tiene su propio horario (mismo formato que `schedule.days`:
 * 0 = domingo ... 6 = sábado, null = no trabaja). Sus turnos y bloqueos son
 * independientes. Foto: pon el archivo en /public/images/ con ese nombre.
 */
export const barbers = [
  {
    id: 'barbero-1',
    name: 'Barbero 1',
    photo: '/images/barbero-1.jpg',
    days: {
      0: null,
      1: { open: '09:00', close: '19:00' },
      2: { open: '09:00', close: '19:00' },
      3: { open: '09:00', close: '19:00' },
      4: { open: '09:00', close: '19:00' },
      5: { open: '09:00', close: '20:00' },
      6: { open: '08:00', close: '18:00' },
    },
  },
  {
    id: 'barbero-2',
    name: 'Barbero 2',
    photo: '/images/barbero-2.jpg',
    days: {
      0: { open: '09:00', close: '14:00' },
      1: null,
      2: { open: '10:00', close: '19:00' },
      3: { open: '10:00', close: '19:00' },
      4: { open: '10:00', close: '19:00' },
      5: { open: '10:00', close: '20:00' },
      6: { open: '08:00', close: '18:00' },
    },
  },
  {
    id: 'barbero-3',
    name: 'Barbero 3',
    photo: '/images/barbero-3.jpg',
    days: {
      0: { open: '09:00', close: '14:00' },
      1: { open: '09:00', close: '17:00' },
      2: { open: '09:00', close: '17:00' },
      3: null,
      4: { open: '09:00', close: '17:00' },
      5: { open: '12:00', close: '20:00' },
      6: { open: '08:00', close: '18:00' },
    },
  },
];

/** Imagen principal. Reemplaza el archivo en /public/images/. */
export const heroImage = {
  src: '/images/hero.jpg',
  alt: 'Barbero terminando un fade con navaja',
};

/**
 * Fotos de la galería. Pon tus archivos en /public/images/ con estos
 * nombres (o cambia las rutas). Si el archivo no existe, se ve el
 * espacio oscuro con la etiqueta.
 */
export const gallery = [
  { src: '/images/galeria-1.jpg', alt: 'Fade bajo con línea marcada', label: 'Fade bajo' },
  { src: '/images/galeria-2.jpg', alt: 'Corte clásico con raya al lado', label: 'Clásico con raya' },
  { src: '/images/galeria-3.jpg', alt: 'Barba perfilada a navaja', label: 'Barba perfilada' },
  { src: '/images/galeria-4.jpg', alt: 'Degradado medio con textura arriba', label: 'Degradado medio' },
  { src: '/images/galeria-5.jpg', alt: 'Combo de corte y barba', label: 'Corte + barba' },
  { src: '/images/galeria-6.jpg', alt: 'Silla de barbero en el local', label: 'El local' },
];

/**
 * Tienda (productos de prueba). Se apartan por WhatsApp; no hay carrito.
 * Foto: /public/images/producto-N.jpg. price en pesos colombianos.
 */
export const shopNote = 'Los productos se apartan por WhatsApp y se recogen o pagan en el local.';

export const products = [
  {
    id: 'cera-mate',
    name: 'Cera mate',
    description: 'Fijación media, acabado seco. Para peinados con textura.',
    price: 35000,
    photo: '/images/producto-1.jpg',
  },
  {
    id: 'pomada-brillo',
    name: 'Pomada brillo medio',
    description: 'Base agua, se lava fácil. Ideal para peinados clásicos.',
    price: 35000,
    photo: '/images/producto-2.jpg',
  },
  {
    id: 'aceite-barba',
    name: 'Aceite para barba',
    description: 'Suaviza y quita la picazón. Frasco de 30 ml.',
    price: 30000,
    photo: '/images/producto-3.jpg',
  },
  {
    id: 'balsamo-barba',
    name: 'Bálsamo para barba',
    description: 'Controla el volumen y da forma sin dejarla tiesa.',
    price: 28000,
    photo: '/images/producto-4.jpg',
  },
  {
    id: 'shampoo',
    name: 'Shampoo de uso diario',
    description: 'Limpieza suave para cuero cabelludo y barba.',
    price: 32000,
    photo: '/images/producto-5.jpg',
  },
  {
    id: 'peine-madera',
    name: 'Peine de madera',
    description: 'Dientes anchos y finos. No genera estática.',
    price: 15000,
    photo: '/images/producto-6.jpg',
  },
];

/**
 * Rifa activa. Números del 00 al 99. `paid` y `reserved` son los que ya
 * aparecen ocupados la primera vez; luego se manejan desde /admin.
 * drawDate en formato YYYY-MM-DD.
 */
export const raffle = {
  id: 'rifa-2027-01',
  prize: 'Kit barbero en casa',
  description: 'Máquina patillera inalámbrica, cera mate y aceite para barba.',
  photo: '/images/rifa.jpg',
  ticketPrice: 10000,
  drawDate: '2027-01-27',
  drawNote: 'Juega con las dos últimas cifras de la lotería de esa noche.',
  paid: ['07', '13', '21', '33', '45', '77', '90'],
  reserved: ['02', '58', '64', '99'],
};

/** Citas de ejemplo que aparecen cada día en el panel (solo si ese barbero trabaja hoy). */
export const demoAppointments = [
  { barberId: 'barbero-1', time: '09:30', serviceId: 'corte-normal', name: 'Andrés Gómez', phone: '3000000001' },
  { barberId: 'barbero-1', time: '11:00', serviceId: 'corte-normal', name: 'Julián Restrepo', phone: '3000000002' },
  { barberId: 'barbero-2', time: '10:30', serviceId: 'corte-normal', name: 'Camilo Rojas', phone: '3000000003' },
  { barberId: 'barbero-3', time: '09:00', serviceId: 'corte-normal', name: 'Mateo Castaño', phone: '3000000004' },
];
