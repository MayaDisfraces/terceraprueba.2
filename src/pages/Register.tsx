import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { UserPlus, User as UserIcon, Calendar, Mail, Key, AlertTriangle } from 'lucide-react';
import { calculateAge } from '../utils/validators';

export const Register: React.FC = () => {
  const { registerUser, currentUser } = useAuth();
  const navigate = useNavigate();

  const [nombre, setNombre] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [repeatContrasena, setRepeatContrasena] = useState('');
  
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (currentUser) {
      navigate('/catalogo', { replace: true });
    }
  }, [currentUser, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    // Check password matching first
    if (contrasena !== repeatContrasena) {
      setErrorMsg('Las contraseñas no coinciden.');
      return;
    }

    setSubmitting(true);

    try {
      const result = await registerUser(nombre, correo, fechaNacimiento, contrasena);
      if (result.success) {
        setSuccessMsg(result.message + ' Redirigiendo al inicio de sesión...');
        setTimeout(() => {
          navigate('/login');
        }, 2000);
      } else {
        setErrorMsg(result.message);
      }
    } catch (err) {
      setErrorMsg('Ocurrió un error inesperado al intentar registrar el usuario.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  // Live age calculation helper
  const ageLabel = fechaNacimiento ? `Edad: ${calculateAge(fechaNacimiento)} años` : '';

  return (
    <div className="container auth-page animate-fade">
      <div className="auth-card" style={{ maxWidth: '520px' }}>
        <h2 className="auth-title font-serif">Crear Cuenta</h2>
        <p className="auth-subtitle">Regístrate para comprar disfraces exclusivos y guardar tu carrito.</p>

        {errorMsg && (
          <div className="auth-message-box auth-message-error" style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
            <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="auth-message-box auth-message-success">
            {successMsg}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="nombre" className="form-label">Nombre Completo</label>
            <div style={{ position: 'relative' }}>
              <UserIcon 
                size={16} 
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} 
              />
              <input
                type="text"
                id="nombre"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Margarita Salas"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="fechaNacimiento" className="form-label">
              Fecha de Nacimiento{' '}
              {ageLabel && <span style={{ float: 'right', fontSize: '0.8rem', color: 'var(--accent)' }}>{ageLabel}</span>}
            </label>
            <div style={{ position: 'relative' }}>
              <Calendar 
                size={16} 
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} 
              />
              <input
                type="date"
                id="fechaNacimiento"
                value={fechaNacimiento}
                onChange={(e) => setFechaNacimiento(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="correo" className="form-label">Correo Electrónico (@gmail.com o @inacap.cl)</label>
            <div style={{ position: 'relative' }}>
              <Mail 
                size={16} 
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} 
              />
              <input
                type="email"
                id="correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="margarita.salas03@inacap.cl"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contrasena" className="form-label">Contraseña</label>
            <div style={{ position: 'relative' }}>
              <Key 
                size={16} 
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} 
              />
              <input
                type="password"
                id="contrasena"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Mínimo 8 caracteres (A, a, 1, #)"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="repeatContrasena" className="form-label">Repetir Contraseña</label>
            <div style={{ position: 'relative' }}>
              <Key 
                size={16} 
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} 
              />
              <input
                type="password"
                id="repeatContrasena"
                value={repeatContrasena}
                onChange={(e) => setRepeatContrasena(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="Repite tu contraseña"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1.5rem' }}
            disabled={submitting}
          >
            <UserPlus size={16} />
            {submitting ? 'Creando cuenta...' : 'Registrar Cuenta'}
          </button>
        </form>

        <div className="auth-footer">
          ¿Ya tienes una cuenta?{' '}
          <Link to="/login" className="auth-link">
            Inicia sesión aquí
          </Link>
        </div>
      </div>
    </div>
  );
};
