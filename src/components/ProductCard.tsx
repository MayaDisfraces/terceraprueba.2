import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Product } from '../types/Product';
import { useCart } from '../hooks/useCart';
import { ShoppingCart, Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');
  const [feedbackType, setFeedbackType] = useState<'success' | 'error' | ''>('');

  const handleImageClick = () => {
    navigate(`/producto/${product.id}`);
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering card click
    setAdding(true);
    
    // Choose default size if sizes are defined
    const defaultSize = product.tallas && product.tallas.length > 0 ? product.tallas[0] : undefined;
    
    const result = addToCart(product, 1, defaultSize);
    
    setFeedbackMsg(result.message);
    setFeedbackType(result.success ? 'success' : 'error');
    setAdding(false);

    // Clear feedback message after 3 seconds
    setTimeout(() => {
      setFeedbackMsg('');
      setFeedbackType('');
    }, 3000);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price);
  };

  const hasOffer = product.precioOferta !== undefined && product.precioOferta < product.precio;
  const currentPrice = hasOffer ? product.precioOferta! : product.precio;

  return (
    <div className="product-card animate-scale">
      <div className="product-card-img-wrapper" onClick={handleImageClick}>
        <img src={product.imagen} alt={product.nombre} className="product-card-img" />
        
        {/* Badges for New/Recycled */}
        <div className="product-card-tags">
          <span className={`badge ${product.tipo === 'Nuevo' ? 'badge-accent' : 'badge-primary'}`}>
            {product.tipo}
          </span>
          {product.nuevo && <span className="badge badge-success">Nuevo Ingreso</span>}
        </div>

        {/* Stock status badge overlay */}
        <div className="product-card-stock-badge">
          {product.stock === 0 ? (
            <span className="badge badge-error">Sin Stock</span>
          ) : product.stock <= 3 ? (
            <span className="badge badge-error" style={{ backgroundColor: 'rgba(245, 158, 11, 0.25)', color: '#FBBF24', borderColor: '#F59E0B' }}>
              ¡Últimas {product.stock}!
            </span>
          ) : (
            <span className="badge badge-success" style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)', color: '#34D399', borderColor: '#10B981' }}>
              Stock: {product.stock}
            </span>
          )}
        </div>
      </div>

      <div className="product-card-info">
        <span className="product-card-category">{product.categoria}</span>
        <h3 className="product-card-title" onClick={handleImageClick} title={product.nombre}>
          {product.nombre}
        </h3>

        {/* Sizes list preview if available */}
        {product.tallas && product.tallas.length > 0 && (
          <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.5rem', textAlign: 'left' }}>
            Tallas: {product.tallas.join(', ')}
          </p>
        )}

        <div className="product-card-prices">
          {hasOffer ? (
            <>
              <span className="product-price-current product-price-offer">
                {formatPrice(product.precioOferta!)}
              </span>
              <span className="product-price-original">
                {formatPrice(product.precio)}
              </span>
            </>
          ) : (
            <span className="product-price-current">
              {formatPrice(product.precio)}
            </span>
          )}
        </div>

        {/* Feedback alert below prices */}
        {feedbackMsg && (
          <div 
            style={{ 
              fontSize: '0.75rem', 
              padding: '0.4rem', 
              borderRadius: '4px', 
              marginBottom: '0.5rem',
              textAlign: 'center',
              backgroundColor: feedbackType === 'success' ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              color: feedbackType === 'success' ? '#34D399' : '#F87171',
              border: `1px solid ${feedbackType === 'success' ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`
            }}
          >
            {feedbackMsg}
          </div>
        )}

        <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
          <button 
            onClick={handleAddToCart}
            disabled={product.stock === 0 || adding}
            className="btn btn-primary product-card-action"
            style={{ flexGrow: 1, padding: '0.6rem 1rem' }}
          >
            <ShoppingCart size={16} />
            {product.stock === 0 ? 'Sin stock' : 'Al Carrito'}
          </button>
          
          <button 
            onClick={handleImageClick} 
            className="btn btn-outline" 
            style={{ padding: '0.6rem' }} 
            title="Ver Detalle"
          >
            <Eye size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};
