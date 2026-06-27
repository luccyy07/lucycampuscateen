import { getState, toggleNearCanteen, acceptOrder } from '../store.js';
import { CANTEENS } from '../data/index.js';
import { initials, toast } from '../utils.js';

export function mountBoyRunner(container) {
  render(container);
}

function render(container) {
  const { currentUser, pendingRequests } = getState();
  const isNear = currentUser.nearCanteen;
  const open = pendingRequests.filter(o => o.status === 'pending');

  container.innerHTML = `
    <!-- Location toggle -->
    <div class="location-card">
      <button class="sw ${isNear ? 'on' : ''}" id="loc-sw" aria-label="Toggle near canteen"></button>
      <div class="loc-toggle-wrap">
        <div class="loc-toggle-title">${isNear ? '📍 You are near a canteen' : 'Not near a canteen'}</div>
        <div class="loc-toggle-sub">${isNear
          ? 'Girls can see you. Accept requests below.'
          : 'Toggle on when you\'re at Campus Canteen or Shiv Sagar.'
        }</div>
      </div>
    </div>

    ${isNear ? `
      <div class="section-label">Open requests (${open.length})</div>
      ${open.length === 0
        ? `<div class="empty-state">
            <div class="empty-icon">✨</div>
            <div class="empty-title">All clear!</div>
            <div class="empty-body">No open requests right now.<br>Check back in a bit.</div>
          </div>`
        : open.map(o => requestCard(o)).join('')
      }
    ` : `
      <div class="empty-state">
        <div class="empty-icon">🏪</div>
        <div class="empty-title">Head to the canteen</div>
        <div class="empty-body">Walk to Campus Canteen or Shiv Sagar, then toggle on to see open requests from your batchmates.</div>
      </div>
    `}
  `;

  document.getElementById('loc-sw').addEventListener('click', () => {
    toggleNearCanteen();
    render(container);
  });

  container.querySelectorAll('[data-accept]').forEach(btn => {
    btn.addEventListener('click', () => {
      const orderId = btn.dataset.accept;
      const order = getState().pendingRequests.find(o => o.id === orderId);
      acceptOrder(orderId);
      toast(`Accepted! Deliver and earn ${order.commission} pts 💰`, 'success');
      render(container);
    });
  });
}

function requestCard(o) {
  const c = CANTEENS[o.canteen] || CANTEENS.main;
  return `
    <div class="request-card ${c.colorClass}">
      <div class="req-top">
        <div class="avatar av-girl">${initials(o.girl)}</div>
        <div class="req-info">
          <div class="req-name">${o.girl}</div>
          <div class="req-dept">${o.dept} · <span class="canteen-chip ${c.chipClass}">${c.shortName}</span></div>
        </div>
        <span class="earn-pill">+${o.commission} pts</span>
      </div>
      <div class="req-items">${o.items.map(i => `${i.name} × ${i.qty}`).join('\n')}${o.note ? `\n📝 ${o.note}` : ''}</div>
      <div class="req-footer">
        <span style="font-size:13px;color:var(--sub)">Total: ₹${o.total}</span>
        <button class="btn ${c.btnClass} btn-sm" data-accept="${o.id}">Accept run</button>
      </div>
    </div>`;
}
