import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" style={{ borderTop: '2px solid var(--border)', background: 'rgba(9, 0, 20, 0.9)' }}>
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand text-neon-pink">Maya Disfraces</div>
            <p className="footer-about" style={{ fontSize: '0.92rem', lineHeight: '1.6' }}>
              Especialistas en la venta de disfraces nuevos, reciclados, máscaras, maquillaje artístico y accesorios. 
              Promovemos la economía circular dando soluciones rápidas y sustentables para tus eventos y festividades.
            </p>
          </div>
          
          <div>
            <h4 className="footer-section-title">Enlaces Útiles</h4>
            <div className="footer-links">
              <Link to="/" className="footer-link">Inicio</Link>
              <Link to="/catalogo" className="footer-link">Catálogo de Productos</Link>
              <Link to="/contacto" className="footer-link">Formulario de Contacto</Link>
              <Link to="/carrito" className="footer-link">Mi Carrito</Link>
            </div>
          </div>
          
          <div>
            <h4 className="footer-section-title">Redes Sociales</h4>
            <p style={{ fontSize: '0.92rem', marginBottom: '1rem' }}>Síguenos en nuestras plataformas oficiales para enterarte de ofertas y nuevos ingresos de disfraces:</p>
            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" title="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" title="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-social-link" title="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
              </a>
            </div>
          </div>

          <div className="footer-newsletter">
            <h4 className="footer-section-title">Boletín Mágico</h4>
            <p style={{ fontSize: '0.92rem', marginBottom: '1rem' }}>Suscríbete para recibir ofertas exclusivas, cupones y novedades sobre nuevos disfraces.</p>
            <form className="newsletter-form-neon" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Tu correo electrónico" 
                className="newsletter-input-neon" 
                required 
              />
              <button type="submit" className="btn btn-neon-cyan" style={{ padding: '0.75rem 1.25rem' }}>
                Unirse
              </button>
            </form>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div>
            &copy; {currentYear} Maya Disfraces. Todos los derechos reservados.
          </div>
          <div className="footer-student-info">
            <span className="footer-student-name">Estudiante: Margarita Salas</span>
            <span>Correo: <a href="mailto:Margarita.salas03@inacapmail.cl" style={{ color: 'var(--accent)', textShadow: '0 0 6px rgba(238, 255, 0, 0.4)' }}>Margarita.salas03@inacapmail.cl</a></span>
            <span style={{ fontSize: '0.75rem', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <ShieldCheck size={12} /> Examen Web Front-End | INACAP La Granja
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
