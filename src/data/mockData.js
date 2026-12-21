/**
 * Datos de la barbería.
 * Todo lo que el negocio cambia seguido (precios, horario, fotos, contacto)
 * vive aquí. Edita este archivo y la página se actualiza sola.
 */

const envWhatsApp = (import.meta.env.PUBLIC_WHATSAPP_NUMBER ?? '').replace(/\D/g, '');

export const business = {
  name: 'El Cacique',
  city: 'Guacarí',
  region: 'Valle del Cauca',
  address: 'Calle X Carrera X', // dirección de ejemplo
  since: 2014,
  // WhatsApp para los enlaces wa.me: formato internacional, sin "+" ni espacios.
  // Se puede sobrescribir con PUBLIC_WHATSAPP_NUMBER en Vercel / .env.
  whatsapp: envWhatsApp || '573014032320',
  // Cómo se muestra el número en la página.
  whatsappDisplay: '301 403 2320',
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

/** Nombres y teléfonos claramente falsos para generar citas de ejemplo en la demo. */
const DEMO_NAMES = [
  'Andrés Gómez',
  'Julián Restrepo',
  'Camilo Rojas',
  'Mateo Castaño',
  'Sebastián Mora',
  'Felipe Vargas',
  'Santiago Ospina',
  'Juan David Pérez',
  'Daniel Herrera',
  'Nicolás Mejía',
  'Diego Valencia',
  'Alejandro Cruz',
  'Esteban Zapata',
  'Tomás Aguirre',
  'Samuel Ríos',
  'Martín Salazar',
  'David Giraldo',
  'Kevin Torres',
  'Carlos Muñoz',
  'Luis Fernando Díaz',
  'Brayan López',
  'Cristian Cardona',
  'Jhonatan Arias',
  'Óscar Ramírez',
];

function toMinutesLocal(time) {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

function fromMinutesLocal(total) {
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

function toISODateLocal(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Genera citas de ejemplo realistas (aleatorias) para los 3 barberos
 * en hoy y los próximos días, dejando siempre huecos libres distintos.
 */
export function generateDemoAppointments(baseDate = new Date()) {
  const serviceId = services[0]?.id ?? 'corte-normal';
  const results = [];
  let phoneSeq = 1;
  let nameIndex = Math.floor(Math.random() * DEMO_NAMES.length);

  for (let offset = 0; offset < schedule.bookingDaysAhead; offset++) {
    const day = new Date(baseDate);
    day.setDate(baseDate.getDate() + offset);
    const iso = toISODateLocal(day);

    // Más ocupado hoy y mañana; más despejado en días lejanos.
    const minRate = offset === 0 ? 0.42 : offset <= 2 ? 0.3 : offset <= 5 ? 0.18 : 0.1;
    const maxRate = offset === 0 ? 0.65 : offset <= 2 ? 0.52 : offset <= 5 ? 0.38 : 0.25;

    for (const barber of barbers) {
      const hours = barber.days[day.getDay()];
      if (!hours) continue;

      const slots = [];
      const close = toMinutesLocal(hours.close);
      for (let m = toMinutesLocal(hours.open); m + schedule.slotMinutes <= close; m += schedule.slotMinutes) {
        slots.push(fromMinutesLocal(m));
      }
      if (!slots.length) continue;

      const rate = minRate + Math.random() * (maxRate - minRate);
      // Nunca llenar el día completo: dejar siempre al menos 3 huecos libres.
      const maxBusy = Math.max(0, slots.length - 3);
      const targetCount = Math.min(maxBusy, Math.max(offset === 0 ? 2 : 1, Math.round(slots.length * rate)));

      const picked = shuffle(slots).slice(0, targetCount).sort();

      for (const time of picked) {
        const name = DEMO_NAMES[nameIndex % DEMO_NAMES.length];
        nameIndex += 1 + Math.floor(Math.random() * 3);
        const phone = `300${String(phoneSeq).padStart(7, '0')}`;
        phoneSeq += 1;

        results.push({
          id: `demo-${iso}-${barber.id}-${time.replace(':', '')}`,
          barberId: barber.id,
          serviceId,
          date: iso,
          time,
          name,
          phone,
          status: 'pendiente',
          source: 'demo',
        });
      }
    }
  }

  return results;
}

/** Referencia base (se mantienen teléfonos falsos). */
export const demoAppointments = [
  { barberId: 'barbero-1', time: '09:30', serviceId: 'corte-normal', name: 'Andrés Gómez', phone: '3000000001' },
  { barberId: 'barbero-1', time: '11:00', serviceId: 'corte-normal', name: 'Julián Restrepo', phone: '3000000002' },
  { barberId: 'barbero-2', time: '10:30', serviceId: 'corte-normal', name: 'Camilo Rojas', phone: '3000000003' },
  { barberId: 'barbero-3', time: '09:00', serviceId: 'corte-normal', name: 'Mateo Castaño', phone: '3000000004' },
];
