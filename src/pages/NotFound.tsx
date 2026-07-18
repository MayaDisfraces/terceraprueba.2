import React from 'react';
import { Link } from 'react-router-dom';
import { Ghost, Home as HomeIcon } from 'lucide-react';

export const NotFound: React.FC = () => {
  return (
    <div className="container notfound-container animate-fade">
      <div style={{ position: 'relative', marginBottom: '1rem' }}>
        <Ghost size={80} className="notfound-code" style={{ animation: 'bounce 3s ease-in-out infinite' }} />
      </div>
      
      <h2 className="notfound-title font-serif">404 - Página No Encontrada</h2>
      <p className="notfound-message">
        ¡Uy! Parece que este disfraz se desvaneció en las sombras o el enlace que buscas no existe. 
        No te preocupes, hay muchos más disfraces esperándote en la tienda.
      </p>
      
      <div style={{ display: 'flex', gap: '1rem' }}>
        <Link to="/" className="btn btn-primary">
          <HomeIcon size={16} />
          Volver al Inicio
        </Link>
        <Link to="/catalogo" className="btn btn-accent">
          Ir al Catálogo
        </Link>
      </div>

      {/* Bounce keyframe inline styling */}
      <style>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
      `}</style>
    </div>
  );
};
