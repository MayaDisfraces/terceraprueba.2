import React, { createContext, useState, useEffect } from 'react';
import { User, LoginAttempt } from '../types/User';
import { 
  getStoredUsers, 
  saveStoredUsers, 
  getStoredCurrentUser, 
  saveStoredCurrentUser, 
  getStoredLoginAttempts, 
  saveStoredLoginAttempts 
} from '../services/storage';
import { initializeApiUsers } from '../services/api';
import { validateEmail, validatePassword, validateAge } from '../utils/validators';

interface AuthContextType {
  currentUser: User | null;
  users: User[];
  loginAttempts: Record<string, LoginAttempt>;
  loading: boolean;
  login: (email: string, contrasena: string) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  registerUser: (
    nombre: string,
    correo: string,
    fechaNacimiento: string,
    contrasena: string
  ) => Promise<{ success: boolean; message: string }>;
  isUserBlocked: (email: string) => boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [loginAttempts, setLoginAttempts] = useState<Record<string, LoginAttempt>>({});
  const [loading, setLoading] = useState(true);

  // Load initial data
  useEffect(() => {
    const initAuth = async () => {
      // First initialize from API (fetches and saves if not already present)
      await initializeApiUsers();
      
      // Load from LocalStorage
      const storedUsers = getStoredUsers();
      const storedCurrentUser = getStoredCurrentUser();
      const storedAttempts = getStoredLoginAttempts();
      
      setUsers(storedUsers);
      setCurrentUser(storedCurrentUser);
      setLoginAttempts(storedAttempts);
      setLoading(false);
    };
    
    initAuth();
  }, []);

  const isUserBlocked = (email: string): boolean => {
    const lowerEmail = email.toLowerCase();
    return !!loginAttempts[lowerEmail]?.blocked;
  };

  const login = async (email: string, contrasena: string): Promise<{ success: boolean; message: string }> => {
    const lowerEmail = email.toLowerCase();
    
    // Check if blocked
    const attemptsRecord = getStoredLoginAttempts();
    if (attemptsRecord[lowerEmail]?.blocked) {
      return { 
        success: false, 
        message: 'Usuario bloqueado permanentemente debido a 3 intentos fallidos de inicio de sesión.' 
      };
    }

    const allUsers = getStoredUsers();
    const foundUser = allUsers.find(u => u.correo.toLowerCase() === lowerEmail);

    if (!foundUser || foundUser.contrasena !== contrasena) {
      // Failed attempt
      const currentRecord = attemptsRecord[lowerEmail] || { attempts: 0, blocked: false };
      const newAttempts = currentRecord.attempts + 1;
      const isBlockedNow = newAttempts >= 3;
      
      attemptsRecord[lowerEmail] = {
        attempts: newAttempts,
        blocked: isBlockedNow
      };
      
      saveStoredLoginAttempts(attemptsRecord);
      setLoginAttempts(attemptsRecord);

      if (isBlockedNow) {
        return { 
          success: false, 
          message: 'Contraseña incorrecta. Has alcanzado el límite de 3 intentos fallidos y el usuario ha sido bloqueado permanentemente.' 
        };
      } else {
        return { 
          success: false, 
          message: `Contraseña o correo incorrectos. Intento ${newAttempts} de 3.` 
        };
      }
    }

    // Success
    // Reset attempts on successful login
    attemptsRecord[lowerEmail] = { attempts: 0, blocked: false };
    saveStoredLoginAttempts(attemptsRecord);
    setLoginAttempts(attemptsRecord);

    saveStoredCurrentUser(foundUser);
    setCurrentUser(foundUser);

    return { success: true, message: 'Inicio de sesión exitoso.' };
  };

  const logout = () => {
    saveStoredCurrentUser(null);
    setCurrentUser(null);
  };

  const registerUser = async (
    nombre: string,
    correo: string,
    fechaNacimiento: string,
    contrasena: string
  ): Promise<{ success: boolean; message: string }> => {
    const lowerEmail = correo.toLowerCase();

    // 1. Validations
    if (!nombre.trim() || !correo.trim() || !fechaNacimiento.trim() || !contrasena.trim()) {
      return { success: false, message: 'Todos los campos son obligatorios.' };
    }

    if (!validateEmail(correo)) {
      return { success: false, message: 'El correo debe terminar únicamente en @gmail.com o @inacap.cl.' };
    }

    if (!validateAge(fechaNacimiento)) {
      return { success: false, message: 'Debes tener al menos 18 años para registrarte.' };
    }

    if (!validatePassword(contrasena)) {
      return { 
        success: false, 
        message: 'La contraseña debe tener mínimo 8 caracteres, al menos 1 mayúscula, 1 minúscula, 1 número y 1 símbolo especial.' 
      };
    }

    // 2. Email uniqueness
    const allUsers = getStoredUsers();
    if (allUsers.some(u => u.correo.toLowerCase() === lowerEmail)) {
      return { success: false, message: 'El correo electrónico ya está registrado.' };
    }

    // 3. Register
    const newUser: User = {
      id: `usr-${Date.now()}`,
      nombre,
      correo: lowerEmail,
      fechaNacimiento,
      contrasena
    };

    const updatedUsers = [...allUsers, newUser];
    saveStoredUsers(updatedUsers);
    setUsers(updatedUsers);

    return { success: true, message: 'Usuario registrado exitosamente.' };
  };

  return (
    <AuthContext.Provider value={{
      currentUser,
      users,
      loginAttempts,
      loading,
      login,
      logout,
      registerUser,
      isUserBlocked
    }}>
      {children}
    </AuthContext.Provider>
  );
};
