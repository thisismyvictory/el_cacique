/**
 * Estado de la rifa en localStorage: { "07": "pagado", "22": "apartado" }.
 * Lo que no aparece está libre. La primera vez se llena con mockData.raffle.
 */
import { raffle } from '../data/mockData.js';

export const RAFFLE_KEY = `elcacique:rifa:${raffle.id}:v1`;

export const STATUS_LABEL = { libre: 'Libre', apartado: 'Apartado', pagado: 'Pagado' };

export const ALL_NUMBERS = Array.from({ length: 100 }, (_, i) => String(i).padStart(2, '0'));

function seed() {
  const state = {};
  raffle.reserved.forEach((n) => (state[n] = 'apartado'));
  raffle.paid.forEach((n) => (state[n] = 'pagado'));
  return state;
}

export function getRaffleState() {
  try {
    const saved = JSON.parse(localStorage.getItem(RAFFLE_KEY));
    if (saved && typeof saved === 'object') return saved;
  } catch {
    /* dato dañado: se vuelve a sembrar */
  }
  const state = seed();
  localStorage.setItem(RAFFLE_KEY, JSON.stringify(state));
  return state;
}

export const getNumberStatus = (number, state = getRaffleState()) => state[number] ?? 'libre';

export function setNumberStatus(number, status) {
  const state = { ...getRaffleState() };
  if (status === 'libre') delete state[number];
  else state[number] = status;
  localStorage.setItem(RAFFLE_KEY, JSON.stringify(state));
}

export const resetRaffle = () => localStorage.removeItem(RAFFLE_KEY);
