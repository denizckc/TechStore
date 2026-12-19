import { escapeHTML, money, slugLabel, setImageFallback } from './utils.js';
import { hasWishlisted } from './wishlist.js';
import { getUserRating } from './ratings.js';

export function productCard(product, options={}) {
  const id=Number(product.id); const wished=hasWishlisted(id); const userRating=getUserRating(id);
  const price=money(product.price); const rating=Number(product.rating)||0;
  const actions=options.removeWishlist ? `<button class="round-action active" data-action="remove-wishlist" data-id="${id}" aria-label="Remove ${escapeHTML(product.title)} from wishlist">♥</button>` : `<button class="round-action ${wished?'active':''}" data-action="wishlist" data-id="${id}" aria-label="${wished?'Remove from':'Add to'} wishlist">${wished?'♥':'♡'}</button>`;
  return `<article class="product-card"><a class="product-image-wrap" href="product-detail.html?id=${id}" aria-label="View ${escapeHTML(product.title)}"><img class="product-image" src="${escapeHTML(product.thumbnail||'assets/images/product-placeholder.svg')}" alt="${escapeHTML(product.title)}" loading="lazy"><span class="product-badge">${escapeHTML(slugLabel(product.category))}</span></a><div class="product-card-actions">${actions}<button class="round-action" data-action="compare" data-id="${id}" aria-label="Add ${escapeHTML(product.title)} to compare" title="Compare">⇄</button></div><div class="product-info"><span class="product-category">${escapeHTML(slugLabel(product.category))}</span><a class="product-title" href="product-detail.html?id=${id}">${escapeHTML(product.title)}</a><div class="product-rating"><span class="stars" aria-label="API rating ${rating.toFixed(1)} out of 5">${starText(rating)}</span><span>${rating.toFixed(1)} API${userRating?` · You ${userRating}/5`:''}</span></div><div class="product-bottom"><strong class="product-price">${price}</strong><button class="add-mini" data-action="add" data-id="${id}">Add to cart</button></div></div></article>`;
}
export function attachImageFallbacks(root=document) { root.querySelectorAll('img.product-image,img.cart-thumb,.detail-image-wrap img').forEach(setImageFallback); }
export function starText(rating) { const whole=Math.max(0,Math.min(5,Math.round(Number(rating)||0))); return '★'.repeat(whole)+'☆'.repeat(5-whole); }
