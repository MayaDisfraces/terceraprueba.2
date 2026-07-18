import { useState, useEffect, useCallback } from 'react';
import { Product } from '../types/Product';
import { getStoredProducts } from '../services/storage';

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshProducts = useCallback(() => {
    const list = getStoredProducts();
    setProducts(list);
    setLoading(false);
  }, []);

  useEffect(() => {
    refreshProducts();

    // Listen for storage events (e.g. from other tabs or local stock updates)
    const handleStorageChange = () => {
      refreshProducts();
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [refreshProducts]);

  return {
    products,
    loading,
    refreshProducts
  };
};
