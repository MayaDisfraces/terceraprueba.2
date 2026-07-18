export interface User {
  id: string;
  nombre: string;
  correo: string;
  fechaNacimiento: string; // YYYY-MM-DD
  contrasena: string;
}

export interface LoginAttempt {
  attempts: number;
  blocked: boolean;
}
