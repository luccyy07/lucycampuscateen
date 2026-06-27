export const CANTEENS = {
  main: {
    id: 'main',
    name: 'Campus Canteen',
    shortName: 'Campus Canteen',
    location: 'Near Boys Hostel, Block A',
    emoji: '🍽️',
    colorClass: 'canteen-main',
    badgeClass: 'badge-main',
    chipClass: 'chip-main',
    btnClass: 'btn-primary',
    selClass: 'sel-main',
    menuTabSel: 'sel-main',
  },
  shiv: {
    id: 'shiv',
    name: 'Shiv Sagar',
    shortName: 'Shiv Sagar',
    location: 'Main Gate, Ground Floor',
    emoji: '🏪',
    colorClass: 'canteen-shiv',
    badgeClass: 'badge-shiv',
    chipClass: 'chip-shiv',
    btnClass: 'btn-shiv',
    selClass: 'sel-shiv',
    menuTabSel: 'sel-shiv',
  }
};

export const MENU = {
  main: {
    snacks: [
      { id: 'm1', name: 'Samosa',   emoji: '🥟', price: 15 },
      { id: 'm2', name: 'Vada Pav', emoji: '🍔', price: 20 },
      { id: 'm3', name: 'Maggi',    emoji: '🍜', price: 35 },
      { id: 'm4', name: 'Sandwich', emoji: '🥪', price: 40 },
      { id: 'm5', name: 'Chips',    emoji: '🥔', price: 20 },
      { id: 'm6', name: 'Poha',     emoji: '🍚', price: 25 },
    ],
    drinks: [
      { id: 'm7',  name: 'Chai',        emoji: '🍵', price: 12 },
      { id: 'm8',  name: 'Cold Coffee', emoji: '☕', price: 30 },
      { id: 'm9',  name: 'Lassi',       emoji: '🥛', price: 25 },
      { id: 'm10', name: 'Nimbu Pani',  emoji: '🍋', price: 15 },
    ]
  },
  shiv: {
    snacks: [
      { id: 's1', name: 'Pav Bhaji',   emoji: '🍛', price: 60 },
      { id: 's2', name: 'Misal Pav',   emoji: '🌶️', price: 55 },
      { id: 's3', name: 'Bhel Puri',   emoji: '🥣', price: 40 },
      { id: 's4', name: 'Sev Puri',    emoji: '🫙', price: 40 },
      { id: 's5', name: 'Idli Sambhar',emoji: '🍽️', price: 50 },
      { id: 's6', name: 'Dosa',        emoji: '🫓', price: 70 },
    ],
    drinks: [
      { id: 's7',  name: 'Masala Chai', emoji: '🫖', price: 18 },
      { id: 's8',  name: 'Fresh Juice', emoji: '🧃', price: 40 },
      { id: 's9',  name: 'Shrikhand',   emoji: '🍮', price: 45 },
      { id: 's10', name: 'Buttermilk',  emoji: '🥛', price: 20 },
    ]
  }
};

export const DEPARTMENTS = [
  'Computer Science',
  'Electronics & Communication',
  'Mechanical Engineering',
  'Civil Engineering',
  'Information Technology',
  'Mathematics',
  'Management Studies',
  'Chemical Engineering',
];

// Demo seed data
export const DEMO_USERS = {
  girl1: {
    id: 'g1', name: 'Priya Sharma', roll: 'CS21B001',
    gender: 'girl', dept: 'Computer Science', pass: 'pass',
    coins: 50, ordersPlaced: 5
  },
  boy1: {
    id: 'b1', name: 'Rahul Verma', roll: 'ME21B012',
    gender: 'boy', dept: 'Mechanical Engineering', pass: 'pass',
    coins: 320, runsCompleted: 8, nearCanteen: false
  },
};

export const DEMO_REQUESTS = [
  {
    id: 'ORD1001', girl: 'Anjali Singh', dept: 'ECE', canteen: 'main',
    items: [{ name: 'Samosa', qty: 2 }, { name: 'Chai', qty: 1 }],
    total: 42, note: 'No extra salt please', commission: 5, status: 'pending'
  },
  {
    id: 'ORD1002', girl: 'Pooja Mishra', dept: 'IT', canteen: 'shiv',
    items: [{ name: 'Pav Bhaji', qty: 1 }, { name: 'Fresh Juice', qty: 1 }],
    total: 100, note: '', commission: 12, status: 'pending'
  },
  {
    id: 'ORD1003', girl: 'Sneha Tiwari', dept: 'CSE', canteen: 'shiv',
    items: [{ name: 'Dosa', qty: 1 }, { name: 'Masala Chai', qty: 2 }],
    total: 106, note: 'Crispy dosa', commission: 13, status: 'pending'
  },
];
