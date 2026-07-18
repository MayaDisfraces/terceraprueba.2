import React, { useState } from 'react';
import { Product } from '../types/Product';
import { useCart } from '../hooks/useCart';
import { ShoppingCart, Plus, Minus, CheckCircle, AlertTriangle } from 'lucide-react';

interface ProductDetailProps {
  product: Product;
}

export const ProductDetail: React.FC<ProductDetailProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(
    product.tallas && product.tallas.length > 0 ? product.tallas[0] : ''
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price);
  };

  const handleQtyChange = (val: number) => {
    const newQty = quantity + val;
    if (newQty >= 1 && newQty <= product.stock) {
      setQuantity(newQty);
    }
  };

  const handleAdd = () => {
    const result = addToCart(product, quantity, selectedSize || undefined);
    setFeedback({
      success: result.success,
      message: result.message
    });

    // Clear feedback after 4 seconds
    setTimeout(() => {
      setFeedback(null);
    }, 4000);
  };

  const hasOffer = product.precioOferta !== undefined && product.precioOferta < product.precio;

  return (
    <div className="detail-grid animate-fade">
      {/* Product Image Column */}
      <div className="detail-gallery">
        <div className="detail-img-card">
          <img src={product.imagen} alt={product.nombre} className="detail-img" />
        </div>
      </div>

      {/* Product Information Column */}
      <div className="detail-info">
        <span className="detail-category">{product.categoria}</span>
        <h1 className="detail-title">{product.nombre}</h1>
        
        {/* Badges row */}
        <div className="detail-meta">
          <span className={`badge ${product.tipo === 'Nuevo' ? 'badge-accent' : 'badge-primary'}`}>
            Disfraz {product.tipo}
          </span>
          {product.nuevo && <span className="badge badge-success">Nuevo Ingreso</span>}
          {product.stock > 0 ? (
            <span className="badge badge-success" style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <CheckCircle size={12} /> Stock Disponible ({product.stock})
            </span>
          ) : (
            <span className="badge badge-error" style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
              <AlertTriangle size={12} /> Producto sin stock
            </span>
          )}
        </div>

        {/* Pricing */}
        <div className="detail-prices">
          {hasOffer ? (
            <>
              <span className="detail-price-current product-price-offer">
                {formatPrice(product.precioOferta!)}
              </span>
              <span className="detail-price-original">
                {formatPrice(product.precio)}
              </span>
              <span className="badge badge-success" style={{ marginLeft: '1rem', textTransform: 'none' }}>
                ¡Ahorras {formatPrice(product.precio - product.precioOferta!)}!
              </span>
            </>
          ) : (
            <span className="detail-price-current">
              {formatPrice(product.precio)}
            </span>
          )}
        </div>

        {/* Description */}
        <div className="detail-description-section">
          <h4 className="detail-section-title">Descripción</h4>
          <p className="detail-description">{product.descripcion}</p>
        </div>

        {/* Size Selection */}
        {product.tallas && product.tallas.length > 0 && (
          <div className="detail-options">
            <h4 className="detail-section-title">Seleccionar Talla</h4>
            <div className="detail-sizes-grid">
              {product.tallas.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  disabled={product.stock === 0}
                  className={`detail-size-btn ${selectedSize === size ? 'active' : ''}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Add to Cart Actions */}
        {product.stock > 0 ? (
          <div style={{ width: '100%' }}>
            <div className="detail-actions">
              <div className="detail-qty-wrapper">
                <button 
                  onClick={() => handleQtyChange(-1)} 
                  disabled={quantity <= 1}
                  className="detail-qty-btn"
                  title="Restar"
                >
                  <Minus size={16} />
                </button>
                <span className="detail-qty-val">{quantity}</span>
                <button 
                  onClick={() => handleQtyChange(1)} 
                  disabled={quantity >= product.stock}
                  className="detail-qty-btn"
                  title="Sumar"
                >
                  <Plus size={16} />
                </button>
              </div>

              <button 
                onClick={handleAdd}
                className="btn btn-primary detail-buy-btn"
              >
                <ShoppingCart size={18} />
                Agregar al Carrito
              </button>
            </div>
            
            <p className="detail-stock-status">
              Unidades máximas disponibles para compra: <strong>{product.stock}</strong>
            </p>
          </div>
        ) : (
          <div 
            style={{ 
              width: '100%', 
              padding: '1rem', 
              borderRadius: 'var(--radius-md)', 
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              color: '#F87171',
              border: '1px solid rgba(239, 68, 68, 0.3)',
              fontWeight: '500',
              textAlign: 'center',
              marginBottom: '2rem'
            }}
          >
            Este producto se encuentra agotado temporalmente. Si deseas consultar por reposición, contáctanos a través de nuestro formulario.
          </div>
        )}

        {/* Feedback Messages */}
        {feedback && (
          <div 
            className="auth-message-box" 
            style={{ 
              width: '100%', 
              marginTop: '1.5rem',
              backgroundColor: feedback.success ? 'rgba(16, 185, 129, 0.15)' : 'rgba(239, 68, 68, 0.15)',
              color: feedback.success ? '#34D399' : '#F87171',
              border: `1px solid ${feedback.success ? 'rgba(16, 185, 129, 0.3)' : 'rgba(239, 68, 68, 0.3)'}`
            }}
          >
            {feedback.message}
          </div>
        )}
      </div>
    </div>
  );
};
