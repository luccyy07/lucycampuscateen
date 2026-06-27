# CampusRun 🏃

**Campus peer-to-peer food delivery app** — Girls order from Campus Canteen or Shiv Sagar; boys near the canteen earn points by running the orders.

## Features
- Two canteens: **Campus Canteen** (near Boys Hostel) & **Shiv Sagar** (Main Gate)
- Girl flow: browse menu → add to cart → place order → track status
- Boy flow: toggle "near canteen" → see open requests → accept & deliver → earn points
- Points/commission system (12% of order value)
- Separate menus per canteen
- Order notes support

## Demo credentials
| Roll | Password | Role |
|------|----------|------|
| `girl1` | `pass` | Orderer (girl) |
| `boy1`  | `pass` | Runner (boy)  |

## Deploy to Vercel (3 steps)

### Option A — Vercel CLI
```bash
npm install -g vercel
cd campusrun
npm install
vercel
```

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → New Project → Import your repo
3. Vercel auto-detects `vercel.json` — just click **Deploy**

### Option C — Drag & Drop
1. Run `npm run build` locally → creates `/dist` folder
2. Go to [vercel.com/new](https://vercel.com/new) → drag the `dist` folder

## Local development
```bash
npm install
npm run dev
# → http://localhost:5173
```

## Project structure
```
campusrun/
├── index.html
├── vercel.json
├── vite.config.js
├── package.json
└── src/
    ├── main.js          # entry point
    ├── style.css        # global styles
    ├── store.js         # state management
    ├── router.js        # screen routing
    ├── utils.js         # helpers
    ├── data/
    │   └── index.js     # menus, canteens, demo data
    └── components/
        ├── Splash.js    # landing screen
        ├── Auth.js      # login + register
        ├── App.js       # shell (topbar + nav)
        ├── GirlOrder.js # menu + cart + checkout
        ├── BoyRunner.js # runner view
        ├── MyOrders.js  # orders/runs history
        └── Profile.js   # profile + stats
```

## Next steps for production
- Add Firebase/Supabase for real-time order syncing
- Push notifications (FCW) when orders are placed/accepted
- College email verification (only `@yourcollege.ac.in`)
- GPS-based canteen proximity detection
- Payment integration (UPI/Razorpay)
- Redeem points for discounts
