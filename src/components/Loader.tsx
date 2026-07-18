import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="loader-overlay">
      <div className="loader-spinner"></div>
      <div className="loader-text">Cargando Maya Disfraces...</div>
    </div>
  );
};
