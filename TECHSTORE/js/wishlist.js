import { STORAGE_KEYS } from './config.js';
import { readJSON, writeJSON } from './utils.js';
export function getWishlist() { const list = readJSON(STORAGE_KEYS.wishlist, []); return Array.isArray(list) ? list.filter(item => Number.isInteger(Number(item.id))) : []; }
export function hasWishlisted(id) { return getWishlist().some(item => Number(item.id) === Number(id)); }
function emit(list) { writeJSON(STORAGE_KEYS.wishlist, list); document.dispatchEvent(new CustomEvent('wishlist:changed', { detail: { wishlist: list } })); }
export function toggleWishlist(product) { if (!product || !Number.isInteger(Number(product.id))) return false; const list = getWishlist(); const found = list.some(item => Number(item.id) === Number(product.id)); emit(found ? list.filter(item => Number(item.id) !== Number(product.id)) : [...list, { id: Number(product.id), title: product.title, description: product.description, price: Number(product.price) || 0, thumbnail: product.thumbnail || '', category: product.category || '', rating: Number(product.rating) || 0 }]); return !found; }
export function removeWishlist(id) { emit(getWishlist().filter(item => Number(item.id) !== Number(id))); }
