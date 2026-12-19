import { API_BASE, TECH_CATEGORIES } from './config.js';

function normalizeProduct(item) {
  return { id: Number(item.id), title: item.title || 'Untitled product', description: item.description || '', price: Number(item.price) || 0,
    category: item.category || 'other', rating: Number(item.rating) || 0, stock: Number.isFinite(Number(item.stock)) ? Number(item.stock) : null,
    thumbnail: item.thumbnail || item.images?.[0] || '', images: Array.isArray(item.images) ? item.images : [], brand: item.brand || '', discountPercentage: Number(item.discountPercentage) || 0 };
}

async function request(path) {
  let response;
  try { response = await fetch(`${API_BASE}${path}`); }
  catch (error) { throw new Error(`Network error while contacting the product catalog: ${error.message}`); }
  if (!response.ok) throw new Error(`Product catalog returned HTTP ${response.status}.`);
  try { return await response.json(); } catch { throw new Error('Product catalog returned unreadable data.'); }
}

export async function fetchProducts() {
  const data = await request('/products?limit=200&select=id,title,description,price,category,rating,stock,thumbnail,images,brand,discountPercentage');
  if (!Array.isArray(data.products)) throw new Error('Product catalog response did not include a product list.');
  return data.products.map(normalizeProduct).filter(product => TECH_CATEGORIES.includes(product.category));
}
export async function fetchProduct(id) { const item = await request(`/products/${encodeURIComponent(id)}`); return normalizeProduct(item); }
export async function fetchCategories() { const list = await request('/products/category-list'); if (!Array.isArray(list)) throw new Error('Could not read product categories.'); return list; }
