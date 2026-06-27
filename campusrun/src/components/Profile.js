import { getState, logout } from '../store.js';
import { navigate } from '../router.js';
import { initials } from '../utils.js';
import { mountSplash } from './Splash.js';

export function mountProfile(container) {
  const { currentUser, myOrders, myRuns } = getState();
  const isBoy = currentUser.gender === 'boy';
  const totalRuns = myRuns.filter(r => r.status === 'delivered').length;
  const totalValue = myRuns.reduce((s, r) => s + r.total, 0);

  container.innerHTML = `
    <div class="profile-hero">
      <div class="profile-av ${isBoy ? 'av-boy' : 'av-girl'}">${initials(currentUser.name)}</div>
      <div class="profile-name">${currentUser.name}</div>
      <div class="profile-meta">${currentUser.dept}</div>
      <div class="profile-meta" style="margin-top:2px">${currentUser.roll}</div>
      <span class="role-badge ${isBoy ? 'role-boy' : 'role-girl'}">${isBoy ? '🏃 Runner' : '🛒 Orderer'}</span>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-val">${currentUser.coins}</div>
        <div class="stat-lbl">Points</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">${isBoy ? myRuns.length : myOrders.length}</div>
        <div class="stat-lbl">${isBoy ? 'Runs' : 'Orders'}</div>
      </div>
      <div class="stat-card">
        <div class="stat-val">${isBoy ? '₹' + totalValue : myOrders.length > 0 ? '⭐' : '0'}</div>
        <div class="stat-lbl">${isBoy ? 'Delivered' : 'Saved trips'}</div>
      </div>
    </div>

    <div class="section-label">Account details</div>
    <div class="settings-section">
      <div class="settings-row">
        <span class="settings-label">Roll number</span>
        <span class="settings-val">${currentUser.roll}</span>
      </div>
      <div class="settings-row">
        <span class="settings-label">Department</span>
        <span class="settings-val">${currentUser.dept.split(' ')[0]}</span>
      </div>
      <div class="settings-row">
        <span class="settings-label">Account type</span>
        <span class="settings-val">${isBoy ? 'Runner' : 'Orderer'}</span>
      </div>
    </div>

    <div style="padding:0 1rem 2rem">
      <button class="btn btn-outline" id="logout-btn">Sign out</button>
    </div>
  `;

  container.querySelector('#logout-btn').addEventListener('click', () => {
    logout();
    mountSplash();
    navigate('screen-splash');
  });
}
