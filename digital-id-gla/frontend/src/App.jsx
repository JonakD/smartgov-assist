import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import SchemesList from './pages/SchemesList';
import Profile from './pages/Profile';
import HelpCenters from './pages/HelpCenters';

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check local storage for user info on init
    const storedUser = localStorage.getItem('gla_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('gla_user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('gla_user');
  };

  return (
    <div className="app-container">
      {user && <Navbar user={user} onLogout={handleLogout} />}
      
      <main className="main-content">
        <Routes>
          <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/" />} />
          <Route path="/" element={user ? <Dashboard user={user} /> : <Navigate to="/login" />} />
          <Route path="/schemes" element={user ? <SchemesList user={user} /> : <Navigate to="/login" />} />
          <Route path="/profile" element={user ? <Profile user={user} onUpdateUser={setUser} /> : <Navigate to="/login" />} />
          <Route path="/help-centers" element={<HelpCenters />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
