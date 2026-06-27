import { DEMO_USERS, DEMO_REQUESTS } from './data/index.js';

// ── Simple reactive store ──────────────────────────────────────────────────
let state = {
  currentUser: null,
  regGender: 'girl',
  activeNav: 'order',
  activeCanteen: 'main',
  activeMenuTab: 'snacks',
  cart: {},           // { itemId: qty }
  pendingRequests: [...DEMO_REQUESTS],
  myOrders: [],       // girl's placed orders
  myRuns: [],         // boy's accepted runs
  registeredUsers: { ...DEMO_USERS },
};

const listeners = new Set();

export function getState() { return state; }

export function setState(patch) {
  state = { ...state, ...patch };
  listeners.forEach(fn => fn(state));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

// ── Auth helpers ──────────────────────────────────────────────────────────
export function login(roll, pass) {
  const user = state.registeredUsers[roll];
  if (user && user.pass === pass) {
    setState({ currentUser: user, activeNav: 'order', cart: {} });
    return true;
  }
  return false;
}

export function register(data) {
  const { name, roll, dept, pass, gender } = data;
  const newUser = {
    id: 'u' + Date.now(), name, roll, gender, dept, pass,
    coins: 0,
    ...(gender === 'girl' ? { ordersPlaced: 0 } : { runsCompleted: 0, nearCanteen: false })
  };
  const updated = { ...state.registeredUsers, [roll]: newUser };
  setState({ registeredUsers: updated, currentUser: newUser, activeNav: 'order', cart: {} });
}

export function logout() {
  setState({ currentUser: null, cart: {}, myOrders: [], myRuns: [], activeNav: 'order' });
}

// ── Cart helpers ──────────────────────────────────────────────────────────
export function changeQty(itemId, delta) {
  const cart = { ...state.cart };
  cart[itemId] = Math.max(0, (cart[itemId] || 0) + delta);
  if (cart[itemId] === 0) delete cart[itemId];
  setState({ cart });
}

export function clearCart() { setState({ cart: {} }); }

export function getCartTotal(menuItems) {
  return Object.entries(state.cart).reduce((sum, [id, qty]) => {
    const item = menuItems.find(m => m.id === id);
    return item ? sum + item.price * qty : sum;
  }, 0);
}

export function getCartCount() {
  return Object.values(state.cart).reduce((s, q) => s + q, 0);
}

// ── Order helpers ─────────────────────────────────────────────────────────
export function placeOrder(items, total, note, canteenId) {
  const commission = Math.ceil(total * 0.12);
  const order = {
    id: 'ORD' + String(Math.floor(Math.random() * 9000) + 1000),
    girl: state.currentUser.name,
    dept: state.currentUser.dept.split(' ')[0],
    canteen: canteenId,
    items, total, note, commission,
    status: 'pending',
    placedAt: Date.now(),
  };
  setState({
    pendingRequests: [...state.pendingRequests, order],
    myOrders: [...state.myOrders, order],
    cart: {},
  });
  return order;
}

export function acceptOrder(orderId) {
  const order = state.pendingRequests.find(o => o.id === orderId);
  if (!order) return;
  const updated = state.pendingRequests.map(o =>
    o.id === orderId ? { ...o, status: 'accepted' } : o
  );
  const user = { ...state.currentUser, coins: state.currentUser.coins + order.commission };
  const updated2 = { ...state.registeredUsers, [user.roll]: user };
  setState({
    pendingRequests: updated,
    myRuns: [...state.myRuns, { ...order, status: 'accepted' }],
    currentUser: user,
    registeredUsers: updated2,
  });
}

export function markDelivered(orderId) {
  const myRuns = state.myRuns.map(o =>
    o.id === orderId ? { ...o, status: 'delivered' } : o
  );
  setState({ myRuns });
}

export function toggleNearCanteen() {
  const user = { ...state.currentUser, nearCanteen: !state.currentUser.nearCanteen };
  const updated = { ...state.registeredUsers, [user.roll]: user };
  setState({ currentUser: user, registeredUsers: updated });
}
