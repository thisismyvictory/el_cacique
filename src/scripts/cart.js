/**
 * Carrito de la tienda en localStorage: { "cera-mate": 2, "aceite-barba": 1 }.
 * No hay pago en línea: el pedido se manda por WhatsApp.
 */
import { business, products } from '../data/mockData.js';
import { formatCOP } from './format.js';

export const CART_KEY = 'elcacique:carrito:v1';
const MAX_QTY = 20;

const getProduct = (id) => products.find((p) => p.id === id);

export function getCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY));
    if (!saved || typeof saved !== 'object') return {};
    // Descarta productos que ya no existen o cantidades raras
    return Object.fromEntries(
      Object.entries(saved).filter(([id, qty]) => getProduct(id) && Number.isInteger(qty) && qty > 0),
    );
  } catch {
    return {};
  }
}

export function setQty(id, qty) {
  if (!getProduct(id)) return;
  const cart = getCart();
  const next = Math.min(Math.max(0, qty), MAX_QTY);
  if (next === 0) delete cart[id];
  else cart[id] = next;
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

export const getQty = (id) => getCart()[id] ?? 0;
export const addOne = (id) => setQty(id, getQty(id) + 1);
export const removeOne = (id) => setQty(id, getQty(id) - 1);
export const removeItem = (id) => setQty(id, 0);
export const clearCart = () => localStorage.removeItem(CART_KEY);

/** Filas del carrito en el orden de la tienda. */
export function getCartItems() {
  const cart = getCart();
  return products
    .filter((p) => cart[p.id])
    .map((product) => ({ product, qty: cart[product.id], subtotal: product.price * cart[product.id] }));
}

export function getCartSummary() {
  const items = getCartItems();
  return {
    items,
    count: items.reduce((n, i) => n + i.qty, 0),
    total: items.reduce((n, i) => n + i.subtotal, 0),
  };
}

export function getWhatsAppLink() {
  const { items, total } = getCartSummary();
  const lines = [
    'Hola, quiero apartar estos productos:',
    ...items.map((i) => `- ${i.qty}x ${i.product.name} (${formatCOP(i.subtotal)})`),
    `Total: ${formatCOP(total)}`,
  ];
  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`;
}
