import { STORAGE_KEYS, SHIPPING_RATE, FREE_SHIPPING_THRESHOLD } from './config.js';
import { readJSON, writeJSON } from './utils.js';
const validItem = item => item && Number.isInteger(Number(item.id)) && Number(item.id) > 0;
export function getCart() { const items = readJSON(STORAGE_KEYS.cart, []); return Array.isArray(items) ? items.filter(validItem).map(x => ({ ...x, quantity: Math.max(1, Math.min(99, Math.floor(Number(x.quantity) || 1))) })) : []; }
export function saveCart(items) { writeJSON(STORAGE_KEYS.cart, items); document.dispatchEvent(new CustomEvent('cart:changed', { detail: { cart: items } })); }
export function addToCart(product, quantity = 1) {
  if (!product || !validItem(product)) return false;
  const cart = getCart(); const id = Number(product.id); const amount = Math.max(1, Math.min(99, Math.floor(Number(quantity) || 1)));
  const existing = cart.find(item => Number(item.id) === id);
  if (existing) existing.quantity = Math.min(99, existing.quantity + amount);
  else cart.push({ id, title: product.title, price: Number(product.price) || 0, thumbnail: product.thumbnail || '', category: product.category || '', quantity: amount });
  saveCart(cart); return true;
}
export function setQuantity(id, quantity) { const n = Math.floor(Number(quantity)); if (!Number.isFinite(n) || n < 1) return false; const cart = getCart(); const item = cart.find(x => Number(x.id) === Number(id)); if (!item) return false; item.quantity = Math.min(n, 99); saveCart(cart); return true; }
export function removeFromCart(id) { saveCart(getCart().filter(item => Number(item.id) !== Number(id))); }
export function clearCart() { saveCart([]); }
export function cartTotals(items = getCart()) { const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0); const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_RATE; return { subtotal, shipping, total: subtotal + shipping, count: items.reduce((sum, item) => sum + item.quantity, 0) }; }
