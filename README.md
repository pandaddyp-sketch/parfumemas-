'use strict';
(() => {
  const products = Array.isArray(window.PARFUMEMAS_PRODUCTS) ? window.PARFUMEMAS_PRODUCTS : [];
  const $ = (s) => document.querySelector(s);
  const money = (n) => new Intl.NumberFormat('ru-RU').format(n) + ' сум';
  const STORAGE_KEY = 'parfumemas_cart_v1';
  // Пока бот не создан, заказы отправляются в WhatsApp. Номер взят из прежнего README.
  // Формат: код страны + номер, только цифры.
  const ORDER_WHATSAPP = '998993145844';
  const VOLUMES = [{ml:10, multiplier:1, label:'10 мл'}];
  let cart = loadCart();
  let activeProduct = null;
  let toastTimer;

  function loadCart() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(saved) ? saved.filter(x => products.some(p => p.id === x.id) && Number.isInteger(x.qty) && x.qty > 0) : [];
    } catch { return []; }
  }
  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch {}
  }
  function productById(id) { return products.find(p => p.id === Number(id)); }
  function imageMarkup(p, extraClass='') {
    return `<div class="product-image ${extraClass}">
      <div class="placeholder-flacon" aria-hidden="true">P</div>
      <img src="${escapeAttr(p.image)}" alt="${escapeAttr(p.name)} — ${escapeAttr(p.brand)}" loading="lazy"
        onerror="this.classList.add('is-placeholder')"
        onload="this.classList.remove('is-placeholder')">
      <span class="image-hint">ФОТО ТОВАРА</span>
    </div>`;
  }
  function escapeHtml(s) {
    return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }
  function escapeAttr(s) { return escapeHtml(s); }

  function renderProducts() {
    const query = $('#searchInput').value.trim().toLocaleLowerCase('ru');
    const category = $('#categoryFilter').value;
    const sort = $('#sortSelect').value;
    let list = products.filter(p => (p.name + ' ' + p.brand).toLocaleLowerCase('ru').includes(query) && (category === 'all' || p.category === category));
    if (sort === 'asc') list.sort((a,b) => a.price-b.price);
    if (sort === 'desc') list.sort((a,b) => b.price-a.price);
    if (sort === 'az') list.sort((a,b) => a.name.localeCompare(b.name, 'ru'));
    $('#resultCount').textContent = `Найдено ароматов: ${list.length} из ${products.length}`;
    $('#activeSummary').textContent = category === 'all' ? 'Все ароматы' : category;
    $('#productGrid').innerHTML = list.length ? list.map(p => `
      <article class="product-card">
        <button class="image-button" data-details="${p.id}" aria-label="Подробнее: ${escapeAttr(p.name)}" style="display:block;width:100%;border:0;padding:0;background:none">${imageMarkup(p)}</button>
        <h3 class="product-name">${escapeHtml(p.name)}</h3>
        <p class="product-brand">${escapeHtml(p.brand === '?' ? 'Бренд уточняется' : p.brand)} · ${escapeHtml(p.category.toLowerCase())}</p>
        <div class="product-meta"><span class="product-price">${money(p.price)} <small>/ 10 мл</small></span>
          <div class="product-actions"><button class="details-btn" data-details="${p.id}" aria-label="Подробнее">i</button><button class="add-btn" data-add="${p.id}" aria-label="Добавить ${escapeAttr(p.name)} в корзину">+</button></div>
        </div>
      </article>`).join('') : '<p class="empty-cart">По твоему запросу ничего не найдено. Попробуй изменить фильтры.</p>';
  }
  function addToCart(id) {
    const p = productById(id); if (!p) return;
    const existing = cart.find(x => x.id === p.id);
    if (existing) existing.qty += 1; else cart.push({id:p.id, qty:1});
    saveCart(); renderCart(); showToast(`${p.name} добавлен в корзину`);
  }
  function changeQty(id, delta) {
    const item = cart.find(x => x.id === Number(id)); if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter(x => x.id !== Number(id));
    saveCart(); renderCart();
  }
  function renderCart() {
    const count = cart.reduce((n,x) => n+x.qty, 0);
    const total = cart.reduce((n,x) => { const p=productById(x.id); return n+(p ? p.price*x.qty : 0); }, 0);
    $('#cartCount').textContent = count;
    $('#cartTotal').textContent = money(total);
    $('#cartItems').innerHTML = cart.length ? cart.map(x => {
      const p=productById(x.id); if (!p) return '';
      return `<div class="cart-line"><div><h4>${escapeHtml(p.name)}</h4><small>${escapeHtml(p.brand)} · 10 мл</small>
        <div class="qty-controls"><button data-qty="${p.id}" data-delta="-1" aria-label="Уменьшить">−</button><b>${x.qty}</b><button data-qty="${p.id}" data-delta="1" aria-label="Увеличить">+</button><button class="remove-line" data-remove="${p.id}">Удалить</button></div>
        </div><b class="line-price">${money(p.price*x.qty)}</b></div>`;
    }).join('') : '<div class="empty-cart">Корзина пока пуста.<br>Добавь понравившийся аромат из каталога.</div>';
  }
  function openCart() { $('#cartDrawer').classList.add('open'); $('#overlay').classList.add('open'); $('#cartDrawer').setAttribute('aria-hidden','false'); document.body.classList.add('locked'); }
  function closeCart() { $('#cartDrawer').classList.remove('open'); $('#overlay').classList.remove('open'); $('#cartDrawer').setAttribute('aria-hidden','true'); document.body.classList.remove('locked'); }
  function openModal(id) { $(id).classList.add('open'); $(id).setAttribute('aria-hidden','false'); document.body.classList.add('locked'); }
  function closeModal(id) { $(id).classList.remove('open'); $(id).setAttribute('aria-hidden','true'); document.body.classList.remove('locked'); }
  function showToast(message) { const el=$('#toast'); el.textContent=message; el.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove('show'),2200); }
  function showProduct(id) {
    const p=productById(id); if(!p) return; activeProduct=p;
    $('#productDetails').innerHTML = `${imageMarkup(p,'detail-image')}<span class="detail-category">${escapeHtml(p.category.toUpperCase())}</span><h2>${escapeHtml(p.name)}</h2><p class="detail-brand">${escapeHtml(p.brand === '?' ? 'Бренд уточняется' : p.brand)}</p><p class="detail-price">${money(p.price)} <small>/ 10 мл</small></p><p class="price-note">Фотография появится после загрузки файла товара в папку images. Стоимость и наличие уточняются при подтверждении заказа.</p><button class="gold-btn detail-add" data-add="${p.id}">Добавить в корзину <span>+</span></button>`;
    openModal('#productModal');
  }
  function checkout(event) {
    event.preventDefault();
    $('#formError').textContent = '';
    if (!cart.length) { $('#formError').textContent='Корзина пуста — сначала добавь аромат.'; return; }
    const name=$('#customerName').value.trim(), phone=$('#customerPhone').value.trim();
    if (!name || !phone) { $('#formError').textContent='Укажи имя и номер телефона.'; return; }
    const address=$('#customerAddress').value.trim(), comment=$('#customerComment').value.trim();
    const total=cart.reduce((n,x)=>{const p=productById(x.id);return n+(p?p.price*x.qty:0)},0);
    const lines=['НОВЫЙ ЗАКАЗ — PARFUMEMAS','',...cart.map(x=>{const p=productById(x.id);return `${p.name} (${p.brand}), 10 мл × ${x.qty} — ${money(p.price*x.qty)}`;}),'',`ИТОГО: ${money(total)}`,'',`Имя: ${name}`,`Телефон: ${phone}`,`Адрес: ${address || 'не указан'}`,`Комментарий: ${comment || 'нет'}`,'','Источник: сайт'];
    const url=`https://wa.me/${ORDER_WHATSAPP}?text=${encodeURIComponent(lines.join('\n'))}`;
    const win=window.open(url,'_blank','noopener');
    if (!win) { $('#formError').textContent='Браузер заблокировал новое окно. Разреши открытие ссылок и попробуй снова.'; return; }
    showToast('Заказ подготовлен в WhatsApp. Нажми «Отправить» там.');
  }

  $('#productGrid').addEventListener('click', e => {
    const add=e.target.closest('[data-add]'), details=e.target.closest('[data-details]');
    if(add){addToCart(add.dataset.add); if($('#productModal').classList.contains('open'))closeModal('#productModal');}
    else if(details) showProduct(details.dataset.details);
  });
  $('#cartItems').addEventListener('click', e => {
    const qty=e.target.closest('[data-qty]'), remove=e.target.closest('[data-remove]');
    if(qty) changeQty(qty.dataset.qty, Number(qty.dataset.delta));
    if(remove){cart=cart.filter(x=>x.id!==Number(remove.dataset.remove));saveCart();renderCart();}
  });
  $('#productDetails').addEventListener('click', e => { const b=e.target.closest('[data-add]'); if(b){addToCart(b.dataset.add);closeModal('#productModal');} });
  ['#searchInput','#categoryFilter','#sortSelect'].forEach(sel=>$(sel).addEventListener('input',renderProducts));
  $('#clearFilters').addEventListener('click',()=>{$('#searchInput').value='';$('#categoryFilter').value='all';$('#sortSelect').value='default';renderProducts();});
  $('#cartBtn').addEventListener('click',openCart); $('#closeCart').addEventListener('click',closeCart); $('#overlay').addEventListener('click',closeCart);
  $('#priceBtn').addEventListener('click',()=>openModal('#priceModal')); $('#closePrice').addEventListener('click',()=>closeModal('#priceModal')); $('#closeProduct').addEventListener('click',()=>closeModal('#productModal'));
  ['#priceModal','#productModal'].forEach(sel=>$(sel).addEventListener('click',e=>{if(e.target===$(sel))closeModal(sel)}));
  $('#checkoutForm').addEventListener('submit',checkout);
  $('#menuBtn').addEventListener('click',()=>$('#catalog').scrollIntoView({behavior:'smooth'}));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeCart();closeModal('#priceModal');closeModal('#productModal');}});
  $('#year').textContent=new Date().getFullYear();
  renderProducts(); renderCart();
})();
