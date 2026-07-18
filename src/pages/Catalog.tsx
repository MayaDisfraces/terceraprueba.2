import React, { useState, useMemo } from 'react';
import { useProducts } from '../hooks/useProducts';
import { ProductCard } from '../components/ProductCard';
import { Search, Filter, Grid } from 'lucide-react';

export const Catalog: React.FC = () => {
  const { products, loading } = useProducts();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');

  const categories = ['All', 'Disfraces', 'Máscaras', 'Maquillaje', 'Pelucas', 'Accesorios'];
  const types = ['All', 'Nuevo', 'Reciclado'];

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            product.descripcion.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesCategory = selectedCategory === 'All' || product.categoria === selectedCategory;
      
      const matchesType = selectedType === 'All' || product.tipo === selectedType;

      return matchesSearch && matchesCategory && matchesType;
    });
  }, [products, searchTerm, selectedCategory, selectedType]);

  if (loading) {
    return (
      <div className="container" style={{ padding: '6rem 0', textAlign: 'center' }}>
        <div className="loader-spinner" style={{ margin: '0 auto 1.5rem auto' }}></div>
        <p style={{ color: 'var(--text-secondary)' }}>Cargando catálogo de disfraces...</p>
      </div>
    );
  }

  return (
    <div className="container catalog-layout animate-fade">
      <div className="catalog-header">
        <div className="section-title-wrapper" style={{ textAlign: 'left', marginBottom: '0.5rem' }}>
          <span className="product-card-category">Explora Nuestra Colección</span>
          <h2 className="section-title" style={{ display: 'block', margin: '0.5rem 0' }}>Catálogo Completo</h2>
        </div>

        {/* Filters bar */}
        <div className="catalog-search-filters">
          {/* Search bar */}
          <div className="catalog-search-wrapper">
            <Search className="catalog-search-icon" size={18} />
            <input
              type="text"
              placeholder="Buscar disfraces, máscaras, accesorios..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="catalog-search-input"
            />
          </div>

          {/* Condition Type Filter dropdown */}
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="catalog-filter-select"
              title="Filtrar por Condición"
            >
              <option value="All">Todas las condiciones</option>
              <option value="Nuevo">Disfraces Nuevos</option>
              <option value="Reciclado">Disfraces Reciclados</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="catalog-tabs">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`catalog-tab ${selectedCategory === cat ? 'active' : ''}`}
            >
              {cat === 'All' ? 'Todos los Productos' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Catalog Results Grid */}
      {filteredProducts.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', border: '1px dashed var(--border)', borderRadius: 'var(--radius-lg)' }}>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
            No encontramos productos que coincidan con tu búsqueda o filtros.
          </p>
          <button 
            onClick={() => { setSearchTerm(''); setSelectedCategory('All'); setSelectedType('All'); }}
            className="btn btn-outline"
          >
            Limpiar Filtros
          </button>
        </div>
      ) : (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Grid size={16} /> Mostrando {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''}
            </span>
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
