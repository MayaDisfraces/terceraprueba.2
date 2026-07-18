import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useCart } from '../hooks/useCart';
import { ShoppingCart, LogOut, Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const { currentUser, logout } = useAuth();
  const { cart } = useCart();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const totalItems = cart.reduce((acc, item) => acc + item.cantidad, 0);

  // Use full name as per strict evaluation requirement "Hola, [Nombre del Usuario]"
  const displayName = currentUser ? currentUser.nombre : '';

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo-link" onClick={closeMenu} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <img 
            src="/logo.jpg" 
            alt="Maya Disfraces Logo Oficial" 
            className="navbar-logo-img" 
            style={{ 
              height: '42px', 
              width: '42px', 
              borderRadius: '50%', 
              border: '2px solid var(--primary)', 
              boxShadow: '0 0 10px rgba(255, 0, 127, 0.4)',
              objectFit: 'cover'
            }} 
          />
          <span className="navbar-brand text-neon-pink" style={{ fontSize: '1.4rem', fontFamily: 'var(--font-serif)', fontWeight: '800', letterSpacing: '0.03em' }}>Maya Disfraces</span>
        </Link>

        {/* Mobile menu toggle button */}
        <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Menú de Navegación">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation links */}
        <div className={`navbar-links ${isMenuOpen ? 'mobile-open' : ''}`}>
          <NavLink 
            to="/" 
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Inicio
          </NavLink>
          <NavLink 
            to="/catalogo" 
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Catálogo
          </NavLink>
          <NavLink 
            to="/contacto" 
            className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
            onClick={closeMenu}
          >
            Contacto
          </NavLink>
        </div>

        {/* Authentication Options */}
        <div className={`navbar-auth ${isMenuOpen ? 'mobile-open' : ''}`}>
          {currentUser ? (
            <div className="navbar-user-info">
              <span className="navbar-username-wrapper">
                <span className="navbar-username-label">Hola, </span>
                <span className="navbar-username">{displayName}</span>
              </span>
              
              <Link to="/carrito" className="navbar-cart-btn" title="Ver Carrito" onClick={closeMenu}>
                <ShoppingCart size={20} />
                {totalItems > 0 && <span className="navbar-cart-count">{totalItems}</span>}
              </Link>

              <button onClick={() => { logout(); closeMenu(); }} className="navbar-logout-btn" title="Cerrar Sesión">
                <LogOut size={16} style={{ marginRight: '4px', verticalAlign: 'middle' }} />
                Cerrar Sesión
              </button>
            </div>
          ) : (
            <div className="navbar-user-info">
              <NavLink 
                to="/login" 
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                style={{ marginRight: '1rem' }}
                onClick={closeMenu}
              >
                Iniciar Sesión
              </NavLink>
              <NavLink 
                to="/registro" 
                className={({ isActive }) => `navbar-link ${isActive ? 'active' : ''}`}
                style={{ marginRight: '1rem' }}
                onClick={closeMenu}
              >
                Registrarse
              </NavLink>
              
              <Link to="/carrito" className="navbar-cart-btn" title="Ver Carrito" onClick={closeMenu}>
                <ShoppingCart size={20} />
                {totalItems > 0 && <span className="navbar-cart-count">{totalItems}</span>}
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};
