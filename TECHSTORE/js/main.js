import { fetchProducts, fetchProduct, fetchCategories } from './api.js';
import { PRODUCT_PAGE_SIZE } from './config.js';
import { addToCart, getCart, setQuantity, removeFromCart, clearCart, cartTotals } from './cart.js';
import { getWishlist, toggleWishlist, removeWishlist } from './wishlist.js';
import { getUserRating, saveUserRating } from './ratings.js';
import { productCard, attachImageFallbacks, starText } from './products.js';
import { money, escapeHTML, slugLabel, readJSON, writeJSON, setImageFallback } from './utils.js';
import { renderShell, toast, setNavUser } from './navigation.js';
import { initContactForm, initNewsletter } from './contact.js';
import { observeAuth, registerEmail, loginEmail, loginGoogle, logout, friendlyAuthError, showAuthMessage } from './auth.js';
import { firebaseReady } from './firebase.js';

const page=document.documentElement.dataset.page;
const app={ products:[], productMap:new Map(), filtered:[], visible:PRODUCT_PAGE_SIZE, product:null, authUser:null };
renderShell(); document.body.dataset.theme=document.documentElement.dataset.theme||'light';
initNewsletter(); initContactForm();
observeAuth((user,error)=>{
  app.authUser=user||null; setNavUser(user);
  if(error && page==='account') showAuthMessage(`${friendlyAuthError(error)} Open documentation/FIREBASE_SETUP.md to configure the project.`);
  if(page==='account') renderAccountUser(user);
});

function rememberProduct(product) {
  const old=readJSON('techstore.recent.v1',[]); const list=Array.isArray(old)?old.filter(item=>Number(item.id)!==Number(product.id)):[];
  list.unshift({id:product.id,title:product.title,price:product.price,thumbnail:product.thumbnail,category:product.category,rating:product.rating});
  writeJSON('techstore.recent.v1',list.slice(0,8));
}
function setProducts(products) { app.products=products; app.productMap=new Map(products.map(p=>[Number(p.id),p])); }
async function loadCatalog() {
  try { setProducts(await fetchProducts()); return app.products; }
  catch(error) { console.error(error); throw error; }
}
function renderHome() {
  const feature=document.querySelector('#featured-products'); if(feature){const picks=[...app.products].sort((a,b)=>b.rating-a.rating).slice(0,4);feature.innerHTML=picks.map(p=>productCard(p)).join('');attachImageFallbacks(feature);}
  const best=document.querySelector('#best-products');if(best){const picks=[...app.products].sort((a,b)=>b.rating-a.rating||b.stock-a.stock).slice(4,8);best.innerHTML=picks.map(p=>productCard(p)).join('');attachImageFallbacks(best);}
  const newest=document.querySelector('#new-products'); if(newest){const picks=[...app.products].sort((a,b)=>b.id-a.id).slice(0,4);newest.innerHTML=picks.map(p=>productCard(p)).join('');attachImageFallbacks(newest);}
  const recent=readJSON('techstore.recent.v1',[]); const section=document.querySelector('#recent-section');const target=document.querySelector('#recent-products');if(section&&target&&Array.isArray(recent)&&recent.length){section.classList.remove('hidden');target.innerHTML=recent.slice(0,4).map(p=>productCard(p)).join('');attachImageFallbacks(target);}
}
function queryShop() {
  const term=(document.querySelector('#product-search')?.value||'').trim().toLowerCase();
  const category=document.querySelector('#category-filter')?.value||'';
  const min=document.querySelector('#min-price')?.value; const max=document.querySelector('#max-price')?.value;
  const sort=document.querySelector('#sort-filter')?.value||'featured';
  let list=app.products.filter(p=>(!term||`${p.title} ${p.description} ${p.category} ${p.brand}`.toLowerCase().includes(term))&&(!category||p.category===category)&&(!min||p.price>=Number(min))&&(!max||p.price<=Number(max)));
  if(sort==='price-asc')list.sort((a,b)=>a.price-b.price);else if(sort==='price-desc')list.sort((a,b)=>b.price-a.price);else if(sort==='rating')list.sort((a,b)=>b.rating-a.rating);else if(sort==='newest')list.sort((a,b)=>b.id-a.id);else list.sort((a,b)=>b.rating-a.rating);
  app.filtered=list; app.visible=PRODUCT_PAGE_SIZE; renderShop();
}
function renderShop() {
  const grid=document.querySelector('#shop-products'); const summary=document.querySelector('#results-summary'); const more=document.querySelector('#load-more'); if(!grid)return;
  const items=app.filtered.slice(0,app.visible);
  grid.innerHTML=items.length?items.map(p=>productCard(p)).join(''):`<div class="empty-state"><span class="empty-icon">⌕</span><h2>No products found</h2><p>Try another search or clear some filters.</p><button class="button button-outline" data-action="clear-shop">Clear filters</button></div>`;
  attachImageFallbacks(grid); if(summary)summary.textContent=`Showing ${items.length} of ${app.filtered.length} products`;
  if(more){more.classList.toggle('hidden',app.visible>=app.filtered.length);more.disabled=app.visible>=app.filtered.length;}
}
async function initShop() {
  const grid=document.querySelector('#shop-products'); const errorBox=document.querySelector('#shop-error');
  const retry=async()=>{grid.innerHTML='<div class="loading-state"><span class="spinner"></span>Loading products…</div>';errorBox.classList.add('hidden');try{setProducts(await loadCatalog());const categories=[...new Set(app.products.map(p=>p.category))].sort();const select=document.querySelector('#category-filter');select.innerHTML='<option value="">All categories</option>'+categories.map(c=>`<option value="${escapeHTML(c)}">${escapeHTML(slugLabel(c))}</option>`).join('');const params=new URLSearchParams(location.search);if(params.has('category'))select.value=params.get('category');if(params.has('sort'))document.querySelector('#sort-filter').value=params.get('sort');queryShop();}catch(e){grid.innerHTML='';errorBox.classList.remove('hidden');document.querySelector('#results-summary').textContent='Catalog unavailable';}};
  await retry();
  ['product-search','category-filter','sort-filter','min-price','max-price'].forEach(id=>document.querySelector(`#${id}`)?.addEventListener(id==='product-search'?'input':'change',queryShop));
  document.querySelector('#load-more')?.addEventListener('click',()=>{app.visible+=PRODUCT_PAGE_SIZE;renderShop();});
  document.querySelector('#clear-filters')?.addEventListener('click',()=>{document.querySelector('#product-search').value='';document.querySelector('#category-filter').value='';document.querySelector('#sort-filter').value='featured';document.querySelector('#min-price').value='';document.querySelector('#max-price').value='';queryShop();});
  document.querySelector('#retry-products')?.addEventListener('click',retry);
  document.querySelector('#filter-toggle')?.addEventListener('click',()=>{const panel=document.querySelector('.price-filters');const hidden=panel.classList.toggle('hidden');document.querySelector('#filter-toggle').textContent=hidden?'Filters':'Hide filters';});
}
function renderDetail(product) {
  const host=document.querySelector('#detail-content'); if(!host)return;
  if(!product){host.innerHTML=`<div class="empty-state"><span class="empty-icon">⌁</span><h2>Product not found</h2><p>Try browsing the full catalog.</p><a class="button button-dark" href="shop.html">Back to shop</a></div>`;return;}
  app.product=product; rememberProduct(product); const own=getUserRating(product.id); const stock=product.stock===null?'Availability varies':product.stock>0?`${product.stock} in stock`:'Currently unavailable';
  host.innerHTML=`<section class="detail-layout"><div class="detail-image-wrap"><img src="${escapeHTML(product.thumbnail||'assets/images/product-placeholder.svg')}" alt="${escapeHTML(product.title)}"></div><div class="detail-copy"><span class="eyebrow">${escapeHTML(slugLabel(product.category))}${product.brand?` · ${escapeHTML(product.brand)}`:''}</span><h1>${escapeHTML(product.title)}</h1><div class="detail-rating-line"><span class="stars">${starText(product.rating)}</span><strong>${Number(product.rating).toFixed(1)}</strong><span>API catalog rating · ${escapeHTML(String(product.stock??'—'))} stock reported</span></div><div class="detail-price">${money(product.price)}</div><p class="detail-description">${escapeHTML(product.description)}</p><p class="stock-note">${escapeHTML(stock)}</p><div class="detail-controls"><label class="quantity-control" aria-label="Quantity"><button data-action="detail-minus" type="button" aria-label="Decrease quantity">−</button><input id="detail-quantity" type="number" min="1" max="99" value="1" aria-label="Quantity"><button data-action="detail-plus" type="button" aria-label="Increase quantity">+</button></label><button class="button button-dark" data-action="detail-add" type="button">Add to cart · ${money(product.price)}</button></div><div class="detail-meta">Product ID: ${product.id} · Prices shown in USD · API catalog data</div><div class="rating-box"><h3>Rate this product</h3><p class="rating-feedback">Your rating is saved in this browser and shown separately from the catalog rating.</p><div class="rating-choice" role="group" aria-label="Rate this product">${[1,2,3,4,5].map(n=>`<button type="button" data-action="rate" data-rating="${n}" aria-label="Rate ${n} out of 5" aria-pressed="${own===n}" class="${own>=n?'selected':''}">★</button>`).join('')}</div><p class="rating-feedback" id="rating-feedback">${own?`Your rating: ${own} out of 5`:'Choose 1 to 5 stars'}</p></div></div></section>`;
  document.querySelector('#breadcrumb-current').textContent=product.title; setImageFallback(host.querySelector('img'));
  const related=app.products.filter(p=>p.category===product.category&&p.id!==product.id).slice(0,4);const relatedHost=document.querySelector('#related-products');if(relatedHost){relatedHost.innerHTML=related.map(p=>productCard(p)).join('');attachImageFallbacks(relatedHost);}
}
function renderDetailError(error) {
  const host=document.querySelector('#detail-content'); if(!host)return;
  host.innerHTML=`<div class="empty-state"><span class="empty-icon">⌁</span><h2>Product details unavailable</h2><p>${escapeHTML(error?.message||'The product could not be loaded right now.')}</p><button id="retry-detail" class="button button-dark">Try again</button></div>`;
  document.querySelector('#retry-detail')?.addEventListener('click',()=>initDetail(app.products));
}
function renderCart() {
  const host=document.querySelector('#cart-content'); if(!host)return; const cart=getCart(); const totals=cartTotals(cart);const label=document.querySelector('#cart-count-label');if(label)label.textContent=`${totals.count} ${totals.count===1?'item':'items'} in your cart`;
  if(!cart.length){host.innerHTML=`<div class="empty-state"><span class="empty-icon">▱</span><h2>Your cart is taking a breather</h2><p>When you find something you like, it’ll be waiting here.</p><a href="shop.html" class="button button-dark">Continue shopping</a></div>`;return;}
  host.innerHTML=`<div class="cart-layout"><div class="cart-items">${cart.map(item=>`<article class="cart-row"><img class="cart-thumb" src="${escapeHTML(item.thumbnail||'assets/images/product-placeholder.svg')}" alt="${escapeHTML(item.title)}"><div class="cart-product"><h3>${escapeHTML(item.title)}</h3><small>${escapeHTML(slugLabel(item.category))}</small><div class="cart-row-actions"><label class="quantity-control" aria-label="Quantity for ${escapeHTML(item.title)}"><button data-action="cart-minus" data-id="${item.id}" aria-label="Decrease quantity">−</button><input value="${item.quantity}" readonly aria-label="Quantity"><button data-action="cart-plus" data-id="${item.id}" aria-label="Increase quantity">+</button></label><button class="remove-button" data-action="remove-cart" data-id="${item.id}">Remove</button></div></div><strong class="cart-price">${money(item.price*item.quantity)}</strong></article>`).join('')}</div><aside class="order-summary"><h2>Order summary</h2><div class="summary-line"><span>Subtotal</span><strong>${money(totals.subtotal)}</strong></div><div class="summary-line"><span>Shipping</span><strong>${totals.shipping?money(totals.shipping):'Free'}</strong></div><div class="summary-line total"><span>Estimated total</span><strong>${money(totals.total)}</strong></div><div class="shipping-note">${totals.subtotal>=100?'You qualify for demo free shipping.':`Demo shipping is ${money(7.95)} under ${money(100)}.`}</div><button class="button button-dark full-width" data-action="checkout">Continue to demo checkout</button><button class="text-link cart-clear" data-action="clear-cart">Clear cart</button></aside></div>`;
  attachImageFallbacks(host);
}
function renderWishlist() {
  const host=document.querySelector('#wishlist-products');const empty=document.querySelector('#wishlist-empty');if(!host)return;const items=getWishlist();
  if(!items.length){host.innerHTML='';empty.classList.remove('hidden');return;}empty.classList.add('hidden');host.innerHTML=items.map(p=>productCard(p,{removeWishlist:true})).join('');attachImageFallbacks(host);
}
function compareIds(){const ids=readJSON('techstore.compare.v1',[]);return Array.isArray(ids)?ids.map(Number).slice(0,3):[];}
function renderCompareBar(){let bar=document.querySelector('#compare-bar');if(!bar){bar=document.createElement('div');bar.id='compare-bar';document.body.append(bar);}const ids=compareIds();bar.className=`compare-bar ${ids.length?'':'hidden'}`;bar.innerHTML=`<span>${ids.length} of 3 selected to compare</span><button data-action="open-compare" ${ids.length<2?'disabled':''}>Compare${ids.length<2?' (choose 2)':''}</button><button data-action="clear-compare">Clear</button>`;}
async function openCompare(){const ids=compareIds();if(ids.length<2)return;const products=await Promise.all(ids.map(async id=>app.productMap.get(id)||getWishlist().find(p=>p.id===id)||fetchProduct(id).catch(()=>null)));const valid=products.filter(Boolean);const modal=document.createElement('div');modal.className='modal-backdrop';modal.id='compare-modal';modal.innerHTML=`<div class="modal-card compare-modal-card" role="dialog" aria-modal="true" aria-labelledby="compare-title"><button class="modal-close" data-action="close-compare" aria-label="Close">×</button><span class="eyebrow">SIDE BY SIDE</span><h2 id="compare-title">Product comparison</h2><div class="comparison-table"><div class="comparison-row"><strong>Product</strong>${valid.map(p=>`<span>${escapeHTML(p.title)}</span>`).join('')}</div><div class="comparison-row"><strong>Price</strong>${valid.map(p=>`<span>${money(p.price)}</span>`).join('')}</div><div class="comparison-row"><strong>Category</strong>${valid.map(p=>`<span>${escapeHTML(slugLabel(p.category))}</span>`).join('')}</div><div class="comparison-row"><strong>Catalog rating</strong>${valid.map(p=>`<span>${Number(p.rating||0).toFixed(1)} / 5</span>`).join('')}</div><div class="comparison-row"><strong>Stock</strong>${valid.map(p=>`<span>${p.stock??'Not listed'}</span>`).join('')}</div></div></div>`;modal.addEventListener('click',event=>{if(event.target===modal)modal.remove();});document.body.append(modal);}
function bindGlobalActions(){document.addEventListener('click',async event=>{const button=event.target.closest('[data-action]');if(!button)return;const action=button.dataset.action;const id=Number(button.dataset.id);const product=app.productMap.get(id)||getWishlist().find(p=>Number(p.id)===id);
  if(action==='add'){if(product){addToCart(product);toast(`${product.title} added to your cart.`);}else toast('Product details are not available yet.','error');}
  if(action==='wishlist'&&product){const added=toggleWishlist(product);button.classList.toggle('active',added);button.textContent=added?'♥':'♡';button.setAttribute('aria-label',added?'Remove from wishlist':'Add to wishlist');toast(added?'Saved to your wishlist.':'Removed from your wishlist.');}
  if(action==='remove-wishlist'){removeWishlist(id);renderWishlist();toast('Removed from your wishlist.');}
  if(action==='compare'){let ids=compareIds();ids=ids.includes(id)?ids.filter(x=>x!==id):ids.length<3?[...ids,id]:(toast('Compare up to three products at a time.'),ids);writeJSON('techstore.compare.v1',ids);renderCompareBar();}
  if(action==='detail-add'&&app.product){const input=document.querySelector('#detail-quantity');const qty=Math.max(1,Math.min(99,Math.floor(Number(input.value)||1)));addToCart(app.product,qty);toast('Product added to your cart.');}
  if(action==='detail-minus'||action==='detail-plus'){const input=document.querySelector('#detail-quantity');const n=Math.floor(Number(input.value)||1);input.value=String(Math.max(1,Math.min(99,n+(action==='detail-plus'?1:-1))));}
  if(action==='rate'&&app.product){const n=Number(button.dataset.rating);if(saveUserRating(app.product.id,n)){document.querySelectorAll('.rating-choice button').forEach(star=>{const selected=Number(star.dataset.rating)<=n;star.classList.toggle('selected',selected);star.setAttribute('aria-pressed',String(Number(star.dataset.rating)===n));});document.querySelector('#rating-feedback').textContent=`Your rating: ${n} out of 5`;toast('Your rating was saved on this device.');}}
  if(action==='cart-minus'||action==='cart-plus'){const item=getCart().find(x=>x.id===id);if(item)setQuantity(id,Math.max(1,item.quantity+(action==='cart-plus'?1:-1)));renderCart();}
  if(action==='remove-cart'){removeFromCart(id);renderCart();toast('Item removed from your cart.');}
  if(action==='clear-cart'){clearCart();renderCart();toast('Your cart has been cleared.');}
  if(action==='checkout'){if(!getCart().length){toast('Add a product before checkout.','error');return;}const totals=cartTotals();document.querySelector('#checkout-summary').innerHTML=`<div class="summary-line"><span>${totals.count} items</span><strong>${money(totals.subtotal)}</strong></div><div class="summary-line"><span>Shipping</span><strong>${totals.shipping?money(totals.shipping):'Free'}</strong></div><div class="summary-line total"><span>Demo total</span><strong>${money(totals.total)}</strong></div>`;document.querySelector('#checkout-modal').classList.remove('hidden');}
  if(action==='close-checkout')document.querySelector('#checkout-modal')?.classList.add('hidden');
  if(action==='finish-checkout'){clearCart();document.querySelector('#checkout-modal').classList.add('hidden');renderCart();toast('Demo checkout complete. No payment was taken.');}
  if(action==='open-compare')await openCompare();
  if(action==='clear-compare'){writeJSON('techstore.compare.v1',[]);renderCompareBar();}
  if(action==='close-compare'||(event.target.id==='compare-modal'))document.querySelector('#compare-modal')?.remove();
  if(action==='clear-shop'){document.querySelector('#clear-filters')?.click();}
});
  document.addEventListener('cart:changed',()=>{if(page==='cart')renderCart();});document.addEventListener('wishlist:changed',()=>{if(page==='wishlist')renderWishlist();});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){document.querySelector('#checkout-modal')?.classList.add('hidden');document.querySelector('#compare-modal')?.remove();}});
}
function initAuthPage(){const form=document.querySelector('#auth-form');if(!form)return;let mode='login';const setMode=next=>{mode=next;const register=mode==='register';document.querySelector('#login-tab').classList.toggle('active',!register);document.querySelector('#register-tab').classList.toggle('active',register);document.querySelector('#login-tab').setAttribute('aria-selected',String(!register));document.querySelector('#register-tab').setAttribute('aria-selected',String(register));document.querySelector('#name-field').classList.toggle('hidden',!register);document.querySelector('#password-hint').classList.toggle('hidden',!register);document.querySelector('#auth-submit').textContent=register?'Create account':'Sign in';document.querySelector('#auth-password').autocomplete=register?'new-password':'current-password';};
  document.querySelector('#login-tab').addEventListener('click',()=>setMode('login'));document.querySelector('#register-tab').addEventListener('click',()=>setMode('register'));
  document.querySelector('#toggle-password').addEventListener('click',event=>{const input=document.querySelector('#auth-password');const show=input.type==='password';input.type=show?'text':'password';event.currentTarget.textContent=show?'Hide':'Show';event.currentTarget.setAttribute('aria-label',show?'Hide password':'Show password');});
  form.addEventListener('submit',async event=>{event.preventDefault();const email=document.querySelector('#auth-email').value.trim();const password=document.querySelector('#auth-password').value;const name=document.querySelector('#auth-name').value.trim();if(!form.reportValidity())return;if(mode==='register'&&password.length<6){showAuthMessage('Use a password with at least 6 characters.');return;}const submit=document.querySelector('#auth-submit');submit.disabled=true;submit.textContent=mode==='register'?'Creating account…':'Signing in…';try{if(mode==='register')await registerEmail(email,password,name);else await loginEmail(email,password);showAuthMessage(mode==='register'?'Your account is ready. Welcome to TECHSTORE.':'You are signed in. Welcome back.',true);form.reset();}catch(error){showAuthMessage(friendlyAuthError(error));}finally{submit.disabled=false;submit.textContent=mode==='register'?'Create account':'Sign in';}});
  document.querySelector('#google-signin').addEventListener('click',async event=>{const button=event.currentTarget;button.disabled=true;button.textContent='Connecting to Google…';try{await loginGoogle();showAuthMessage('Google sign-in completed.',true);}catch(error){showAuthMessage(friendlyAuthError(error));}finally{button.disabled=false;button.innerHTML='<span class="google-mark">G</span> Continue with Google';}});
}
function renderAccountUser(user){const panel=document.querySelector('#signed-in-panel');if(!panel)return;const form=document.querySelector('#auth-form');const signed=Boolean(user);panel.classList.toggle('hidden',!signed);if(form)form.classList.toggle('hidden',signed);document.querySelector('.auth-tabs')?.classList.toggle('hidden',signed);document.querySelector('.auth-divider')?.classList.toggle('hidden',signed);document.querySelector('#google-signin')?.classList.toggle('hidden',signed);document.querySelector('.auth-footnote')?.classList.toggle('hidden',signed);if(signed){const display=escapeHTML(user.displayName||user.email||'TECHSTORE customer');panel.innerHTML=`<div class="signed-in-content"><div class="signed-avatar">${escapeHTML((user.displayName||user.email||'T').slice(0,1).toUpperCase())}</div><span class="eyebrow">SIGNED IN</span><h2>Welcome, ${display}</h2><p>Your account is connected with Firebase Authentication.</p><button id="logout-button" class="button button-outline">Sign out</button></div>`;document.querySelector('#logout-button').onclick=async()=>{try{await logout();toast('You have signed out.');}catch(error){showAuthMessage(friendlyAuthError(error));}};}else{panel.innerHTML='';form?.classList.remove('hidden');document.querySelector('.auth-tabs')?.classList.remove('hidden');document.querySelector('.auth-divider')?.classList.remove('hidden');document.querySelector('#google-signin')?.classList.remove('hidden');document.querySelector('.auth-footnote')?.classList.remove('hidden');}}
bindGlobalActions(); renderCompareBar();
if(page==='account')initAuthPage();
if(page==='cart'){renderCart();document.querySelector('#checkout-modal')?.addEventListener('click',event=>{if(event.target.id==='checkout-modal')event.currentTarget.classList.add('hidden');});}
if(page==='wishlist')renderWishlist();
if(page==='home'||page==='shop'||page==='detail'||page==='wishlist'){
  loadCatalog().then(products=>{
    if(page==='home')renderHome();
    if(page==='shop'){setProducts(products);initShopAfterLoaded();}
    if(page==='detail')initDetail(products);
    if(page==='wishlist'){setProducts(products);renderWishlist();}
  }).catch(error=>{
    if(page==='home'){const errorCard=`<div class="empty-state"><h2>Catalog unavailable</h2><p>${escapeHTML(error.message)}</p><a class="button button-dark" href="shop.html">Retry in the shop</a></div>`;['#featured-products','#best-products','#new-products'].forEach(selector=>{const target=document.querySelector(selector);if(target)target.innerHTML=errorCard;});}
    if(page==='shop')initShop();
    if(page==='detail')renderDetailError(error);
  });
}
function initShopAfterLoaded(){const select=document.querySelector('#category-filter');const categories=[...new Set(app.products.map(p=>p.category))].sort();select.innerHTML='<option value="">All categories</option>'+categories.map(c=>`<option value="${escapeHTML(c)}">${escapeHTML(slugLabel(c))}</option>`).join('');const params=new URLSearchParams(location.search);if(params.has('category'))select.value=params.get('category');if(params.has('sort'))document.querySelector('#sort-filter').value=params.get('sort');queryShop();['product-search','category-filter','sort-filter','min-price','max-price'].forEach(id=>document.querySelector(`#${id}`)?.addEventListener(id==='product-search'?'input':'change',queryShop));document.querySelector('#load-more')?.addEventListener('click',()=>{app.visible+=PRODUCT_PAGE_SIZE;renderShop();});document.querySelector('#clear-filters')?.addEventListener('click',()=>{document.querySelector('#product-search').value='';select.value='';document.querySelector('#sort-filter').value='featured';document.querySelector('#min-price').value='';document.querySelector('#max-price').value='';queryShop();});document.querySelector('#retry-products')?.addEventListener('click',()=>location.reload());document.querySelector('#filter-toggle')?.addEventListener('click',()=>{const panel=document.querySelector('.price-filters');const hidden=panel.classList.toggle('hidden');document.querySelector('#filter-toggle').textContent=hidden?'Filters':'Hide filters';});}
async function initDetail(products){const params=new URLSearchParams(location.search);const id=params.get('id');if(!id||!/^\d+$/.test(id)){renderDetail(null);return;}let product=products.find(item=>item.id===Number(id));if(!product){try{product=await fetchProduct(id);}catch(error){console.error(error);renderDetailError(error);return;}}renderDetail(product);}
