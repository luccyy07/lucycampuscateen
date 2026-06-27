import { getState, setState, subscribe } from './store.js';

const screens = {};

export function registerScreen(id, mountFn) {
  screens[id] = mountFn;
}

let currentScreen = null;
let currentUnsub = null;

export function navigate(screenId) {
  // unmount current
  if (currentUnsub) { currentUnsub(); currentUnsub = null; }

  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) target.classList.add('active');

  currentScreen = screenId;
  if (screens[screenId]) {
    currentUnsub = screens[screenId]() || null;
  }
}

// Auto-navigate based on auth state
export function initRouter() {
  subscribe((state) => {
    if (!state.currentUser && currentScreen !== 'screen-splash' &&
        currentScreen !== 'screen-login' && currentScreen !== 'screen-register') {
      navigate('screen-splash');
    }
  });
}
