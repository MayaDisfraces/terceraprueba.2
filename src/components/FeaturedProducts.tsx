import React from 'react';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from './ProductCard';

export const FeaturedProducts: React.FC = () => {
  const { products, loading } = useProducts();

  // Filter for products that are marked as featured (destacado: true)
  const featuredList = products.filter(p => p.destacado).slice(0, 3);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '2rem 0' }}>
        <p style={{ color: 'var(--text-secondary)' }}>Cargando productos destacados...</p>
      </div>
    );
  }

  return (
    <section className="products-section">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">Productos Destacados</h2>
          <p className="section-subtitle">Una selección exclusiva de nuestros disfraces más populares y buscados.</p>
        </div>

        {featuredList.length === 0 ? (
          <p style={{ color: 'var(--text-secondary)', textAlign: 'center' }}>No hay productos destacados en este momento.</p>
        ) : (
          <div className="products-grid">
            {featuredList.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
