import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import AdminApp from './AdminApp';

// Determine which app to load based on the current path
const appToLoad = window.location.pathname.startsWith('/admin') ? <AdminApp /> : <App />;

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<React.StrictMode>{appToLoad}</React.StrictMode>);