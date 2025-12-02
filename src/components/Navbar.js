import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <span className="navbar-logo">👔</span>
        <span>Smart Closet</span>
      </Link>

      <ul className="navbar-menu">
        <li>
          <Link to="/" className={`navbar-link ${isActive('/')}`}>
            🏠 Inicio
          </Link>
        </li>
        <li>
          <Link to="/add-clothing" className={`navbar-link ${isActive('/add-clothing')}`}>
            📸 Agregar Ropa
          </Link>
        </li>
        <li>
          <Link to="/my-closet" className={`navbar-link ${isActive('/my-closet')}`}>
            👗 Mi Closet
          </Link>
        </li>
        <li>
          <Link to="/outfit-generator" className={`navbar-link ${isActive('/outfit-generator')}`}>
            ✨ Generar Outfit
          </Link>
        </li>
        <li>
          <Link to="/saved-outfits" className={`navbar-link ${isActive('/saved-outfits')}`}>
            💾 Mis Outfits
          </Link>
        </li>
        <li>
          <Link to="/suitcase" className={`navbar-link ${isActive('/suitcase')}`}>
            🧳 Maletas
          </Link>
        </li>
        <li>
          <Link to="/settings" className={`navbar-link ${isActive('/settings')}`}>
            ⚙️ Configuración
          </Link>
        </li>
      </ul>

      <div className="navbar-user">
        <span className="navbar-username">👤 {user?.name}</span>
        <button onClick={logout} className="navbar-logout">
          Cerrar Sesión
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
