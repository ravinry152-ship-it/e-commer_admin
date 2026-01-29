import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './components/Navbar/navbar';
import AdminDashboard from './components/Home/Home';
import Products from './components/Product/product';
import Settings from './components/Setting/setting';
import Login from './components/Login/login';
import Users from './components/User/user';
import Orders from './components/Order/order';
import Analytics from './components/Anatytice/analytice';
const Placeholder = ({ name }) => <div className="p-4"><h2>{name} Page</h2><p>Coming soon...</p></div>;

function App() {
  const isAuthenticated = !!localStorage.getItem('accessToken'); 

  return (
    <Router 
      future={{ 
        v7_startTransition: true, 
        v7_relativeSplatPath: true 
      }}
    >
      <Routes>
        <Route 
          path="/login" 
          element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" replace />} 
        />
        <Route 
          path="/" 
          element={isAuthenticated ? <AdminLayout /> : <Navigate to="/login" replace />}
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="orders" element={<Orders />} />
          <Route path="products" element={<Products />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}
export default App;