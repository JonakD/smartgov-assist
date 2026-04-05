import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, List, User, LogOut, HeartHandshake } from 'lucide-react';

function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <HeartHandshake size={28} />
        GLA Digital ID
      </div>
      
      <nav className="navbar-nav">
        <NavLink to="/" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Home size={18} /> Dashboard
          </div>
        </NavLink>
        <NavLink to="/schemes" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <List size={18} /> All Schemes
          </div>
        </NavLink>
        <NavLink to="/profile" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <User size={18} /> Profile
          </div>
        </NavLink>
      </nav>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <span style={{ fontWeight: 600, color: 'var(--text-main)' }}>Hi, {user.name}</span>
        <button onClick={onLogout} className="btn btn-secondary" style={{ padding: '0.5rem', borderRadius: '50%' }}>
          <LogOut size={18} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
