/**
 * "Base de datos" de la demo: todo vive en localStorage de este navegador.
 * Cita: { id, barberId, serviceId, date: "YYYY-MM-DD", time: "HH:MM", name, phone,
 *         status: "pendiente" | "completada" | "cancelada", source: "demo" | "web" }
 * Bloqueos por barbero: { "barbero-1": { "2026-12-19": ["15:00", "15:30"] } }
 */
import { generateDemoAppointments } from '../data/mockData.js';
import { toISODate } from './format.js';

const KEYS = {
  appointments: 'elcacique:citas:v3',
  blocks: 'elcacique:bloqueos:v3',
  demoDay: 'elcacique:demo-dia:v3',
};

/** Datos de versiones anteriores. Se borran al cargar. */
const LEGACY_KEYS = [
  'elcacique:citas:v1',
  'elcacique:bloqueos:v1',
  'elcacique:demo-dia:v1',
  'elcacique:citas:v2',
  'elcacique:bloqueos:v2',
  'elcacique:demo-dia:v2',
];

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));

/** Carga citas de ejemplo realistas para hoy y los próximos días (una vez por día). */
export function ensureDemo() {
  LEGACY_KEYS.forEach((k) => localStorage.removeItem(k));
  const now = new Date();
  const today = toISODate(now);
  if (localStorage.getItem(KEYS.demoDay) === today) return;
  const own = read(KEYS.appointments, []).filter((a) => a.source !== 'demo');
  const taken = new Set(
    own.filter((a) => a.status !== 'cancelada').map((a) => `${a.barberId}|${a.date}|${a.time}`),
  );
  const demos = generateDemoAppointments(now).filter(
    (d) => !taken.has(`${d.barberId}|${d.date}|${d.time}`),
  );
  write(KEYS.appointments, [...demos, ...own]);
  localStorage.setItem(KEYS.demoDay, today);
}

export function resetDemo() {
  Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  ensureDemo();
}

export const getAllAppointments = () => read(KEYS.appointments, []);

/** Citas de un día; si se pasa barberId, solo las de ese barbero. */
export const getAppointments = (date, barberId) =>
  getAllAppointments()
    .filter((a) => a.date === date && (!barberId || a.barberId === barberId))
    .sort((a, b) => a.time.localeCompare(b.time));

export function addAppointment({ barberId, serviceId, date, time, name, phone }) {
  const appointment = {
    id: `web-${Date.now().toString(36)}`,
    barberId,
    serviceId,
    date,
    time,
    name,
    phone,
    status: 'pendiente',
    source: 'web',
    createdAt: new Date().toISOString(),
  };
  write(KEYS.appointments, [...getAllAppointments(), appointment]);
  return appointment;
}

export function updateStatus(id, status) {
  write(
    KEYS.appointments,
    getAllAppointments().map((a) => (a.id === id ? { ...a, status } : a)),
  );
}

/** Elimina definitivamente una cita de localStorage (libera la hora al instante). */
export function deleteAppointment(id) {
  write(
    KEYS.appointments,
    getAllAppointments().filter((a) => a.id !== id),
  );
}

/** Citas activas creadas por este navegador desde el formulario de reserva. */
export const getClientAppointments = () =>
  getAllAppointments()
    .filter((a) => a.source === 'web' && a.status !== 'cancelada')
    .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));

export const getBlocks = (barberId, date) => read(KEYS.blocks, {})[barberId]?.[date] ?? [];

export function setBlocks(barberId, date, times) {
  const all = read(KEYS.blocks, {});
  all[barberId] = { ...(all[barberId] ?? {}), [date]: [...new Set(times)].sort() };
  write(KEYS.blocks, all);
}

export function toggleBlock(barberId, date, time) {
  const day = new Set(getBlocks(barberId, date));
  day.has(time) ? day.delete(time) : day.add(time);
  setBlocks(barberId, date, [...day]);
}

export const STORAGE_KEYS = KEYS;
