import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { LogIn, Key, Mail, AlertTriangle } from 'lucide-react';

export const Login: React.FC = () => {
  const { login, currentUser, isUserBlocked } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Redirect if already logged in
  useEffect(() => {
    if (currentUser) {
      navigate('/catalogo', { replace: true });
    }
  }, [currentUser, navigate]);

  // Determine where to redirect after successful login
  const from = (location.state as any)?.from?.pathname || '/catalogo';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Por favor completa todos los campos.');
      return;
    }

    setSubmitting(true);

    try {
      const result = await login(email, password);
      if (result.success) {
        setSuccessMsg(result.message);
        setTimeout(() => {
          navigate(from, { replace: true });
        }, 1500);
      } else {
        setErrorMsg(result.message);
      }
    } catch (err) {
      setErrorMsg('Ocurrió un error inesperado al intentar iniciar sesión.');
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-page animate-fade">
      <div className="auth-card">
        <h2 className="auth-title font-serif">Iniciar Sesión</h2>
        <p className="auth-subtitle">Ingresa tus credenciales para acceder a tu cuenta y comprar.</p>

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
            <label htmlFor="email" className="form-label">Correo Electrónico</label>
            <div style={{ position: 'relative' }}>
              <Mail 
                size={16} 
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} 
              />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setErrorMsg('');
                }}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="correo@ejemplo.com"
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
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setErrorMsg('');
                }}
                className="form-input"
                style={{ paddingLeft: '2.5rem' }}
                placeholder="••••••••"
                required
              />
            </div>
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1.5rem' }}
            disabled={submitting || isUserBlocked(email)}
          >
            <LogIn size={16} />
            {submitting ? 'Iniciando sesión...' : 'Ingresar'}
          </button>
        </form>

        <div className="auth-footer">
          ¿No tienes una cuenta?{' '}
          <Link to="/registro" className="auth-link">
            Regístrate aquí
          </Link>
        </div>

        {/* Tip for preloaded users */}
        <div 
          style={{ 
            marginTop: '2rem', 
            padding: '0.8rem', 
            borderRadius: 'var(--radius-sm)', 
            backgroundColor: 'rgba(212, 175, 55, 0.1)', 
            border: '1px solid rgba(212, 175, 55, 0.2)',
            fontSize: '0.75rem',
            color: 'var(--text-secondary)',
            textAlign: 'left'
          }}
        >
          <strong style={{ color: 'var(--accent)' }}>Usuarios demo cargados de la API:</strong>
          <ul style={{ paddingLeft: '1.2rem', marginTop: '0.25rem' }}>
            <li>Sincere@april.biz (Pass: Inacap123)</li>
            <li>Shanna@melissa.tv (Pass: Inacap123)</li>
            <li>Nathan@yesenia.net (Pass: Inacap123)</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
