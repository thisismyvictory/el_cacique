import { schedule } from '../data/mockData.js';
import { addDays, formatTime, fromMinutes, toMinutes, WEEKDAYS } from './format.js';

/** Horario del local en esa fecha. */
export const getDayHours = (date) => schedule.days[date.getDay()] ?? null;

/** Horario de un barbero en esa fecha (null si no trabaja). */
export const getBarberHours = (barber, date) => barber?.days?.[date.getDay()] ?? null;

/** "Descansa lunes", "Descansa domingo y lunes" o "Todos los días". */
export function getRestDaysLabel(barber) {
  const off = [1, 2, 3, 4, 5, 6, 0].filter((d) => !barber.days[d]).map((d) => WEEKDAYS[d]);
  if (!off.length) return 'Todos los días';
  const list = off.length === 1 ? off[0] : `${off.slice(0, -1).join(', ')} y ${off.at(-1)}`;
  return `Descansa ${list}`;
}

/** Horas de inicio posibles de un día: ["09:00", "09:30", ...] */
export function getDaySlots(date, hours = getDayHours(date)) {
  if (!hours) return [];
  const slots = [];
  const close = toMinutes(hours.close);
  for (let m = toMinutes(hours.open); m + schedule.slotMinutes <= close; m += schedule.slotMinutes) {
    slots.push(fromMinutes(m));
  }
  return slots;
}

/** Estado para el indicador del header. */
export function getOpenStatus(now = new Date()) {
  const minutes = now.getHours() * 60 + now.getMinutes();
  const today = getDayHours(now);

  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return { open: true, short: 'Abierto', long: `Abierto · hasta ${formatTime(today.close)}` };
  }
  if (today && minutes < toMinutes(today.open)) {
    return { open: false, short: 'Cerrado', long: `Cerrado · abre a las ${formatTime(today.open)}` };
  }
  for (let i = 1; i <= 7; i++) {
    const day = addDays(now, i);
    const hours = getDayHours(day);
    if (hours) {
      const when = i === 1 ? 'mañana' : `el ${WEEKDAYS[day.getDay()]}`;
      return { open: false, short: 'Cerrado', long: `Cerrado · abre ${when}` };
    }
  }
  return { open: false, short: 'Cerrado', long: 'Cerrado' };
}

const capitalize = (t) => t.charAt(0).toUpperCase() + t.slice(1);

/** Agrupa días seguidos con el mismo horario: "Lunes a jueves · 9:00 a.m. – 7:00 p.m." */
export function getScheduleSummary() {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const key = (d) => (schedule.days[d] ? `${schedule.days[d].open}-${schedule.days[d].close}` : 'closed');
  const groups = [];
  for (const day of order) {
    const last = groups.at(-1);
    if (last && last.key === key(day)) last.days.push(day);
    else groups.push({ key: key(day), days: [day] });
  }
  return groups.map(({ days }) => {
    const first = WEEKDAYS[days[0]];
    const lastDay = WEEKDAYS[days.at(-1)];
    const label =
      days.length === 1 ? first : days.length === 2 ? `${first} y ${lastDay}` : `${first} a ${lastDay}`;
    const hours = schedule.days[days[0]];
    return {
      days: capitalize(label),
      hours: hours ? `${formatTime(hours.open)} – ${formatTime(hours.close)}` : 'Cerrado',
    };
  });
}
