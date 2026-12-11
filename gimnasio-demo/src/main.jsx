import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { GlassCard } from './vendor/liquid-glass/glass-card'
import { GlassLayer, GlassStyles } from './vendor/liquid-glass/glass-layer'

const glassOptics = {
  bendMode: 'radial',
  refraction: 1.08,
  dispersion: 0.06,
  saturation: 1.22,
  light: 0.82,
  rim: 0.88,
  cursorLight: true,
  shadow: 0.62,
}

function LiquidLink({ href, children, className = '', label, tint = 0.16, material = 'clear', optics = glassOptics }) {
  return (
    <a href={href} className={`liquid-link ${className}`} data-glass-host="" aria-label={label}>
      <GlassLayer material={material} tint={tint} blur={1.4} optics={optics} />
      <span className="liquid-link-label">{children}</span>
    </a>
  )
}

const approaches = [
  {
    number: '01',
    symbol: '↗',
    title: 'Fuerza con intención',
    description: 'Una rutina pensada para tu punto de partida y el objetivo que quieres alcanzar.',
    className: 'approach-card--lime',
  },
  {
    number: '02',
    symbol: '✦',
    title: 'Acompañamiento real',
    description: 'Guía cercana para avanzar con técnica, constancia y confianza.',
    className: 'approach-card--blue',
  },
  {
    number: '03',
    symbol: '◌',
    title: 'Comunidad que suma',
    description: 'Un ambiente que te recibe, celebra tus avances y te anima a volver.',
    className: 'approach-card--violet',
  },
]

const plans = [
  {
    label: 'PROPUESTA DE MUESTRA · 01',
    title: 'A tu ritmo',
    body: 'Acceso y una orientación inicial para empezar con claridad.',
  },
  {
    label: 'PROPUESTA DE MUESTRA · 02',
    title: 'Con acompañamiento',
    body: 'Sesiones guiadas y seguimiento adaptados a tus metas.',
    featured: true,
  },
  {
    label: 'PROPUESTA DE MUESTRA · 03',
    title: 'A tu medida',
    body: 'Una experiencia personalizada para tu nivel y tu rutina.',
  },
]

const buttonFilters = ['Todos', 'Fuerza', 'Cardio', 'Movilidad']

function ReservaSection() {
  const [filter, setFilter] = useState('Todos')
  const [reminder, setReminder] = useState(true)
  return (
    <section className="buttons-section section-pad" id="reserva" aria-labelledby="reserva-title">
      <div className="container section-heading">
        <div>
          <p className="section-label">04 / RESERVA TU CLASE</p>
          <h2 id="reserva-title">Reserva tu<br /><span>primera clase.</span></h2>
        </div>
        <p>Elige tu enfoque, activa tu recordatorio y aparta tu lugar. Sin complicaciones, sin compromiso.</p>
      </div>
      <div className="container buttons-stage">
        <GlassCard className="buttons-card" tint={0.18} blur={1.3} optics={glassOptics}>
          <p className="plan-label">ELIGE CÓMO EMPEZAR</p>
          <div className="buttons-row">
            <LiquidLink href="#contacto" className="nav-visit">Reserva tu clase <span aria-hidden="true">↗</span></LiquidLink>
            <LiquidLink href="#planes" className="liquid-link--solid" material="tinted">Ver planes <span aria-hidden="true">↘</span></LiquidLink>
            <LiquidLink href="#metodo" className="liquid-link--ghost">Conocer el método <span aria-hidden="true">↗</span></LiquidLink>
          </div>
          <p className="plan-label">ELIGE TU ENFOQUE</p>
          <div className="buttons-row" role="group" aria-label="Filtrar por enfoque">
            {buttonFilters.map((name) => (
              <button key={name} type="button" data-glass-host="" className={`filter-chip${filter === name ? ' filter-chip--active' : ''}`} aria-pressed={filter === name} onClick={() => setFilter(name)}>
                <GlassLayer material="clear" tint={filter === name ? 0.32 : 0.14} blur={1.4} optics={glassOptics} />
                <span className="liquid-link-label">{name}</span>
              </button>
            ))}
          </div>
          <p className="buttons-feedback" aria-live="polite">Enfoque seleccionado: <strong>{filter}</strong>{filter === 'Todos' ? ' · Se muestran todas las opciones.' : ` · Así se verían las clases de ${filter.toLowerCase()}.`}</p>
          <p className="plan-label">TU RECORDATORIO</p>
          <button type="button" data-glass-host="" className={`glass-switch${reminder ? ' glass-switch--on' : ''}`} role="switch" aria-checked={reminder} onClick={() => setReminder(!reminder)}>
            <span className="glass-switch-track">
              <GlassLayer material="clear" tint={0.2} blur={1.4} optics={glassOptics} />
              <span className="glass-switch-knob" aria-hidden="true" />
            </span>
            <span className="glass-switch-label">Recordarme mi próxima clase · {reminder ? 'Activado' : 'Desactivado'}</span>
          </button>
          <p className="sample-disclaimer">Sin compromiso · Reserva en menos de un minuto.</p>
        </GlassCard>
      </div>
    </section>
  )
}

const galleryItems = [
  { src: 'assets/gimnasio.png', alt: 'Fotografía de muestra: mujer entrenando con mancuernas en un gimnasio', caption: 'Entrenamiento con mancuernas' },
  { src: 'assets/galeria-espacio.jpg', alt: 'Fotografía de muestra: interior del gimnasio con mancuernas y luces verdes', caption: 'El espacio' },
  { src: 'assets/galeria-clase.jpg', alt: 'Fotografía de muestra: clase grupal entrenando con mancuernas', caption: 'Clases en grupo' },
]

const testimonials = [
  { quote: 'Llegué sin saber por dónde empezar y aquí me guiaron desde la primera sesión.', author: 'Miembro de ejemplo' },
  { quote: 'El ambiente me hace volver: entreno a mi ritmo y siempre hay alguien que te anima.', author: 'Miembro de ejemplo' },
  { quote: 'Por fin un lugar donde el progreso se siente, no solo se mide.', author: 'Miembro de ejemplo' },
]

const hours = [
  { days: 'Lunes a viernes', time: '6:00 – 22:00' },
  { days: 'Sábado', time: '8:00 – 20:00' },
  { days: 'Domingo', time: '9:00 – 14:00' },
]

function HoursSection() {
  return (
    <section className="hours-section section-pad" id="horarios" aria-labelledby="hours-title">
      <div className="container section-heading">
        <div>
          <p className="section-label">05 / HORARIOS Y UBICACIÓN</p>
          <h2 id="hours-title">Ven cuando<br /><span>te toque entrenar.</span></h2>
        </div>
        <p>Horarios de ejemplo · Reemplázalos con los horarios reales de tu gimnasio.</p>
      </div>
      <div className="container hours-grid">
        <GlassCard className="hours-card" tint={0.18} blur={1.3} optics={glassOptics}>
          <p className="plan-label">HORARIO DE EJEMPLO</p>
          <ul className="hours-list">
            {hours.map((row) => (
              <li key={row.days}><span>{row.days}</span><strong>{row.time}</strong></li>
            ))}
          </ul>
          <p className="sample-disclaimer">Horarios de muestra · Defínelos según tu negocio.</p>
        </GlassCard>
        <GlassCard className="hours-card hours-map-card" tint={0.18} blur={1.3} optics={glassOptics}>
          <p className="plan-label">UBICACIÓN DE EJEMPLO</p>
          <p className="hours-address">Tu dirección aquí<br /><span>Colonia de ejemplo, CDMX</span></p>
          <div className="hours-map" aria-label="Mapa de muestra"><span>MAPA DE MUESTRA</span><p>Reemplaza este bloque con el mapa real de tu gimnasio.</p></div>
          <LiquidLink href="#contacto" className="liquid-link--sm">Cómo llegar <span aria-hidden="true">↗</span></LiquidLink>
        </GlassCard>
      </div>
    </section>
  )
}

function GallerySection() {
  return (
    <section className="gallery-section section-pad" id="galeria" aria-labelledby="gallery-title">
      <div className="container section-heading">
        <div>
          <p className="section-label">06 / GALERÍA</p>
          <h2 id="gallery-title">El espacio<br /><span>en imágenes.</span></h2>
        </div>
        <p>Fotografías de muestra · Sustitúyelas por las fotos reales de tu gimnasio.</p>
      </div>
      <div className="container gallery-grid">
        {galleryItems.map((item) => (
          <figure className="gallery-item" key={item.src}>
            <img src={item.src} alt={item.alt} loading="lazy" />
            <figcaption><span>IMAGEN DE MUESTRA</span>{item.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

function TestimonialsSection() {
  return (
    <section className="testimonials-section section-pad" id="testimonios" aria-labelledby="testimonials-title">
      <div className="container section-heading">
        <div>
          <p className="section-label">07 / TESTIMONIOS</p>
          <h2 id="testimonials-title">Lo que se siente<br /><span>entrenar aquí.</span></h2>
        </div>
        <p>Testimonios de ejemplo · Reemplázalos con los de tus miembros reales. Sin resultados inventados.</p>
      </div>
      <div className="container testimonials-stage">
        {testimonials.map((item) => (
          <GlassCard key={item.quote} className="testimonial-card" tint={0.18} blur={1.3} optics={glassOptics}>
            <span className="testimonial-mark" aria-hidden="true">“</span>
            <p>{item.quote}</p>
            <footer><span className="testimonial-avatar" aria-hidden="true">+</span>{item.author} · Ejemplo</footer>
          </GlassCard>
        ))}
      </div>
    </section>
  )
}

function GymPage() {
  return (
    <div className="dark gym-site" id="inicio">
      <GlassStyles />

      <header className="site-header">
        <div className="container nav-shell">
          <GlassLayer material="clear" tint={0.12} blur={2} optics={glassOptics} />
          <a className="brand-lockup" href="#inicio" aria-label="Inicio: Tu logo aquí">
            <span className="brand-emblem" aria-hidden="true">+</span>
            <span className="brand-words"><small>GIMNASIO · DEMOSTRACIÓN</small><strong>Tu logo aquí</strong></span>
          </a>
          <nav className="main-nav" aria-label="Navegación principal">
            <a href="#metodo">Método</a>
            <a href="#experiencia">El espacio</a>
            <a href="#planes">Planes</a>
            <a href="#reserva">Reserva</a>
            <a href="#horarios">Horarios</a>
          </nav>
          <LiquidLink href="#contacto" className="nav-visit">Conoce el gimnasio <span aria-hidden="true">↗</span></LiquidLink>
        </div>
      </header>

      <main>
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="eyebrow"><span className="status-dot" aria-hidden="true" /> Así se vería tu sitio aquí</p>
              <p className="hero-kicker">ENTRENA CON INTENCIÓN · DEMO DE DISEÑO</p>
              <h1 id="hero-title">Tu fuerza.<br /><span>Tu siguiente</span><br />nivel.</h1>
              <p className="hero-description">Un gimnasio para construir fuerza, energía y confianza. Encuentra tu ritmo con entrenamiento inteligente y un equipo que te acompaña.</p>
              <div className="hero-actions">
                <LiquidLink href="#planes" className="liquid-link--solid" material="tinted">Explorar planes <span aria-hidden="true">↘</span></LiquidLink>
                <LiquidLink href="#metodo" className="liquid-link--ghost">Conocer el método <span aria-hidden="true">↗</span></LiquidLink>
              </div>
              <div className="hero-caption"><span className="caption-line" /> Una propuesta visual que puedes personalizar para tu marca</div>
            </div>

            <div className="hero-visual" aria-label="Imagen de muestra de un gimnasio">
              <div className="hero-image-frame">
                <img className="hero-image" src="assets/gimnasio.png" alt="Fotografía de muestra: mujer entrenando con mancuernas en un gimnasio" />
                <div className="photo-vignette" aria-hidden="true" />
                <div className="image-index" aria-hidden="true"><span>01</span><i /> IMAGEN DE MUESTRA</div>
                <GlassCard className="hero-glass-card" tint={0.2} blur={1.8} optics={glassOptics}>
                  <div className="glass-card-topline"><span className="status-dot" aria-hidden="true" /> ESPACIO · ENERGÍA · PROGRESO</div>
                  <p className="glass-card-title">Un lugar para<br /><strong>sentirte más fuerte.</strong></p>
                  <p className="glass-card-caption">Imagen de ejemplo · Sustitúyela por la de tu gimnasio</p>
                </GlassCard>
                <div className="corner-stamp" aria-hidden="true"><span>FUERZA</span><strong>∞</strong><span>EN MOVIMIENTO</span></div>
              </div>
              <p className="visual-note"><span>+</span> Cambia aquí tus fotografías, colores y mensajes</p>
            </div>
          </div>
        </section>

        <section className="proof-band" aria-label="Enfoques de entrenamiento">
          <div className="container proof-items">
            <p><span>01</span> Entrenamiento con propósito</p>
            <i aria-hidden="true" />
            <p><span>02</span> Acompañamiento cercano</p>
            <i aria-hidden="true" />
            <p><span>03</span> Progreso a tu manera</p>
          </div>
        </section>

        <section className="method-section section-pad" id="metodo" aria-labelledby="method-title">
          <div className="container section-heading">
            <div>
              <p className="section-label">01 / EL MÉTODO</p>
              <h2 id="method-title">Entrena mejor.<br /><span>Siéntete capaz.</span></h2>
            </div>
            <p>Sin rutinas genéricas. Creamos una experiencia de entrenamiento que se adapta a tus metas, tu nivel y tu día a día.</p>
          </div>
          <div className="container approach-stage">
            {approaches.map((item) => (
              <GlassCard key={item.number} className={`approach-card ${item.className}`} tint={0.18} blur={1.2} optics={glassOptics}>
                <span className="approach-number">{item.number}</span>
                <span className="approach-symbol" aria-hidden="true">{item.symbol}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="approach-link"><LiquidLink href="#contacto" className="liquid-link--sm" label={`Descubrir ${item.title}`}>Descubre más <span aria-hidden="true">↗</span></LiquidLink></div>
              </GlassCard>
            ))}
          </div>
        </section>

        <section className="experience-section section-pad" id="experiencia" aria-labelledby="experience-title">
          <div className="container experience-grid">
            <div className="experience-copy">
              <p className="section-label">02 / EL ESPACIO</p>
              <h2 id="experience-title">Un entorno<br />que te mueve.</h2>
              <p className="experience-description">Cada detalle cuenta: equipo para progresar, zonas para entrenar a tu manera y una comunidad que convierte el esfuerzo en algo que disfrutas.</p>
              <LiquidLink href="#contacto" className="liquid-link--sm">Imagina tu gimnasio aquí <span aria-hidden="true">↗</span></LiquidLink>
            </div>
            <div className="experience-notes">
              <div><span className="note-mark">A</span><p><strong>Espacios funcionales</strong><small>Una distribución pensada para moverte con libertad.</small></p></div>
              <div><span className="note-mark">B</span><p><strong>Entrenamiento a tu medida</strong><small>Servicios y horarios definidos contigo.</small></p></div>
              <div><span className="note-mark">C</span><p><strong>Una comunidad cercana</strong><small>Una identidad propia para tu gimnasio.</small></p></div>
              <p className="sample-disclaimer">Textos de ejemplo · Personaliza esta sección con lo que hace único a tu espacio.</p>
            </div>
          </div>
        </section>

        <section className="plans-section section-pad" id="planes" aria-labelledby="plans-title">
          <div className="container plans-heading">
            <div>
              <p className="section-label">03 / OPCIONES FLEXIBLES</p>
              <h2 id="plans-title">Elige cómo<br /><span>quieres avanzar.</span></h2>
            </div>
            <p className="plan-disclaimer">Los planes y condiciones de esta página son de muestra. Los definiremos según tu negocio.</p>
          </div>
          <div className="container plans-stage">
            {plans.map((plan) => (
              <GlassCard key={plan.label} className={`plan-card${plan.featured ? ' plan-card--featured' : ''}`} tint={plan.featured ? 0.14 : 0.2} blur={1.3} optics={glassOptics}>
                <p className="plan-label">{plan.label}</p>
                <h3>{plan.title}</h3>
                <p className="plan-body">{plan.body}</p>
                <div className="plan-link"><LiquidLink href="#contacto" className="liquid-link--sm">Conocer esta opción <span aria-hidden="true">↗</span></LiquidLink></div>
              </GlassCard>
            ))}
          </div>
        </section>

        <ReservaSection />

        <HoursSection />

        <GallerySection />

        <TestimonialsSection />

        <section className="contact-section" id="contacto" aria-labelledby="contact-title">
          <div className="container contact-stage">
            <div className="contact-glow" aria-hidden="true" />
            <div className="contact-copy">
              <p className="section-label">EL PRÓXIMO PASO</p>
              <h2 id="contact-title">Haz que tu gimnasio<br /><span>se vea como se siente.</span></h2>
              <p>Aquí puede ir tu invitación para conocer el espacio, reservar una clase o escribirte.</p>
            </div>
            <LiquidLink href="#inicio" className="contact-action">Solicita una visita <span aria-hidden="true">↗</span></LiquidLink>
            <p className="contact-footnote">Reserva sin compromiso · Te confirmamos por WhatsApp.</p>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-main">
          <div className="footer-logo"><span className="brand-emblem" aria-hidden="true">+</span><span>Tu logo aquí</span></div>
          <p>Propuesta conceptual para un sitio de gimnasio.<br /><span>Reemplaza el contenido de muestra con la identidad de tu negocio.</span></p>
          <LiquidLink href="#inicio" className="liquid-link--sm">Volver arriba <span aria-hidden="true">↑</span></LiquidLink>
        </div>
        <div className="container footer-bottom"><span>© Diseño de muestra · Contenido personalizable</span><span>Así se vería tu sitio aquí</span></div>
      </footer>
    </div>
  )
}

createRoot(document.getElementById('root')).render(<GymPage />)
