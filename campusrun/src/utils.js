// ── DOM helpers ────────────────────────────────────────────────────────────
export const $ = (sel, ctx = document) => ctx.querySelector(sel);
export const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

export function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2).toLowerCase(), v);
    else node.setAttribute(k, v);
  }
  children.flat().forEach(child => {
    if (child == null) return;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  });
  return node;
}

export function setHTML(selector, html, ctx = document) {
  const node = $(selector, ctx);
  if (node) node.innerHTML = html;
}

export function show(selector, ctx = document) {
  const node = $(selector, ctx);
  if (node) node.style.display = '';
}

export function hide(selector, ctx = document) {
  const node = $(selector, ctx);
  if (node) node.style.display = 'none';
}

// ── Toast notifications ────────────────────────────────────────────────────
let toastTimer;
export function toast(msg, type = 'success') {
  let t = document.getElementById('toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.className = `toast ${type} show`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2800);
}

// ── Avatar initials ────────────────────────────────────────────────────────
export function initials(name) {
  return name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
}

// ── Canteen color helpers ──────────────────────────────────────────────────
export function canteenAccent(canteenId) {
  return canteenId === 'shiv' ? 'var(--canteen-shiv)' : 'var(--canteen-main)';
}
