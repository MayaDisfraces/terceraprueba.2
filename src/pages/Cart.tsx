import React, { useState } from 'react';
import { useCart } from '../hooks/useCart';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';
import { Trash2, ShoppingBag, Gift, ArrowRight, Minus, Plus, ShoppingCart, Sparkles, CheckCircle } from 'lucide-react';

export const Cart: React.FC = () => {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    subtotal, 
    discount, 
    total, 
    isBirthdayDiscountApplied,
    confirmPurchase 
  } = useCart();
  const { currentUser } = useAuth();
  
  const [purchaseStatus, setPurchaseStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP' }).format(price);
  };

  const handleQtyChange = (productId: string, currentQty: number, change: number, size?: string) => {
    updateQuantity(productId, currentQty + change, size);
  };

  const handleConfirm = async () => {
    setSubmitting(true);
    setPurchaseStatus(null);
    try {
      const result = await confirmPurchase();
      setPurchaseStatus({
        success: result.success,
        message: result.message
      });
    } catch (error) {
      setPurchaseStatus({
        success: false,
        message: 'Ocurrió un error inesperado al procesar la compra.'
      });
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  if (purchaseStatus?.success) {
    return (
      <div className="container cart-layout animate-fade" style={{ maxWidth: '600px', textAlign: 'center', padding: '6rem 0' }}>
        <div style={{ display: 'inline-flex', padding: '1rem', borderRadius: '50%', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', marginBottom: '2rem' }}>
          <CheckCircle size={64} />
        </div>
        <h2 className="cart-empty-title font-serif">¡Compra Confirmada!</h2>
        <p className="cart-empty-subtitle" style={{ marginBottom: '2rem' }}>
          {purchaseStatus.message}
        </p>
        <Link to="/catalogo" className="btn btn-accent">
          Seguir comprando
        </Link>
      </div>
    );
  }

  return (
    <div className="container cart-layout animate-fade">
      <div className="section-title-wrapper" style={{ textAlign: 'left', marginBottom: '3rem' }}>
        <span className="product-card-category">Tus Selecciones</span>
        <h2 className="section-title" style={{ display: 'block', margin: '0.5rem 0' }}>Mi Carrito</h2>
      </div>

      {purchaseStatus && !purchaseStatus.success && (
        <div className="auth-message-box auth-message-error" style={{ marginBottom: '2rem' }}>
          {purchaseStatus.message}
        </div>
      )}

      {cart.length === 0 ? (
        <div className="cart-empty-state">
          <ShoppingBag size={64} style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }} />
          <h2 className="cart-empty-title font-serif">Tu carrito está vacío</h2>
          <p className="cart-empty-subtitle">Explora nuestro catálogo y encuentra el disfraz o accesorio ideal.</p>
          <Link to="/catalogo" className="btn btn-primary">
            Explorar Catálogo
          </Link>
        </div>
      ) : (
        <div className="cart-grid">
          {/* Cart Items List */}
          <div>
            <div className="cart-items-list">
              {cart.map((item, idx) => {
                const itemPrice = item.product.precioOferta ?? item.product.precio;
                const itemTotal = itemPrice * item.cantidad;

                return (
                  <div key={`${item.product.id}-${item.tallaSeleccionada || idx}`} className="cart-item">
                    <div className="cart-item-img-wrapper">
                      <img src={item.product.imagen} alt={item.product.nombre} className="cart-item-img" />
                    </div>

                    <div className="cart-item-info">
                      <h3 className="cart-item-title">{item.product.nombre}</h3>
                      <div className="cart-item-meta">
                        <span>Categoría: <strong>{item.product.categoria}</strong></span>
                        {item.tallaSeleccionada && (
                          <span>Talla: <strong>{item.tallaSeleccionada}</strong></span>
                        )}
                        <span>Tipo: <strong>{item.product.tipo}</strong></span>
                      </div>
                      <div className="cart-item-price">
                        {formatPrice(itemPrice)} {item.product.precioOferta !== undefined && <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>(Oferta)</span>}
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="cart-item-qty">
                      <button 
                        onClick={() => handleQtyChange(item.product.id, item.cantidad, -1, item.tallaSeleccionada)}
                        className="btn cart-item-qty-btn"
                        title="Restar"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="cart-item-qty-val">{item.cantidad}</span>
                      <button 
                        onClick={() => handleQtyChange(item.product.id, item.cantidad, 1, item.tallaSeleccionada)}
                        disabled={item.product.stock <= 0}
                        className="btn cart-item-qty-btn"
                        title="Sumar"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    {/* Item Total Price */}
                    <div className="cart-item-total">
                      {formatPrice(itemTotal)}
                    </div>

                    {/* Delete Item Button */}
                    <button 
                      onClick={() => removeFromCart(item.product.id, item.tallaSeleccionada)}
                      className="cart-item-remove"
                      title="Eliminar producto"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Empty Cart Button Action */}
            <div className="cart-actions-row">
              <Link to="/catalogo" className="btn btn-outline">
                <ShoppingCart size={16} />
                Agregar más productos
              </Link>
              
              <button 
                onClick={clearCart} 
                className="btn btn-danger"
                style={{ display: 'inline-flex', gap: '8px' }}
              >
                <Trash2 size={16} />
                Vaciar Carrito
              </button>
            </div>
          </div>

          {/* Cart Summary Card */}
          <div className="cart-summary animate-scale">
            <h3 className="cart-summary-title font-serif">Resumen del Pedido</h3>
            
            <div className="cart-summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>

            {isBirthdayDiscountApplied && (
              <>
                <div className="cart-birthday-banner">
                  <Gift className="cart-birthday-banner-icon" size={18} />
                  <div className="cart-birthday-banner-text">
                    <strong>¡Feliz Cumpleaños!</strong> Se ha aplicado un 10% de descuento automáticamente a tu compra.
                  </div>
                </div>
                
                <div className="cart-summary-row">
                  <span>Descuento de Cumpleaños (10%)</span>
                  <span className="cart-summary-discount">-{formatPrice(discount)}</span>
                </div>
              </>
            )}

            <div className="cart-summary-row">
              <span>Envío</span>
              <span className="badge badge-success" style={{ textTransform: 'none' }}>Gratis</span>
            </div>

            <div className="cart-summary-row-bold">
              <span>Total</span>
              <span style={{ color: 'var(--accent)' }}>{formatPrice(total)}</span>
            </div>

            <button 
              onClick={handleConfirm}
              disabled={submitting}
              className="btn btn-accent cart-confirm-btn"
              style={{ marginTop: '1rem', padding: '1rem' }}
            >
              Confirmar Compra
              <ArrowRight size={18} />
            </button>
            
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '1rem', textAlign: 'center' }}>
              Al confirmar, se descontará el stock de los productos de forma permanente.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
