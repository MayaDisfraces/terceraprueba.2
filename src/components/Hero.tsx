import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="hero">
      <div className="hero-overlay"></div>
      <div className="container hero-content animate-fade">
        <div className="hero-subtitle text-neon-cyan">
          <Sparkles size={16} style={{ display: 'inline', marginRight: '6px', verticalAlign: 'middle' }} />
          Moda, Magia & Fantasía
        </div>
        <h1 className="hero-title text-neon-yellow">
          Viste tu imaginación
        </h1>
        <p className="hero-description" style={{ color: '#fff', textShadow: '0 2px 4px rgba(0,0,0,0.6)' }}>
          Encuentra el disfraz perfecto para cualquier ocasión. Venta de disfraces nuevos y reciclados, máscaras, maquillaje artístico y accesorios únicos.
        </p>
        <Link to="/catalogo" className="btn btn-neon-green" style={{ fontSize: '1rem', padding: '0.85rem 2rem' }}>
          Explorar
        </Link>
      </div>
    </div>
  );
};
