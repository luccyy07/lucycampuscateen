import { getState, setState, subscribe } from '../store.js';
import { initials } from '../utils.js';
import { mountGirlOrder } from './GirlOrder.js';
import { mountMyOrders } from './MyOrders.js';
import { mountBoyRunner } from './BoyRunner.js';
import { mountProfile } from './Profile.js';

const NAV_GIRL = [
  { key: 'order',    ico: '🍽️', label: 'Order' },
  { key: 'myorders', ico: '📦', label: 'My orders' },
  { key: 'profile',  ico: '👤', label: 'Profile' },
];
const NAV_BOY = [
  { key: 'order',    ico: '🛒', label: 'Run orders' },
  { key: 'myorders', ico: '📦', label: 'My runs' },
  { key: 'profile',  ico: '👤', label: 'Profile' },
];

export function mountApp() {
  const appEl = document.getElementById('screen-app');
  appEl.innerHTML = `
    <div class="app-shell">
      <div class="top-bar" id="top-bar"></div>
      <div class="page-content" id="page-content"></div>
      <div class="bottom-nav" id="bottom-nav"></div>
    </div>
  `;

  renderTopBar();
  renderNav();
  renderPage();

  // Subscribe to state changes
  return subscribe((state) => {
    renderTopBar();
    renderNav();
  });
}

function renderTopBar() {
  const { currentUser } = getState();
  if (!currentUser) return;
  const bar = document.getElementById('top-bar');
  if (!bar) return;
  bar.innerHTML = `
    <div class="top-bar-left">
      <div class="avatar ${currentUser.gender === 'girl' ? 'av-girl' : 'av-boy'}">${initials(currentUser.name)}</div>
      <span class="top-bar-logo">CampusRun</span>
    </div>
    <div class="coin-chip" title="Your points">
      <div class="coin-dot"></div>
      <span class="val">${currentUser.coins}</span>
      <span style="font-size:11px;color:var(--coin-dark);font-weight:600">pts</span>
    </div>
  `;
}

function renderNav() {
  const { currentUser, activeNav } = getState();
  if (!currentUser) return;
  const nb = document.getElementById('bottom-nav');
  if (!nb) return;
  const tabs = currentUser.gender === 'girl' ? NAV_GIRL : NAV_BOY;
  nb.innerHTML = tabs.map(({ key, ico, label }) => `
    <button class="bnav-btn ${activeNav === key ? 'sel' : ''}" data-nav="${key}">
      <span class="ico">${ico}</span>${label}
    </button>
  `).join('');
  nb.querySelectorAll('.bnav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      setState({ activeNav: btn.dataset.nav });
      renderNav();
      renderPage();
    });
  });
}

function renderPage() {
  const { currentUser, activeNav } = getState();
  if (!currentUser) return;
  const content = document.getElementById('page-content');
  if (!content) return;
  content.innerHTML = '';

  if (currentUser.gender === 'girl') {
    if (activeNav === 'order')    mountGirlOrder(content);
    else if (activeNav === 'myorders') mountMyOrders(content);
    else mountProfile(content);
  } else {
    if (activeNav === 'order')    mountBoyRunner(content);
    else if (activeNav === 'myorders') mountMyOrders(content, true);
    else mountProfile(content);
  }
}
