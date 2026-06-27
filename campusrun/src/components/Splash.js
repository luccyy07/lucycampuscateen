import { navigate } from '../router.js';

export function mountSplash() {
  document.getElementById('screen-splash').innerHTML = `
    <div class="splash">
      <div class="splash-icon">🏃</div>
      <h1>CampusRun</h1>
      <p>Order snacks from campus canteens.<br>Boys near the canteen earn points by helping out.</p>
      <div class="splash-canteens">
        <div class="canteen-pill main">🍽️ Campus Canteen</div>
        <div class="canteen-pill shiv">🏪 Shiv Sagar</div>
      </div>
      <div class="splash-cta">
        <button class="btn btn-primary" id="splash-login">Sign in</button>
        <button class="btn btn-outline" id="splash-register">Create account</button>
      </div>
    </div>
    <div style="text-align:center;padding:0 1.5rem 2rem;font-size:12px;color:var(--sub);line-height:1.6">
      Demo: <strong>girl1</strong> / <strong>pass</strong> &nbsp;·&nbsp; <strong>boy1</strong> / <strong>pass</strong>
    </div>
  `;

  document.getElementById('splash-login').onclick = () => navigate('screen-login');
  document.getElementById('splash-register').onclick = () => navigate('screen-register');
}
