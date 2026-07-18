import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    mensaje: ''
  });

  const [errors, setErrors] = useState({
    nombre: '',
    correo: '',
    mensaje: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const validateForm = (): boolean => {
    let isValid = true;
    const newErrors = { nombre: '', correo: '', mensaje: '' };

    if (!formData.nombre.trim()) {
      newErrors.nombre = 'El nombre es obligatorio.';
      isValid = false;
    } else if (formData.nombre.length < 3) {
      newErrors.nombre = 'El nombre debe tener al menos 3 caracteres.';
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.correo.trim()) {
      newErrors.correo = 'El correo electrónico es obligatorio.';
      isValid = false;
    } else if (!emailRegex.test(formData.correo)) {
      newErrors.correo = 'Ingresa un correo electrónico válido.';
      isValid = false;
    }

    if (!formData.mensaje.trim()) {
      newErrors.mensaje = 'El mensaje es obligatorio.';
      isValid = false;
    } else if (formData.mensaje.length < 10) {
      newErrors.mensaje = 'El mensaje debe tener al menos 10 caracteres.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate form submission
      console.log('Contact form submitted:', formData);
      setSubmitted(true);
      setFormData({ nombre: '', correo: '', mensaje: '' });
      
      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 5000);
    }
  };

  return (
    <div className="container contact-layout animate-fade">
      <div className="section-title-wrapper">
        <span className="product-card-category">¿Tienes Dudas?</span>
        <h2 className="section-title">Contáctanos</h2>
        <p className="section-subtitle">Estamos aquí para ayudarte a resolver tus dudas sobre disfraces nuevos y reciclados.</p>
      </div>

      <div className="contact-grid">
        {/* Contact Information & Map */}
        <div className="contact-info-card">
          <h3 className="contact-info-title font-serif">Información de Contacto</h3>
          
          <div className="contact-info-list">
            <div className="contact-info-item">
              <div className="contact-info-icon-wrapper">
                <MapPin size={20} />
              </div>
              <div>
                <div className="contact-info-label">Dirección</div>
                <div className="contact-info-value">Americo Vespucio # 315, La Granja, Santiago, Chile</div>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon-wrapper">
                <Phone size={20} />
              </div>
              <div>
                <div className="contact-info-label">Teléfono</div>
                <div className="contact-info-value">+56 9 6000 600</div>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon-wrapper">
                <Mail size={20} />
              </div>
              <div>
                <div className="contact-info-label">Correo Institucional</div>
                <div className="contact-info-value">Margarita.salas03@inacapmail.cl</div>
              </div>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="contact-map-wrapper">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.6806870007873!2d-70.62145392430635!3d-33.51093957336585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9662d076d54fb4a7%3A0xe104db14ec6f5e1!2sINACAP%20La%20Granja!5e0!3m2!1ses-419!2scl!4v1700000000000!5m2!1ses-419!2scl"
              className="contact-map"
              allowFullScreen={true}
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Mapa INACAP La Granja"
            ></iframe>
          </div>
        </div>

        {/* Contact Form */}
        <div className="auth-card" style={{ maxWidth: 'none', textAlign: 'left' }}>
          <h3 className="contact-info-title font-serif" style={{ marginBottom: '0.5rem' }}>Envíanos un Mensaje</h3>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '0.9rem' }}>
            Completa el siguiente formulario y te responderemos a la brevedad.
          </p>

          {submitted && (
            <div className="auth-message-box auth-message-success" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
              <CheckCircle2 size={16} />
              <span>¡Mensaje enviado con éxito! Te contactaremos pronto.</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="nombre" className="form-label">Nombre Completo</label>
              <input
                type="text"
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="form-input"
                placeholder="Ingresa tu nombre"
              />
              {errors.nombre && <span className="form-error">{errors.nombre}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="correo" className="form-label">Correo Electrónico</label>
              <input
                type="email"
                id="correo"
                name="correo"
                value={formData.correo}
                onChange={handleChange}
                className="form-input"
                placeholder="correo@ejemplo.com"
              />
              {errors.correo && <span className="form-error">{errors.correo}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="mensaje" className="form-label">Mensaje o Consulta</label>
              <textarea
                id="mensaje"
                name="mensaje"
                rows={5}
                value={formData.mensaje}
                onChange={handleChange}
                className="form-input"
                placeholder="Escribe tu consulta aquí..."
                style={{ resize: 'vertical' }}
              ></textarea>
              {errors.mensaje && <span className="form-error">{errors.mensaje}</span>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              <Send size={16} />
              Enviar Mensaje
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
