import React, { createContext, useState, useEffect, useMemo } from 'react';
import { CartItem } from '../types/Cart';
import { Product } from '../types/Product';
import { useAuth } from '../hooks/useAuth';
import { 
  getStoredCart, 
  saveStoredCart, 
  getStoredProducts, 
  saveStoredProducts 
} from '../services/storage';
import { isBirthdayToday } from '../utils/birthdayDiscount';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, size?: string) => { success: boolean; message: string };
  removeFromCart: (productId: string, size?: string) => void;
  updateQuantity: (productId: string, quantity: number, size?: string) => { success: boolean; message: string };
  clearCart: () => void;
  subtotal: number;
  discount: number;
  total: number;
  isBirthdayDiscountApplied: boolean;
  confirmPurchase: () => Promise<{ success: boolean; message: string }>;
}

export const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useAuth();
  const [cart, setCart] = useState<CartItem[]>([]);

  // Load cart when user changes
  useEffect(() => {
    if (currentUser) {
      const storedCart = getStoredCart(currentUser.id);
      setCart(storedCart);
    } else {
      setCart([]);
    }
  }, [currentUser]);

  // Save cart when it changes
  const saveCartHelper = (updatedCart: CartItem[]) => {
    setCart(updatedCart);
    if (currentUser) {
      saveStoredCart(currentUser.id, updatedCart);
    }
  };

  const addToCart = (product: Product, quantity: number, size?: string): { success: boolean; message: string } => {
    if (!currentUser) {
      return { success: false, message: 'Debe iniciar sesión para agregar al carrito.' };
    }

    // Refresh product stock from LocalStorage to ensure fresh data
    const allProducts = getStoredProducts();
    const dbProductIndex = allProducts.findIndex(p => p.id === product.id);
    if (dbProductIndex === -1) {
      return { success: false, message: 'Producto no encontrado.' };
    }
    const freshProduct = allProducts[dbProductIndex];

    if (freshProduct.stock <= 0) {
      return { success: false, message: 'Producto sin stock.' };
    }

    if (quantity > freshProduct.stock) {
      return { 
        success: false, 
        message: `No puedes agregar esa cantidad. Stock disponible: ${freshProduct.stock}.` 
      };
    }

    // Decrement stock in localStorage
    allProducts[dbProductIndex].stock -= quantity;
    saveStoredProducts(allProducts);

    const existingIndex = cart.findIndex(
      item => item.product.id === product.id && item.tallaSeleccionada === size
    );

    let updatedCart = [...cart];
    if (existingIndex !== -1) {
      updatedCart[existingIndex] = {
        ...updatedCart[existingIndex],
        cantidad: updatedCart[existingIndex].cantidad + quantity,
        product: { ...freshProduct, stock: allProducts[dbProductIndex].stock }
      };
    } else {
      updatedCart.push({
        product: { ...freshProduct, stock: allProducts[dbProductIndex].stock },
        cantidad: quantity,
        tallaSeleccionada: size
      });
    }

    saveCartHelper(updatedCart);
    window.dispatchEvent(new Event('storage'));

    return { success: true, message: 'Producto agregado al carrito.' };
  };

  const removeFromCart = (productId: string, size?: string) => {
    const itemToRemove = cart.find(
      item => item.product.id === productId && item.tallaSeleccionada === size
    );
    if (!itemToRemove) return;

    // Restore stock in localStorage
    const allProducts = getStoredProducts();
    const dbProductIndex = allProducts.findIndex(p => p.id === productId);
    if (dbProductIndex !== -1) {
      allProducts[dbProductIndex].stock += itemToRemove.cantidad;
      saveStoredProducts(allProducts);
    }

    const updatedCart = cart.filter(
      item => !(item.product.id === productId && item.tallaSeleccionada === size)
    );
    saveCartHelper(updatedCart);
    window.dispatchEvent(new Event('storage'));
  };

  const updateQuantity = (productId: string, quantity: number, size?: string): { success: boolean; message: string } => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return { success: true, message: 'Producto eliminado del carrito.' };
    }

    const allProducts = getStoredProducts();
    const dbProductIndex = allProducts.findIndex(p => p.id === productId);
    if (dbProductIndex === -1) {
      return { success: false, message: 'Producto no encontrado.' };
    }
    const freshProduct = allProducts[dbProductIndex];

    const cartItem = cart.find(item => item.product.id === productId && item.tallaSeleccionada === size);
    if (!cartItem) {
      return { success: false, message: 'Producto no encontrado en el carrito.' };
    }

    const diff = quantity - cartItem.cantidad;

    if (diff > 0 && diff > freshProduct.stock) {
      return { success: false, message: `Stock insuficiente. Disponible: ${freshProduct.stock}` };
    }

    // Update stock in localStorage
    allProducts[dbProductIndex].stock -= diff;
    saveStoredProducts(allProducts);

    const updatedCart = cart.map(item => {
      if (item.product.id === productId && item.tallaSeleccionada === size) {
        return { 
          ...item, 
          cantidad: quantity,
          product: { ...item.product, stock: allProducts[dbProductIndex].stock }
        };
      }
      return item;
    });

    saveCartHelper(updatedCart);
    window.dispatchEvent(new Event('storage'));

    return { success: true, message: 'Cantidad actualizada.' };
  };

  const clearCart = () => {
    const allProducts = getStoredProducts();
    
    cart.forEach(item => {
      const dbProductIndex = allProducts.findIndex(p => p.id === item.product.id);
      if (dbProductIndex !== -1) {
        allProducts[dbProductIndex].stock += item.cantidad;
      }
    });

    saveStoredProducts(allProducts);
    saveCartHelper([]);
    window.dispatchEvent(new Event('storage'));
  };

  // Birthday discount calculation (10%)
  const isBirthdayDiscountApplied = useMemo(() => {
    if (!currentUser) return false;
    return isBirthdayToday(currentUser.fechaNacimiento);
  }, [currentUser]);

  // Calculations
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => {
      const price = item.product.precioOferta ?? item.product.precio;
      return acc + price * item.cantidad;
    }, 0);
  }, [cart]);

  const discount = useMemo(() => {
    if (isBirthdayDiscountApplied) {
      return Math.round(subtotal * 0.1);
    }
    return 0;
  }, [subtotal, isBirthdayDiscountApplied]);

  const total = useMemo(() => {
    return subtotal - discount;
  }, [subtotal, discount]);

  // Confirm purchase
  const confirmPurchase = async (): Promise<{ success: boolean; message: string }> => {
    if (!currentUser) {
      return { success: false, message: 'Debe iniciar sesión para realizar la compra.' };
    }

    if (cart.length === 0) {
      return { success: false, message: 'El carrito está vacío.' };
    }

    // Since the stock was already decremented upon adding/updating,
    // we simply finalize by clearing the cart and keeping the stock discounted.
    saveStoredCart(currentUser.id, []);
    setCart([]);
    window.dispatchEvent(new Event('storage'));

    return { 
      success: true, 
      message: '¡Compra confirmada con éxito! Tu disfraz ya está reservado.' 
    };
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      subtotal,
      discount,
      total,
      isBirthdayDiscountApplied,
      confirmPurchase
    }}>
      {children}
    </CartContext.Provider>
  );
};
