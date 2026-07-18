import React from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { ProductDetail } from '../components/ProductDetail';
import { ArrowLeft } from 'lucide-react';

export const Product: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { products, loading } = useProducts();

  const product = products.find(p => p.id === id);

  if (loading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div className="loader-spinner" style={{ margin: '0 auto 1.5rem auto' }}></div>
        <p style={{ color: 'var(--text-secondary)' }}>Cargando detalle del disfraz...</p>
      </div>
    );
  }

  // Redirect to 404 if product not found
  if (!product) {
    return <Navigate to="/404" replace />;
  }

  return (
    <div className="container detail-container animate-fade">
      {/* Back button */}
      <div style={{ marginBottom: '2rem', textAlign: 'left' }}>
        <Link to="/catalogo" className="btn btn-outline" style={{ display: 'inline-flex', padding: '0.5rem 1rem', textTransform: 'none' }}>
          <ArrowLeft size={16} /> Volver al Catálogo
        </Link>
      </div>

      <ProductDetail product={product} />
    </div>
  );
};
