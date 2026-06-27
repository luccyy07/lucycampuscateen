import { getState, setState, changeQty, getCartTotal, getCartCount, placeOrder } from '../store.js';
import { MENU, CANTEENS } from '../data/index.js';
import { toast } from '../utils.js';

let checkoutOpen = false;

export function mountGirlOrder(container) {
  render(container);
}

function render(container) {
  const { activeCanteen, activeMenuTab, cart } = getState();
  const c = CANTEENS[activeCanteen];
  const menuItems = MENU[activeCanteen][activeMenuTab] || [];
  const cartCount = getCartCount();
  const cartTotal = getCartTotal(getAllItems());

  container.innerHTML = `
    <!-- Canteen selector -->
    <div class="canteen-selector">
      ${Object.values(CANTEENS).map(can => `
        <button class="canteen-tab ${activeCanteen === can.id ? 'sel-' + can.id : ''}" data-canteen="${can.id}">
          <div class="canteen-tab-name">${can.emoji} ${can.name}</div>
          <div class="canteen-tab-loc">${can.location}</div>
          <span class="canteen-tab-badge ${can.badgeClass}">${can.id === 'main' ? 'Near Hostel' : 'Main Gate'}</span>
        </button>
      `).join('')}
    </div>

    <!-- Menu category tabs -->
    <div class="menu-tabs">
      <button class="menu-tab ${activeMenuTab === 'snacks' ? c.menuTabSel : ''}" data-tab="snacks">🍟 Snacks</button>
      <button class="menu-tab ${activeMenuTab === 'drinks' ? c.menuTabSel : ''}" data-tab="drinks">🥤 Drinks</button>
    </div>

    <!-- Menu grid -->
    <div class="menu-grid">
      ${menuItems.map(item => {
        const qty = cart[item.id] || 0;
        return `
        <div class="menu-card ${qty > 0 ? 'has-qty ' + c.colorClass : ''}">
          <div class="menu-emoji">${item.emoji}</div>
          <div class="menu-name">${item.name}</div>
          <div class="menu-price">₹${item.price}</div>
          <div class="qty-row">
            <button class="qty-btn" data-id="${item.id}" data-delta="-1">−</button>
            <span class="qty-num ${c.colorClass}">${qty || '0'}</span>
            <button class="qty-btn" data-id="${item.id}" data-delta="1">+</button>
          </div>
        </div>`;
      }).join('')}
    </div>

    <!-- Cart bar -->
    ${cartCount > 0 ? `
    <div class="cart-sticky">
      <div class="cart-bar ${c.colorClass}" id="cart-bar">
        <div class="cart-bar-left">
          <div class="cart-bar-label">🛒 ${cartCount} item${cartCount > 1 ? 's' : ''} · ₹${cartTotal}</div>
          <div class="cart-bar-sub">Order from ${c.name}</div>
        </div>
        <span class="cart-bar-arrow">→</span>
      </div>
    </div>` : ''}
  `;

  // Canteen switch
  container.querySelectorAll('[data-canteen]').forEach(btn => {
    btn.addEventListener('click', () => {
      setState({ activeCanteen: btn.dataset.canteen, cart: {}, activeMenuTab: 'snacks' });
      render(container);
    });
  });

  // Menu tab switch
  container.querySelectorAll('[data-tab]').forEach(btn => {
    btn.addEventListener('click', () => {
      setState({ activeMenuTab: btn.dataset.tab });
      render(container);
    });
  });

  // Qty buttons
  container.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      changeQty(btn.dataset.id, parseInt(btn.dataset.delta));
      render(container);
    });
  });

  // Cart bar → checkout
  const cartBar = container.querySelector('#cart-bar');
  if (cartBar) cartBar.addEventListener('click', () => openCheckout(container));
}

function getAllItems() {
  const { activeCanteen } = getState();
  return [...MENU[activeCanteen].snacks, ...MENU[activeCanteen].drinks];
}

function openCheckout(container) {
  const { cart, activeCanteen } = getState();
  const c = CANTEENS[activeCanteen];
  const allItems = getAllItems();
  const cartItems = Object.entries(cart).filter(([, q]) => q > 0).map(([id, qty]) => {
    const item = allItems.find(m => m.id === id);
    return { ...item, qty };
  });
  const total = cartItems.reduce((s, i) => s + i.price * i.qty, 0);
  const commission = Math.ceil(total * 0.12);

  // Create modal
  let modal = document.getElementById('checkout-modal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'checkout-modal';
    modal.className = 'modal-backdrop';
    document.getElementById('app').appendChild(modal);
  }

  modal.innerHTML = `
    <div class="modal-sheet">
      <div class="modal-handle"></div>
      <div class="modal-title">Review your order</div>
      <div class="modal-sub">From ${c.emoji} ${c.name}</div>
      ${cartItems.map(i => `
        <div class="checkout-item">
          <span class="checkout-item-name">${i.emoji} ${i.name} × ${i.qty}</span>
          <span class="checkout-item-price">₹${i.price * i.qty}</span>
        </div>`).join('')}
      <div class="checkout-total-row">
        <span>Total</span><span>₹${total}</span>
      </div>
      <div class="commission-hint">
        🏃 A runner near ${c.name} will earn <strong>${commission} pts</strong> by delivering this to you.
      </div>
      <div class="field" style="margin-bottom:1rem">
        <label>Note for runner (optional)</label>
        <input id="order-note" type="text" placeholder="e.g. no spice, extra ketchup" />
      </div>
      <div style="display:flex;gap:10px">
        <button class="btn btn-outline" id="checkout-back">Back</button>
        <button class="btn ${c.btnClass}" id="checkout-confirm">Place order</button>
      </div>
    </div>
  `;

  modal.classList.add('open');

  modal.querySelector('#checkout-back').onclick = () => modal.classList.remove('open');
  modal.querySelector('#checkout-confirm').onclick = () => {
    const note = modal.querySelector('#order-note').value.trim();
    const { cart, activeCanteen } = getState();
    const allItems = getAllItems();
    const items = Object.entries(cart).filter(([, q]) => q > 0).map(([id, qty]) => {
      const item = allItems.find(m => m.id === id);
      return { name: item.name, qty };
    });
    placeOrder(items, total, note, activeCanteen);
    modal.classList.remove('open');
    toast('Order placed! A runner will pick it up soon 🏃', 'success');
    render(container);
  };

  modal.addEventListener('click', e => {
    if (e.target === modal) modal.classList.remove('open');
  });
}
