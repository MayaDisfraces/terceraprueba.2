import React, { useState, useEffect, useMemo } from 'react';
import { Hero } from '../components/Hero';
import { FeaturedProducts } from '../components/FeaturedProducts';
import { Link } from 'react-router-dom';
import { Baby, Smile, Heart, Users, Star, Sparkles } from 'lucide-react';

export const Home: React.FC = () => {
  // Countdown target date set to 5 days in the future from now
  const targetDate = useMemo(() => {
    const date = new Date();
    date.setDate(date.getDate() + 5);
    date.setHours(23, 59, 59, 0);
    return date.getTime();
  }, []);

  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = targetDate - new Date().getTime();
      if (difference <= 0) {
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      }
      return {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60)
      };
    };

    setTimeLeft(calculateTimeLeft());

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  // Floating balloons and streamers configuration
  const decorations = useMemo(() => {
    const colors = ['#ff007f', '#00f0ff', '#eeff00', '#00ff66', '#ff00b3'];
    const balloons = Array.from({ length: 6 }).map((_, i) => ({
      id: `b-${i}`,
      left: `${10 + i * 16}%`,
      delay: `${i * 2.2}s`,
      color: colors[i % colors.length],
      duration: `${15 + i * 1.5}s`
    }));
    const streamers = Array.from({ length: 5 }).map((_, i) => ({
      id: `s-${i}`,
      left: `${15 + i * 18}%`,
      delay: `${i * 1.5}s`,
      color: colors[(i + 3) % colors.length],
      duration: `${12 + i * 1.8}s`
    }));
    const glitters = Array.from({ length: 12 }).map((_, i) => ({
      id: `g-${i}`,
      left: `${Math.random() * 90}%`,
      top: `${5 + Math.random() * 90}%`,
      delay: `${Math.random() * 4}s`,
      color: colors[i % colors.length],
      scale: 0.6 + Math.random() * 0.8
    }));
    return { balloons, streamers, glitters };
  }, []);

  return (
    <div className="home-page" style={{ position: 'relative', overflow: 'hidden' }}>
      
      {/* Floating Magic Background Decorations */}
      <div className="floating-decorations-container">
        {decorations.balloons.map(b => (
          <div 
            key={b.id} 
            className="floating-balloon" 
            style={{ 
              left: b.left, 
              color: b.color, 
              animationDelay: b.delay,
              animationDuration: b.duration
            }}
          />
        ))}
        {decorations.streamers.map(s => (
          <div 
            key={s.id} 
            className="floating-streamer" 
            style={{ 
              left: s.left, 
              color: s.color, 
              animationDelay: s.delay,
              animationDuration: s.duration
            }}
          />
        ))}
        {decorations.glitters.map(g => (
          <div 
            key={g.id} 
            className="sparkling-glitter" 
            style={{ 
              left: g.left, 
              top: g.top, 
              color: g.color, 
              animationDelay: g.delay,
              transform: `scale(${g.scale})`
            }}
          />
        ))}
      </div>

      <Hero />

      {/* Categories Section */}
      <section className="categories-section" style={{ padding: '6rem 0 3rem 0', position: 'relative', zIndex: 2 }}>
        <div className="container">
          <div className="section-title-wrapper">
            <span className="product-card-category text-neon-pink">Elige tu Estilo</span>
            <h2 className="section-title text-neon-yellow" style={{ display: 'block', margin: '0.5rem 0' }}>Categorías de Fantasía</h2>
          </div>
          
          <div className="products-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '2rem', marginTop: '3.5rem' }}>
            <div className="category-card-neon" style={{ '--card-glow-color': '#ff007f' } as React.CSSProperties}>
              <div className="category-icon-wrapper">
                <Baby size={28} />
              </div>
              <h3>Infantil</h3>
              <p>Disfraces mágicos, superhéroes y princesas para los más pequeños de la casa. Diseños cómodos y lavables.</p>
            </div>

            <div className="category-card-neon" style={{ '--card-glow-color': '#00f0ff' } as React.CSSProperties}>
              <div className="category-icon-wrapper">
                <Smile size={28} />
              </div>
              <h3>Adulto</h3>
              <p>Gran variedad de temáticas, disfraces de época, terror y fantasía para destacar en cualquier fiesta o evento social.</p>
            </div>

            <div className="category-card-neon" style={{ '--card-glow-color': '#eeff00' } as React.CSSProperties}>
              <div className="category-icon-wrapper">
                <Heart size={28} />
              </div>
              <h3>Parejas</h3>
              <p>Sets combinados ideales para dúos dinámicos. Destaca en conjunto con diseños creativos y complementarios.</p>
            </div>

            <div className="category-card-neon" style={{ '--card-glow-color': '#00ff66' } as React.CSSProperties}>
              <div className="category-icon-wrapper">
                <Users size={28} />
              </div>
              <h3>Grupos</h3>
              <p>Temáticas masivas perfectas para colegios, comparsas o agrupaciones. Precios especiales al por mayor.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <FeaturedProducts />
      </div>

      {/* Special Offers with Countdown */}
      <section className="offers-section" style={{ padding: '3rem 0', position: 'relative', zIndex: 2 }}>
        <div className="container">
          <div className="countdown-section-neon">
            <span className="product-card-category text-neon-cyan" style={{ fontSize: '0.9rem', letterSpacing: '0.15em' }}>¡Ofertas de Tiempo Limitado!</span>
            <h2 className="section-title text-neon-yellow" style={{ fontSize: '2.5rem', margin: '0.5rem 0' }}>La Magia a Precios Increíbles</h2>
            <p style={{ color: '#fff', maxWidth: '600px', margin: '0.5rem auto 2rem auto', fontSize: '1.05rem', lineHeight: '1.6' }}>
              Aprovecha nuestros descuentos exclusivos en disfraces seleccionados de la temporada. ¡La cuenta regresiva ha comenzado!
            </p>

            <div className="countdown-grid-neon">
              <div className="countdown-item-neon">
                <div className="countdown-num-neon">{timeLeft.days}</div>
                <div className="countdown-label-neon">Días</div>
              </div>
              <div className="countdown-item-neon">
                <div className="countdown-num-neon">{timeLeft.hours}</div>
                <div className="countdown-label-neon">Horas</div>
              </div>
              <div className="countdown-item-neon">
                <div className="countdown-num-neon">{timeLeft.minutes}</div>
                <div className="countdown-label-neon">Minutos</div>
              </div>
              <div className="countdown-item-neon">
                <div className="countdown-num-neon">{timeLeft.seconds}</div>
                <div className="countdown-label-neon">Segundos</div>
              </div>
            </div>

            <div style={{ marginTop: '3rem' }}>
              <Link to="/catalogo" className="btn btn-neon-cyan" style={{ fontSize: '1.05rem', padding: '0.85rem 2.5rem' }}>
                Aprovechar Ofertas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section" style={{ padding: '4rem 0 6rem 0', position: 'relative', zIndex: 2 }}>
        <div className="container">
          <div className="section-title-wrapper">
            <span className="product-card-category text-neon-pink">Experiencias Reales</span>
            <h2 className="section-title text-neon-yellow" style={{ display: 'block', margin: '0.5rem 0' }}>Clientes Satisfechos</h2>
          </div>

          <div className="testimonials-grid-neon">
            <div className="testimonial-card-neon">
              <div className="testimonial-client">
                <img src="/elsa.jpg" alt="Marta Gómez disfrazada" className="testimonial-avatar" />
                <div className="testimonial-client-info">
                  <h4>Marta Gómez</h4>
                  <span>Disfraz de Elsa Frozen</span>
                </div>
              </div>
              <div className="testimonial-stars">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <p className="testimonial-quote">
                "¡El disfraz de Elsa llegó rapidísimo y la calidad es espectacular! Mi hija brilló en su festival escolar y no se quiere quitar el vestido."
              </p>
            </div>

            <div className="testimonial-card-neon">
              <div className="testimonial-client">
                <img src="/Disfraz Payaso Multicolor Divertido.jpg" alt="Gonzalo Pinto disfrazado" className="testimonial-avatar" />
                <div className="testimonial-client-info">
                  <h4>Gonzalo Pinto</h4>
                  <span>Disfraz Payaso Divertido</span>
                </div>
              </div>
              <div className="testimonial-stars">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <p className="testimonial-quote">
                "Compré el disfraz de payaso de último minuto para una fiesta de disfraces en la oficina. Excelente atención, súper cómodo y divertidísimo."
              </p>
            </div>

            <div className="testimonial-card-neon">
              <div className="testimonial-client">
                <img src="/Disfraz Pirata de los Siete Mares.jpg" alt="Familia Rivas disfrazados" className="testimonial-avatar" />
                <div className="testimonial-client-info">
                  <h4>Familia Rivas</h4>
                  <span>Disfraces de Piratas</span>
                </div>
              </div>
              <div className="testimonial-stars">
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <p className="testimonial-quote">
                "El concepto de disfraces reciclados en excelente estado nos encantó. Compramos el set de piratas para toda la familia y nos ahorramos un montón."
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
