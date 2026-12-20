/** Disponibilidad: cruza el horario de cada barbero con sus citas y bloqueos. */
import { barbers, schedule, services } from '../data/mockData.js';
import { parseISODate, toISODate, toMinutes } from './format.js';
import { getBarberHours, getDaySlots } from './schedule.js';
import { getAppointments, getBlocks } from './store.js';

/** Valor de la opción "Cualquiera disponible". */
export const ANY_BARBER = 'cualquiera';

export const getService = (id) => services.find((s) => s.id === id);
export const getBarber = (id) => barbers.find((b) => b.id === id);
export const defaultServiceId = services[0]?.id ?? null;

export const getDuration = (serviceId) => getService(serviceId)?.duration ?? schedule.slotMinutes;

/** Intervalos ocupados de un barbero en el día, en minutos: [[inicio, fin], ...] */
export function getBusyIntervals(barberId, date) {
  const appointments = getAppointments(date, barberId)
    .filter((a) => a.status !== 'cancelada')
    .map((a) => [toMinutes(a.time), toMinutes(a.time) + getDuration(a.serviceId)]);
  const blocks = getBlocks(barberId, date).map((t) => [toMinutes(t), toMinutes(t) + schedule.slotMinutes]);
  return [...appointments, ...blocks];
}

/**
 * Horas de un barbero para un servicio en un día. Oculta las que ya pasaron
 * y las que no alcanzan antes de su salida; marca como no disponibles las ocupadas.
 */
export function getBarberSlots(barberId, date, serviceId, now = new Date()) {
  const day = parseISODate(date);
  const hours = getBarberHours(getBarber(barberId), day);
  if (!hours) return [];
  const duration = getDuration(serviceId);
  const close = toMinutes(hours.close);
  const busy = getBusyIntervals(barberId, date);
  const isToday = date === toISODate(now);
  const earliest = now.getHours() * 60 + now.getMinutes() + schedule.minNoticeMinutes;

  return getDaySlots(day, hours)
    .map((time) => {
      const start = toMinutes(time);
      const end = start + duration;
      return {
        time,
        visible: end <= close && (!isToday || start >= earliest),
        available: !busy.some(([s, e]) => start < e && end > s),
      };
    })
    .filter((slot) => slot.visible);
}

/** Unión de los horarios: una hora está libre si al menos un barbero la tiene libre. */
export function getAnySlots(date, serviceId, now = new Date()) {
  const byTime = new Map();
  for (const barber of barbers) {
    for (const slot of getBarberSlots(barber.id, date, serviceId, now)) {
      const entry = byTime.get(slot.time) ?? { time: slot.time, available: false };
      entry.available ||= slot.available;
      byTime.set(slot.time, entry);
    }
  }
  return [...byTime.values()].sort((a, b) => a.time.localeCompare(b.time));
}

export const getSlots = (barberId, date, serviceId, now = new Date()) =>
  barberId === ANY_BARBER
    ? getAnySlots(date, serviceId, now)
    : getBarberSlots(barberId, date, serviceId, now);

/** ¿Trabaja ese día? (con "cualquiera": si trabaja al menos uno). */
export function worksOn(barberId, date) {
  const day = parseISODate(date);
  if (barberId === ANY_BARBER) return barbers.some((b) => getBarberHours(b, day));
  return !!getBarberHours(getBarber(barberId), day);
}

export const isSlotAvailable = (barberId, date, serviceId, time) =>
  getBarberSlots(barberId, date, serviceId).some((s) => s.time === time && s.available);

/**
 * Para "Cualquiera disponible": entre los barberos libres a esa hora, el que
 * tenga menos citas ese día (en empate, el primero de la lista).
 */
export function pickBarber(date, serviceId, time) {
  const load = (id) => getAppointments(date, id).filter((a) => a.status !== 'cancelada').length;
  const free = barbers.filter((b) => isSlotAvailable(b.id, date, serviceId, time));
  free.sort((a, b) => load(a.id) - load(b.id));
  return free[0]?.id ?? null;
}
