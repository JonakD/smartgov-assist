import { Link, useLocation } from 'react-router-dom';
import { Home, User, FileText, CheckCircle, Award } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  // Don't show complex nav on landing page
  if (location.pathname === '/') {
    return (
      <header className="navbar simple-navbar">
        <div className="navbar-brand">
          <div className="brand-logo">SmartGov Assist</div>
        </div>
      </header>
    );
  }

  const navItems = [
    { path: '/profile', icon: <User size={20} />, label: 'Profile' },
    { path: '/upload', icon: <FileText size={20} />, label: 'Documents' },
    { path: '/verify', icon: <CheckCircle size={20} />, label: 'Verification' },
    { path: '/results', icon: <Award size={20} />, label: 'Schemes' }
  ];

  return (
    <header className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <div className="brand-logo">SmartGov Assist</div>
          </Link>
        </div>
        <nav className="navbar-links">
          {navItems.map((item) => (
             <Link 
               key={item.path} 
               to={item.path} 
               className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
             >
               {item.icon}
               <span>{item.label}</span>
             </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
