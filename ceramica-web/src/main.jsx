import React, { useEffect, useMemo, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { GlassLayer } from './vendor/liquid-glass/glass-layer.tsx'
import { GlassCard } from './vendor/liquid-glass/glass-card.tsx'
import './site.css'

const pieces = [
  { id: 'sol', title: 'Sol de barro', category: 'Naturaleza', image: 'assets/sol.png', tone: 'ocre', description: 'Una silueta solar para explorar líneas, puntos y contrastes cálidos.', detail: 'Pieza de inspiración popular, pensada para una tarde tranquila de color.' },
  { id: 'cactus', title: 'Cactus de barro', category: 'Naturaleza', image: 'assets/cactus.png', tone: 'salvia', description: 'Una forma inspirada en el desierto para imaginar colores y texturas.', detail: 'Sus líneas invitan a experimentar con colores y detalles.' },
  { id: 'animal', title: 'Ajolote', category: 'Animalitos', image: 'assets/ajolote.png', tone: 'coral', description: 'Una figura amable para pintar con gestos, manchas y personalidad.', detail: 'Una pieza juguetona para crear un personaje propio, sin reglas rígidas.' },
  { id: 'maceta', title: 'Maceta semilla', category: 'Hogar', image: 'assets/maceta.png', tone: 'terracota', description: 'Un formato cercano para pintar hojas, bordes y pequeños rituales.', detail: 'Diseñada para que el gesto de pintar se sienta cotidiano y propio.' }
]
const categories = ['Todas', 'Naturaleza', 'Animalitos', 'Hogar']

function Icon({ name }) {
  const paths = { arrow: 'M5 12h13m-6-6 6 6-6 6', search: 'm21 21-4.3-4.3M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4Z', heart: 'M20.8 8.8c0 5-8.8 10.2-8.8 10.2S3.2 13.8 3.2 8.8A4.8 4.8 0 0 1 12 6.1a4.8 4.8 0 0 1 8.8 2.7Z', close: 'm6 6 12 12M18 6 6 18', menu: 'M4 7h16M4 12h16M4 17h16', copy: 'M8 8h10v10H8zM6 16H4V4h12v2', chevron: 'm6 9 6 6 6-6' }
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="icon"><path d={paths[name]} /></svg>
}

function App() {
  const [category, setCategory] = useState('Todas')
  const [query, setQuery] = useState('')
  const [favorites, setFavorites] = useState([])
  const [selected, setSelected] = useState(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const searchRef = useRef(null)

  const filtered = useMemo(() => pieces.filter(piece => (category === 'Todas' || piece.category === category) && `${piece.title} ${piece.category} ${piece.description}`.toLowerCase().includes(query.toLowerCase())), [category, query])
  const toggleFavorite = (id) => setFavorites(value => value.includes(id) ? value.filter(item => item !== id) : [...value, id])
  const copyFavorites = async () => {
    const summary = favorites.length ? `Mis piezas favoritas en Luz de Barro: ${pieces.filter(piece => favorites.includes(piece.id)).map(piece => piece.title).join(', ')}.` : 'Todavía no he elegido piezas favoritas en Luz de Barro.'
    try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { setCopied(false) }
  }
  useEffect(() => {
    if (!selected) return
    const previous = document.activeElement
    const dialog = document.querySelector('[role=dialog]')
    dialog?.querySelector('button')?.focus()
    const onKey = e => {
      if (e.key === 'Escape') { e.preventDefault(); setSelected(null) }
      if (e.key === 'Tab' && dialog) {
        const controls = [...dialog.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),[tabindex]:not([tabindex="-1"])')]
        if (!controls.length) return
        if (e.shiftKey && document.activeElement === controls[0]) { e.preventDefault(); controls[controls.length - 1].focus() }
        else if (!e.shiftKey && document.activeElement === controls[controls.length - 1]) { e.preventDefault(); controls[0].focus() }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('keydown', onKey); previous?.focus?.() }
  }, [selected])

  return <>
    <header className="site-header" data-glass-host=""><GlassLayer material="clear" tint={0.45} blur={6} swell={false} />
      <div className="nav-shell wrap">
        <a className="brand" href="#inicio" aria-label="Luz de Barro, inicio"><span className="brand-mark">◒</span><span><b>Luz de Barro</b><small>figuras para pintar</small></span></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Navegación principal">
          <a href="#explora" onClick={() => setMenuOpen(false)}>Explora</a><a href="#como-funciona" onClick={() => setMenuOpen(false)}>Cómo funciona</a><a href="#preguntas" onClick={() => setMenuOpen(false)}>Preguntas</a>
        </nav>
        <button className="favorite-pill" data-glass-host="" onClick={() => document.querySelector('#favoritos')?.scrollIntoView({ behavior: 'smooth' })} aria-label={`Ver favoritos, ${favorites.length} elegidos`}><GlassLayer material="clear" tint={0.35} pull={false} /><Icon name="heart" /><span>{favorites.length}</span></button>
        <button className="menu-button" aria-label="Abrir menú" aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><Icon name={menuOpen ? 'close' : 'menu'} /></button>
      </div>
    </header>

    <main id="inicio">
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy"><p className="eyebrow">HECHO PARA BAJAR EL RITMO <span>✳</span></p><h1 id="hero-title">Pinta algo<br /><em>que se sienta</em><br />tuyo.</h1><p className="hero-text">Figuras de cerámica listas para pintar, inspiradas en los pequeños rituales que hacen hogar.</p><a className="button button-primary" data-glass-host="" href="#explora"><GlassLayer material="tinted" pull={false} />Explorar figuras <Icon name="arrow" /></a><p className="hero-note">Un momento para crear, a tu manera.</p></div>
        <div className="hero-art"><div className="image-frame"><img src="assets/hero.png" alt="Composición de figuras de cerámica listas para pintar" /><GlassCard className="hero-card"><span className="card-kicker">ELIGE TU RITMO</span><strong>Una pieza.<br /><i>Mil maneras.</i></strong><small>Deja que el color haga lo suyo.</small></GlassCard><span className="image-label">01 / 03</span></div></div>
      </section>

      <section className="marquee" aria-label="Principios de Luz de Barro"><div className="marquee-track">HECHO PARA LAS MANOS <span>✳</span> SIN PRISA, SIN REGLAS <span>✳</span> BARRO QUE ACOMPAÑA <span>✳</span> HECHO PARA LAS MANOS <span>✳</span></div></section>

      <section className="section wrap" id="explora" aria-labelledby="explora-title"><div className="section-head"><div><p className="eyebrow">01 / LA COLECCIÓN</p><h2 id="explora-title">Escoge una<br /><em>sensación.</em></h2></div><p className="section-intro">No hay forma correcta de pintar una pieza. Solo formas que te dan ganas de empezar.</p></div>
        <div className="toolbar"><div className="chips" role="tablist" aria-label="Filtrar por temática">{categories.map(item => <button key={item} role="tab" aria-selected={category === item} className={category === item ? 'chip active' : 'chip'} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="search"><Icon name="search" /><input ref={searchRef} value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar una forma" aria-label="Buscar una forma" /></label></div>
        <div className="catalog-grid">{filtered.map(piece => <GlassCard key={piece.id} className={`piece-card tone-${piece.tone}`}><div className="piece-visual"><img src={piece.image} alt="" /><button className={favorites.includes(piece.id) ? 'heart active' : 'heart'} onClick={() => toggleFavorite(piece.id)} aria-label={`${favorites.includes(piece.id) ? 'Quitar de' : 'Añadir a'} favoritos: ${piece.title}`}><Icon name="heart" /></button></div><div className="piece-info"><div><span>{piece.category}</span><h3>{piece.title}</h3></div><button className="text-button" onClick={() => setSelected(piece)} aria-label={`Ver detalles de ${piece.title}`}>Ver pieza <Icon name="arrow" /></button></div><p>{piece.description}</p></GlassCard>)}</div>
        {filtered.length === 0 && <div className="empty-state">No encontramos esa forma. Prueba otra palabra o vuelve a “Todas”.</div>}
      </section>

      <section className="story-section" id="como-funciona"><div className="wrap story-grid"><div className="story-image"><img src="assets/taller.png" alt="Manos pintando figuras de cerámica en un taller" /></div><div className="story-copy"><p className="eyebrow">02 / EL GESTO</p><h2>El taller<br /><em>empieza</em><br />contigo.</h2><p>Elige una figura, prepara tus colores y deja que la primera pincelada te diga por dónde seguir. Luz de Barro nace para hacer espacio a lo imperfecto, lo curioso y lo hecho a mano.</p><ol className="steps"><li><b>01</b><span><strong>Elige una forma</strong><small>Busca por tema o por intuición.</small></span></li><li><b>02</b><span><strong>Hazla tuya</strong><small>Combina colores, trazos y pausas.</small></span></li><li><b>03</b><span><strong>Déjala brillar</strong><small>Comparte el resultado o guárdalo para ti.</small></span></li></ol></div></div></section>

      <section className="favorites-section wrap" id="favoritos" aria-labelledby="favorites-title"><div className="favorite-panel"><div><p className="eyebrow">TU RINCÓN</p><h2 id="favorites-title">Tus piezas<br /><em>favoritas.</em></h2><p>{favorites.length ? `Has guardado ${favorites.length} ${favorites.length === 1 ? 'pieza' : 'piezas'} para volver a ellas.` : 'Guarda las formas que te hagan una cosquilla creativa.'}</p></div><GlassCard className="favorite-list">{favorites.length ? <>{favorites.map(id => { const piece = pieces.find(item => item.id === id); return <button className="favorite-row" key={id} onClick={() => setSelected(piece)}><span>{piece.title}</span><small>{piece.category}</small><Icon name="arrow" /></button> })}<button className="copy-button" onClick={copyFavorites}><Icon name="copy" /> {copied ? 'Resumen copiado' : 'Copiar resumen'}</button></> : <div className="favorite-empty"><span>♡</span><p>Aún no hay piezas aquí.<br />Tu selección empieza con un corazón.</p></div>}</GlassCard></div></section>

      <section className="faq-section wrap" id="preguntas" aria-labelledby="faq-title"><div className="section-head"><div><p className="eyebrow">03 / PREGUNTAS</p><h2 id="faq-title">Antes de<br /><em>pintar.</em></h2></div><p className="section-intro">Lo esencial para disfrutar el proceso, sin prisa.</p></div><div className="faq-list">{['¿Qué incluye cada figura?', '¿Necesito experiencia para empezar?', '¿Dónde puedo confirmar disponibilidad?', '¿Puedo guardar mis ideas?'].map((question, index) => <div className={openFaq === index ? 'faq-item open' : 'faq-item'} key={question}><button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>{question}</span><Icon name="chevron" /></button>{openFaq === index && <p>{index === 0 ? 'Las piezas se presentan como figuras de cerámica listas para pintar. Los detalles concretos de cada pieza quedan sujetos a confirmación fuera de esta página.' : index === 1 ? 'No. La colección está pensada para experimentar, desde el primer trazo hasta los acabados que quieras probar.' : index === 2 ? 'La disponibilidad de las figuras puede variar; consúltala antes de elegir tu pieza.' : 'Sí. Usa los corazones para armar una selección local y copia un resumen cuando quieras compartirla.'}</p>}</div>)}</div></section>
    </main>

    <footer className="footer"><div className="wrap footer-top"><a className="brand" href="#inicio"><span className="brand-mark">◒</span><span><b>Luz de Barro</b><small>figuras para pintar</small></span></a><p>Una invitación a hacer algo con las manos.</p><a href="#inicio" className="back-top">Volver arriba ↑</a></div><div className="wrap footer-bottom"><span>© Luz de Barro · Figuras para pintar</span><span>Cerámica, color y momentos para crear</span></div></footer>

    {selected && <div className="modal-backdrop" role="presentation" onMouseDown={e => e.target === e.currentTarget && setSelected(null)}><GlassCard className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><button className="modal-close" onClick={() => setSelected(null)} aria-label="Cerrar detalles"><Icon name="close" /></button><div className={`modal-visual tone-${selected.tone}`}><img src={selected.image} alt="" /></div><div className="modal-copy"><span className="eyebrow">{selected.category}</span><h2 id="modal-title">{selected.title}</h2><p>{selected.detail}</p><button className="button button-primary" data-glass-host="" onClick={() => { toggleFavorite(selected.id); setSelected(null) }}><GlassLayer material="tinted" pull={false} />{favorites.includes(selected.id) ? 'Quitar de favoritos' : 'Guardar en favoritos'} <Icon name="heart" /></button></div></GlassCard></div>}
  </>
}

createRoot(document.getElementById('root')).render(<App />)
