import { STORAGE_KEYS } from './config.js';
import { readJSON, writeJSON } from './utils.js';
const ratings = () => { const value = readJSON(STORAGE_KEYS.ratings, {}); return value && typeof value === 'object' ? value : {}; };
export function getUserRating(id) { return Number(ratings()[id]) || 0; }
export function saveUserRating(id, rating) { const value = Math.round(Number(rating)); if (!Number.isInteger(Number(id)) || value < 1 || value > 5) return false; const data = ratings(); data[id] = value; writeJSON(STORAGE_KEYS.ratings, data); document.dispatchEvent(new CustomEvent('rating:changed', { detail: { id: Number(id), rating: value } })); return true; }
export function ratingSummary(product) { const own = getUserRating(product.id); const api = Number(product.rating) || 0; return { api, own, combined: own ? (api + own) / 2 : api }; }
