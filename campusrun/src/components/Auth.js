import { login, register, setState, getState } from '../store.js';
import { navigate } from '../router.js';
import { toast } from '../utils.js';
import { DEPARTMENTS } from '../data/index.js';
import { mountApp } from './App.js';

export function mountLogin() {
  document.getElementById('screen-login').innerHTML = `
    <div class="auth-wrap">
      <button class="auth-back" id="login-back">← Back</button>
      <div class="auth-title">Welcome back 👋</div>
      <div class="auth-sub">Sign in with your roll number</div>
      <div class="form-group">
        <div class="field">
          <label>Roll number</label>
          <input id="login-roll" type="text" placeholder="e.g. CS21B001" autocapitalize="characters" />
        </div>
        <div class="field">
          <label>Password</label>
          <input id="login-pass" type="password" placeholder="Your password" />
        </div>
        <button class="btn btn-primary" id="login-submit">Sign in</button>
        <div class="divider-text">or</div>
        <p style="text-align:center;font-size:13px;color:var(--sub)">
          New here? <button class="btn-ghost" id="go-register">Create account →</button>
        </p>
      </div>
    </div>
  `;

  document.getElementById('login-back').onclick = () => navigate('screen-splash');
  document.getElementById('go-register').onclick = () => navigate('screen-register');
  document.getElementById('login-submit').onclick = doLogin;
  document.getElementById('login-pass').addEventListener('keydown', e => {
    if (e.key === 'Enter') doLogin();
  });

  function doLogin() {
    const roll = document.getElementById('login-roll').value.trim();
    const pass = document.getElementById('login-pass').value;
    if (!roll || !pass) { toast('Please fill all fields', 'error'); return; }
    if (login(roll, pass)) {
      mountApp();
      navigate('screen-app');
    } else {
      toast('Invalid roll number or password', 'error');
    }
  }
}

export function mountRegister() {
  const deptOptions = DEPARTMENTS.map(d => `<option>${d}</option>`).join('');
  const state = getState();

  document.getElementById('screen-register').innerHTML = `
    <div class="auth-wrap">
      <button class="auth-back" id="reg-back">← Back</button>
      <div class="auth-title">Join CampusRun</div>
      <div class="auth-sub">Register with your college details</div>
      <div class="form-group">
        <div class="field">
          <label>I am a</label>
          <div class="toggle-row">
            <button class="toggle-btn ${state.regGender === 'girl' ? 'sel' : ''}" id="tb-girl">👩 Girl</button>
            <button class="toggle-btn ${state.regGender === 'boy' ? 'sel' : ''}" id="tb-boy">👦 Boy</button>
          </div>
        </div>
        <div class="field">
          <label>Full name</label>
          <input id="reg-name" type="text" placeholder="e.g. Priya Sharma" />
        </div>
        <div class="field">
          <label>Roll number</label>
          <input id="reg-roll" type="text" placeholder="e.g. CS21B023" autocapitalize="characters" />
        </div>
        <div class="field">
          <label>Department</label>
          <select id="reg-dept">${deptOptions}</select>
        </div>
        <div class="field">
          <label>Password</label>
          <input id="reg-pass" type="password" placeholder="Choose a password" />
        </div>
        <button class="btn btn-primary" id="reg-submit">Create account</button>
        <p style="text-align:center;font-size:13px;color:var(--sub)">
          Already registered? <button class="btn-ghost" id="go-login">Sign in →</button>
        </p>
      </div>
    </div>
  `;

  const toggleGender = (g) => {
    setState({ regGender: g });
    document.getElementById('tb-girl').classList.toggle('sel', g === 'girl');
    document.getElementById('tb-boy').classList.toggle('sel', g === 'boy');
  };

  document.getElementById('reg-back').onclick = () => navigate('screen-splash');
  document.getElementById('go-login').onclick = () => navigate('screen-login');
  document.getElementById('tb-girl').onclick = () => toggleGender('girl');
  document.getElementById('tb-boy').onclick = () => toggleGender('boy');
  document.getElementById('reg-submit').onclick = doRegister;

  function doRegister() {
    const name = document.getElementById('reg-name').value.trim();
    const roll = document.getElementById('reg-roll').value.trim();
    const dept = document.getElementById('reg-dept').value;
    const pass = document.getElementById('reg-pass').value;
    const { regGender, registeredUsers } = getState();

    if (!name || !roll || !pass) { toast('Please fill all fields', 'error'); return; }
    if (registeredUsers[roll]) { toast('Roll number already registered', 'error'); return; }

    register({ name, roll, dept, pass, gender: regGender });
    mountApp();
    navigate('screen-app');
    toast(`Welcome, ${name}! 🎉`);
  }
}
