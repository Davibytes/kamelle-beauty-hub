# Admin Dashboard - Authentication Guide

## Quick Start

### Admin Login Credentials

```
Email:    admin@beautyhub.cm
Password: admin123
```

### Accessing the Admin Dashboard

1. **Start the application:**
   ```bash
   npm start
   ```

2. **Navigate to admin:**
   ```
   http://localhost:3000/admin/login
   ```

3. **Enter credentials:**
   - Email: `admin@beautyhub.cm`
   - Password: `admin123`

4. **You'll be redirected to the dashboard**

---

## What's New in the Admin System

### ✅ Authentication
- **Login Page** (`/admin/login`): Professional login form with demo credentials displayed
- **Protected Routes**: All admin pages require authentication
- **Session Management**: Users are redirected to login if they try accessing admin pages without logging in
- **Sign Out**: Logout button in sidebar clears session and redirects to login

### ✅ Admin Pages (After Login)

1. **Dashboard** (`/admin/dashboard`)
   - Revenue analytics
   - KPI cards (total revenue, products in stock, low stock alerts, sales)
   - Monthly revenue chart
   - Sales by category pie chart
   - Revenue trend line chart

2. **Inventory** (`/admin/inventory`)
   - Search and filter products
   - Add new products
   - View stock levels and status
   - Track units sold

3. **Sales** (`/admin/sales`)
   - Record new transactions
   - View transaction history
   - Track total sales, transaction count, and average order value

---

## Security Features

✅ **Protected Routes**: Admin pages cannot be accessed without authentication  
✅ **Session State**: Authentication state stored in React (can be upgraded to JWT in Phase 2)  
✅ **Logout Functionality**: Clear session and redirect to login  
✅ **Separated from Public Site**: No overlap between public website and admin routes  

---

## Architecture

```
src/
├── AdminApp.jsx                 # Admin app router with auth logic
├── admin/
│   ├── ProtectedRoute.jsx       # Route protection component
│   ├── pages/
│   │   ├── Login.jsx            # Admin login form
│   │   ├── Dashboard.jsx        # Analytics dashboard
│   │   ├── Inventory.jsx        # Product management
│   │   └── Sales.jsx            # Sales tracking
│   └── components/
│       ├── Sidebar.jsx          # Navigation + logout
│       └── StatCard.jsx         # KPI cards
├── App.jsx                      # Public website router
└── index.js                     # Smart router (loads Admin or Public)
```

---

## Next Steps (Phase 2 - Backend Integration)

1. **Replace Demo Credentials**: Connect to real admin database
   ```javascript
   // Current (demo):
   if (email === 'admin@beautyhub.cm' && password === 'admin123')
   
   // Future (backend):
   const response = await api.post('/auth/admin/login', { email, password })
   const token = response.data.token
   localStorage.setItem('authToken', token)
   ```

2. **JWT Authentication**: Implement token-based sessions
3. **Role-Based Access Control (RBAC)**: Support multiple admin roles
4. **API Integration**: Connect dashboard to Node.js + Express backend
5. **Database**: Replace mock data with MongoDB queries

---

## Testing the System

### Test 1: Login Flow
```
1. Navigate to http://localhost:3000/admin/login
2. Enter: admin@beautyhub.cm / admin123
3. Should be redirected to /admin/dashboard
4. Page should show dashboard with charts and KPIs
```

### Test 2: Protected Routes
```
1. Try accessing http://localhost:3000/admin/inventory without logging in
2. Should redirect to /admin/login
```

### Test 3: Logout
```
1. Click "Sign Out" button in sidebar
2. Should redirect to /admin/login
3. Try accessing any /admin page - should redirect to login
```

### Test 4: Navigation
```
After login, test navigation:
- Dashboard link should work
- Inventory link should work
- Sales link should work
- Public Site link should go to public website
```

---

**Status**: ✅ Admin Authentication System Complete  
**Last Updated**: June 6, 2026  
**Next Phase**: Backend Integration with Node.js + MongoDB
