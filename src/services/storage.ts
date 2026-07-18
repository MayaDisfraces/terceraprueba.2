import { Product } from '../types/Product';
import { User, LoginAttempt } from '../types/User';
import { CartItem } from '../types/Cart';
import { INITIAL_PRODUCTS } from '../utils/products';

const KEYS = {
  USERS: 'maya_users',
  PRODUCTS: 'maya_products',
  CURRENT_USER: 'maya_current_user',
  LOGIN_ATTEMPTS: 'maya_login_attempts',
  CART_PREFIX: 'maya_cart_'
};

export const getStoredUsers = (): User[] => {
  const data = localStorage.getItem(KEYS.USERS);
  return data ? JSON.parse(data) : [];
};

export const saveStoredUsers = (users: User[]): void => {
  localStorage.setItem(KEYS.USERS, JSON.stringify(users));
};

export const getStoredProducts = (): Product[] => {
  const data = localStorage.getItem(KEYS.PRODUCTS);
  if (!data) {
    // Initialize with default products
    saveStoredProducts(INITIAL_PRODUCTS);
    return INITIAL_PRODUCTS;
  }
  
  const stored: Product[] = JSON.parse(data);
  let updated = false;
  const synchronized = stored.map(p => {
    const initial = INITIAL_PRODUCTS.find(ip => ip.id === p.id);
    if (initial && p.imagen !== initial.imagen) {
      updated = true;
      return { ...p, imagen: initial.imagen };
    }
    return p;
  });

  if (updated) {
    saveStoredProducts(synchronized);
    return synchronized;
  }
  
  return stored;
};

export const saveStoredProducts = (products: Product[]): void => {
  localStorage.setItem(KEYS.PRODUCTS, JSON.stringify(products));
};

export const getStoredCurrentUser = (): User | null => {
  const data = localStorage.getItem(KEYS.CURRENT_USER);
  return data ? JSON.parse(data) : null;
};

export const saveStoredCurrentUser = (user: User | null): void => {
  if (user) {
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user));
  } else {
    localStorage.removeItem(KEYS.CURRENT_USER);
  }
};

export const getStoredCart = (userId: string): CartItem[] => {
  if (!userId) return [];
  const data = localStorage.getItem(`${KEYS.CART_PREFIX}${userId}`);
  return data ? JSON.parse(data) : [];
};

export const saveStoredCart = (userId: string, cart: CartItem[]): void => {
  if (!userId) return;
  localStorage.setItem(`${KEYS.CART_PREFIX}${userId}`, JSON.stringify(cart));
};

export const clearStoredCart = (userId: string): void => {
  if (!userId) return;
  localStorage.removeItem(`${KEYS.CART_PREFIX}${userId}`);
};

export const getStoredLoginAttempts = (): Record<string, LoginAttempt> => {
  const data = localStorage.getItem(KEYS.LOGIN_ATTEMPTS);
  return data ? JSON.parse(data) : {};
};

export const saveStoredLoginAttempts = (attempts: Record<string, LoginAttempt>): void => {
  localStorage.setItem(KEYS.LOGIN_ATTEMPTS, JSON.stringify(attempts));
};
