import './style.css';
import { registerScreen, navigate, initRouter } from './router.js';
import { mountSplash } from './components/Splash.js';
import { mountLogin, mountRegister } from './components/Auth.js';

// ── Build static screen shells ─────────────────────────────────────────────
const app = document.getElementById('app');
app.innerHTML = `
  <div id="screen-splash"  class="screen"></div>
  <div id="screen-login"   class="screen"></div>
  <div id="screen-register"class="screen"></div>
  <div id="screen-app"     class="screen"></div>
`;

// ── Register screens ───────────────────────────────────────────────────────
registerScreen('screen-splash',   mountSplash);
registerScreen('screen-login',    mountLogin);
registerScreen('screen-register', mountRegister);
// screen-app is mounted on demand by Auth.js after login

// ── Boot ───────────────────────────────────────────────────────────────────
initRouter();
navigate('screen-splash');
