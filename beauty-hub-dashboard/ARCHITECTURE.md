# Kamelle Beauty Mall - Architecture Update

## Summary of Changes

The application has been restructured to **separate the public ecommerce website from the admin dashboard** into independent, secure applications with clear separation of concerns.

---

## New Project Structure

```
src/
├── App.jsx                    # Public website router (only public pages)
├── AdminApp.jsx               # Admin dashboard router (only admin pages)
├── index.js                   # Entry point - loads App or AdminApp based on URL
├── App.css                    # Shared brand styling
│
├── pages/                     # Public website pages
│   ├── Home.jsx
│   ├── Catalog.jsx
│   ├── Booking.jsx
│   └── Account.jsx
│
├── components/                # Public website components
│   ├── Navbar.jsx
│   ├── Topbar.jsx
│   └── StatCard.jsx
│
├── admin/                     # Admin dashboard (separate concern)
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Inventory.jsx
│   │   └── Sales.jsx
│   └── components/
│       └── Sidebar.jsx
│
├── public/                    # Reserved for future public-specific utilities
│   ├── pages/
│   └── components/
│
└── Data/
    └── mockData.js            # Shared data source for both apps
```

---

## How It Works Now

### Public Website (App.jsx)
- Entry: `http://localhost:3000/home`
- Routes:
  - `/` → redirects to `/home`
  - `/home` → Landing page with featured products
  - `/catalog` → Product shop with search
  - `/booking` → 3-step appointment booking
  - `/account` → Customer login, cart, orders

### Admin Dashboard (AdminApp.jsx)
- Entry: `http://localhost:3000/admin/dashboard`
- Routes:
  - `/admin/dashboard` → Analytics, KPIs, charts
  - `/admin/inventory` → Product management
  - `/admin/sales` → Transaction recording

### Entry Point (index.js)
- Checks if URL path starts with `/admin`
- If yes → Loads `AdminApp.jsx`
- If no → Loads `App.jsx` (public website)

---

## Benefits of This Architecture

✅ **Security**: Admin pages are never accessible via public routes  
✅ **Authentication**: Different login flows for customers vs. staff  
✅ **Performance**: Each app can be optimized independently  
✅ **Maintenance**: Clear separation reduces merge conflicts  
✅ **Scalability**: Can deploy as two separate services in production  
✅ **Future-Proof**: Ready for microservices architecture  

---

## Data Synchronization

Both apps share `src/Data/mockData.js` as the single source of truth:
- When a product is added via `/admin/inventory`, it appears in `/catalog`
- When a customer adds to cart, inventory updates reflect in admin dashboard
- In Phase 2, this will be replaced with a backend API (Node.js + Express + MongoDB)

---

## Next Steps (Phase 2)

1. **Backend Integration**: Replace mockData.js with REST API calls
2. **Authentication**: Implement JWT for session management
3. **Deployment**: 
   - Public website → `www.kamelle-beauty.cm` (public server)
   - Admin dashboard → `admin.kamelle-beauty.cm` (private/VPN)
4. **Database**: MongoDB for persistent data storage
5. **State Management**: Consider Redux or Context API for complex state

---

## Testing the Separation

```bash
# Start development server
npm start

# Visit public website
# http://localhost:3000/home

# Visit admin dashboard
# http://localhost:3000/admin/dashboard

# Other public routes
# http://localhost:3000/catalog
# http://localhost:3000/booking
# http://localhost:3000/account

# Admin routes
# http://localhost:3000/admin/inventory
# http://localhost:3000/admin/sales
```

---

**Updated by**: Software Engineering Team  
**Date**: June 6, 2026  
**Status**: Architecture Refactored - Ready for Backend Integration
