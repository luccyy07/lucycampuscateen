import { getState, markDelivered } from '../store.js';
import { CANTEENS } from '../data/index.js';
import { toast } from '../utils.js';

export function mountMyOrders(container, isRunView = false) {
  render(container, isRunView);
}

function render(container, isRunView) {
  const { myOrders, myRuns, currentUser } = getState();
  const items = isRunView ? myRuns : myOrders;

  if (!items.length) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">${isRunView ? '📦' : '🛒'}</div>
        <div class="empty-title">${isRunView ? 'No runs yet' : 'No orders yet'}</div>
        <div class="empty-body">${isRunView
          ? 'Head to the canteen, toggle your location on, and start accepting requests!'
          : 'Browse the menu and place your first order!'
        }</div>
      </div>`;
    return;
  }

  container.innerHTML = `
    <div class="section-label">${isRunView ? 'Your delivery runs' : 'Your orders'}</div>
    <div class="order-list">
      ${items.map(o => orderCard(o, isRunView)).join('')}
    </div>
  `;

  if (isRunView) {
    container.querySelectorAll('[data-deliver]').forEach(btn => {
      btn.addEventListener('click', () => {
        markDelivered(btn.dataset.deliver);
        toast('Marked as delivered! Points already added ✅', 'success');
        render(container, isRunView);
      });
    });
  }
}

function orderCard(o, isRunView) {
  const c = CANTEENS[o.canteen] || CANTEENS.main;
  const statusLabel = {
    pending: '⏳ Pending',
    accepted: '✅ Accepted',
    delivered: '🎉 Delivered',
  }[o.status] || o.status;

  return `
    <div class="order-card">
      <div class="order-card-header">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="order-id">${o.id}</span>
          <span class="canteen-chip ${c.chipClass}">${c.shortName}</span>
        </div>
        <span class="status-pill status-${o.status}">${statusLabel}</span>
      </div>
      <div class="order-items-text">
        ${o.items.map(i => `${i.name} × ${i.qty}`).join(' · ')}
        ${o.note ? `<br><span style="color:var(--sub);font-size:12px">📝 ${o.note}</span>` : ''}
        ${isRunView ? `<br><span style="color:var(--sub);font-size:12px">For: ${o.girl} (${o.dept})</span>` : ''}
      </div>
      <div class="order-card-footer">
        <span class="order-amount">₹${o.total}</span>
        ${isRunView && o.status === 'accepted'
          ? `<button class="btn btn-accent btn-sm" data-deliver="${o.id}">Mark delivered</button>`
          : isRunView && o.status === 'delivered'
            ? `<span class="earn-note">+${o.commission} pts earned</span>`
            : `<span class="earn-note">Runner earns ${o.commission} pts</span>`
        }
      </div>
    </div>`;
}
