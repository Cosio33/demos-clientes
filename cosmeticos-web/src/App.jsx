import React, { useEffect, useMemo, useRef, useState } from 'react'
import { products } from './products'
import { GlassLayer, GlassStyles } from './vendor/liquid-glass/glass-layer'

const FALLBACKS = [
  'linear-gradient(145deg,#d5b59e 0%,#9b6958 50%,#4a302d 100%)',
  'linear-gradient(145deg,#c6b897,#8c9b78 52%,#364538)',
  'linear-gradient(145deg,#efd6c5,#b87563 55%,#582e2b)',
  'linear-gradient(145deg,#d8ccb9,#9c8f78 55%,#39352f)',
  'linear-gradient(145deg,#c7d0bc,#71806c 56%,#2f4034)',
  'linear-gradient(145deg,#efc7ae,#d07963 58%,#542d2a)',
]

const Icon = ({ name, size = 18 }) => {
  const paths = {
    bag: <><path d="M5 7h14l-1 13H6L5 7Z"/><path d="M9 8V5a3 3 0 0 1 6 0v3"/></>,
    search: <><circle cx="11" cy="11" r="6.5"/><path d="m16 16 5 5"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></>,
    moon: <><path d="M20.5 15.2A8.5 8.5 0 0 1 8.8 3.5 8.5 8.5 0 1 0 20.5 15.2Z"/></>,
    close: <><path d="m6 6 12 12M18 6 6 18"/></>,
    plus: <><path d="M12 5v14M5 12h14"/></>,
    minus: <path d="M5 12h14"/>,
    trash: <><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></>,
    heart: <path d="M20.8 8.9c0 5.1-8.8 10.1-8.8 10.1S3.2 14 3.2 8.9A4.5 4.5 0 0 1 12 6.6a4.5 4.5 0 0 1 8.8 2.3Z"/>,
    arrow: <><path d="M5 12h14M13 6l6 6-6 6"/></>,
    copy: <><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
    leaf: <><path d="M20 4C11 4 5 7 5 13a5 5 0 0 0 10 0c0-4-3-6-3-6"/><path d="M4 20c2-4 5-7 10-9"/></>,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function formatPrice(value) {
  if (typeof value !== 'number' || !Number.isFinite(value)) return 'Precio por confirmar'
  return new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 2 }).format(value)
}

function persist(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage may be unavailable */ }
}

function GlassHost({ as: Tag = 'div', className = '', children, ...props }) {
  return <Tag data-glass-host className={className} {...props}><GlassLayer material="clear" tint={0.32} blur={5} optics={{ borderColor: '#fff7ee', borderAlpha: 0.32, borderWidth: 1, shadow: 0.65 }} />{children}</Tag>
}

function ProductCard({ product, index, favorite, onFavorite, onAdd }) {
  return (
    <article className="product-card" data-glass-host>
      <GlassLayer material="clear" tint={0.2} blur={3} swell={false} optics={{ borderColor: '#fff7ee', borderAlpha: 0.28, borderWidth: 1, shadow: 0.45 }} />
      <div className="product-image" style={{ '--fallback': FALLBACKS[index % FALLBACKS.length] }}>
        <img src={product.image} alt="" loading="lazy" onError={(event) => { event.currentTarget.style.display = 'none' }} />
        <span className="image-label">{product.label || product.tone || 'NÁCAR'}</span>
        <button className={`favorite-button ${favorite ? 'is-favorite' : ''}`} type="button" aria-label={favorite ? `Quitar ${product.name} de favoritos` : `Guardar ${product.name} en favoritos`} aria-pressed={favorite} onClick={() => onFavorite(product.id)} data-glass-host>
          <GlassLayer material="clear" tint={0.28} blur={4} />
          <Icon name="heart" size={17} />
        </button>
      </div>
      <div className="product-copy">
        <p className="eyebrow">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <div className="product-footer">
          <span className="price">{formatPrice(product.price)}</span>
          <button className="add-button" type="button" onClick={() => onAdd(product)} data-glass-host>
            <GlassLayer material="clear" tint={0.4} blur={3} />
            <span>Añadir</span><Icon name="plus" size={16} />
          </button>
        </div>
      </div>
    </article>
  )
}

export default function App() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Todas')
  const [sort, setSort] = useState('featured')
  const [cart, setCart] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nacar-cart') || '{}') || {} } catch { return {} }
  })
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem('nacar-favorites') || '[]') || [] } catch { return [] }
  })
  const [theme, setTheme] = useState(() => {
    try { const saved = localStorage.getItem('nacar-theme'); if (saved === 'dark' || saved === 'light') return saved; return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light' } catch { return 'light' }
  })
  const [cartOpen, setCartOpen] = useState(false)
  const dialogRef = useRef(null)
  const [notice, setNotice] = useState('')
  const [orderText, setOrderText] = useState('')

  useEffect(() => { persist('nacar-cart', cart) }, [cart])
  useEffect(() => { persist('nacar-favorites', favorites) }, [favorites])
  useEffect(() => { document.documentElement.dataset.theme = theme; try { localStorage.setItem('nacar-theme', theme) } catch {} }, [theme])
  useEffect(() => { const dialog = dialogRef.current; if (!dialog) return; if (cartOpen && !dialog.open) dialog.showModal(); else if (!cartOpen && dialog.open) dialog.close() }, [cartOpen])

  const safeProducts = Array.isArray(products) ? products : []
  const categories = useMemo(() => ['Todas', ...new Set(safeProducts.map((item) => item.category).filter(Boolean))], [safeProducts])
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    const result = safeProducts.filter((item) => {
      const haystack = `${item.name} ${item.category} ${item.description} ${item.tone}`.toLowerCase()
      return (category === 'Todas' || item.category === category) && (!normalized || haystack.includes(normalized))
    })
    if (sort === 'name') return [...result].sort((a, b) => String(a.name).localeCompare(String(b.name), 'es'))
    if (sort === 'category') return [...result].sort((a, b) => String(a.category).localeCompare(String(b.category), 'es'))
    return result
  }, [safeProducts, query, category, sort])

  const cartItems = Object.entries(cart).map(([id, quantity]) => ({ product: safeProducts.find((item) => String(item.id) === String(id)), quantity })).filter((item) => item.product && item.quantity > 0)
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const allPriced = cartItems.length > 0 && cartItems.every(({ product }) => typeof product.price === 'number' && Number.isFinite(product.price))
  const total = allPriced ? cartItems.reduce((sum, { product, quantity }) => sum + product.price * quantity, 0) : null

  const addToCart = (product) => {
    setCart((current) => ({ ...current, [product.id]: (current[product.id] || 0) + 1 }))
    setNotice(`${product.name} añadido a tu selección`)
    window.setTimeout(() => setNotice(''), 2600)
  }
  const updateQuantity = (id, delta) => setCart((current) => { const next = Math.max(0, (current[id] || 0) + delta); const copy = { ...current }; if (next) copy[id] = next; else delete copy[id]; return copy })
  const toggleFavorite = (id) => setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id])
  const clearFilters = () => { setQuery(''); setCategory('Todas'); setSort('featured') }
  const copyOrder = async () => {
    const summary = cartItems.length ? cartItems.map(({ product, quantity }) => `${quantity} × ${product.name}`).join('\n') : 'Sin productos seleccionados'
    const text = `Selección NÁCAR\n${summary}${total !== null ? `\nTotal orientativo: ${formatPrice(total)}` : '\nPrecios por confirmar'}`
    try { await navigator.clipboard.writeText(text); setOrderText(''); setNotice('Resumen copiado') } catch { setOrderText(text); setNotice('Selecciona y copia el resumen') }
    window.setTimeout(() => setNotice(''), 3200)
  }

  return (
    <>
      <GlassStyles />
      <div className="site-shell">
        <header className="site-header" data-glass-host>
          <GlassLayer material="clear" tint={0.88} blur={10} swell={false} optics={{ tintColor: "#fffdf7", dark: { tintColor: "#fffdf7", tint: 0.88 }, borderColor: '#fff7ee', borderAlpha: 0.24, borderWidth: 1, shadow: 0.75 }} />
          <a href="#inicio" className="brand" aria-label="NÁCAR, volver al inicio"><span className="brand-mark">N</span><span><strong>NÁCAR</strong><small>estudio de belleza</small></span></a>
          <nav aria-label="Navegación principal"><a href="#coleccion">Colección</a><a href="#manifiesto">Manifiesto</a><button className="nav-link" type="button" onClick={() => setCartOpen(true)}>Tu selección</button></nav>
          <div className="header-actions">
            <button className="icon-button" type="button" aria-label={`Abrir selección, ${cartCount} productos`} onClick={() => setCartOpen(true)} data-glass-host><GlassLayer material="clear" tint={0.32} blur={4} /><Icon name="bag" size={19} />{cartCount > 0 && <span className="cart-count">{cartCount}</span>}</button>
            <button className="icon-button theme-toggle" type="button" aria-label={`Cambiar a tema ${theme === 'dark' ? 'claro' : 'oscuro'}`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} data-glass-host><GlassLayer material="clear" tint={0.32} blur={4} />{theme === 'dark' ? <Icon name="sun" size={18} /> : <Icon name="moon" size={18} />}</button>
          </div>
        </header>

        <main id="inicio">
          <section className="hero" aria-labelledby="hero-title">
            <div className="hero-content"><p className="kicker"><span /> Belleza esencial, mirada mexicana</p><h1 id="hero-title">Rituales que<br /><em>dejan huella.</em></h1><p className="hero-lede">Una selección curada para volver a ti. Texturas, tonos y gestos cotidianos con el carácter sereno de lo bien hecho.</p><a className="primary-button" href="#coleccion" data-glass-host><GlassLayer material="clear" tint={0.42} blur={5} />Explorar la colección <Icon name="arrow" size={17} /></a></div>
          </section>

          <section className="manifesto" id="manifiesto"><div className="manifesto-line" /><p>En NÁCAR, el cuidado no es exceso.<br /><strong>Es una forma de estar presente.</strong></p><span className="manifesto-note"><Icon name="leaf" size={18} /> Belleza a tu manera</span></section>

          <section className="catalog-section" id="coleccion" aria-labelledby="catalog-title"><div className="section-heading"><div><p className="kicker"><span /> La colección</p><h2 id="catalog-title">Objetos de <em>belleza</em></h2></div><p className="section-intro">Seis piezas para construir tu propio lenguaje. Explora por textura, tono o intuición.</p></div>
            <div className="catalog-tools" role="search"><label className="search-field" data-glass-host><GlassLayer material="clear" tint={0.3} blur={5} swell={false} /><Icon name="search" size={18} /><input type="search" placeholder="Buscar en la colección" aria-label="Buscar en la colección" value={query} onChange={(event) => setQuery(event.target.value)} /></label><div className="filter-row"><label>Filtrar <select value={category} onChange={(event) => setCategory(event.target.value)} aria-label="Filtrar por categoría">{categories.map((item) => <option key={item}>{item}</option>)}</select></label><label>Ordenar <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Ordenar catálogo"><option value="featured">Selección</option><option value="name">Nombre</option><option value="category">Categoría</option></select></label><button className="clear-button" type="button" onClick={clearFilters}>Limpiar filtros</button></div></div>
            <div className="results-meta"><span>{filtered.length} {filtered.length === 1 ? 'pieza' : 'piezas'}</span>{query || category !== 'Todas' || sort !== 'featured' ? <button type="button" onClick={clearFilters}>Restablecer búsqueda ×</button> : null}</div>
            <div className="product-grid">{filtered.map((product, index) => <ProductCard key={product.id} product={product} index={index} favorite={favorites.includes(product.id)} onFavorite={toggleFavorite} onAdd={addToCart} />)}</div>
            {filtered.length === 0 && <div className="empty-state"><p>No encontramos esa combinación.</p><button className="text-button" onClick={clearFilters} type="button">Ver toda la colección <Icon name="arrow" size={15} /></button></div>}
          </section>

          <section className="closing-note"><p className="kicker"><span /> Notas de estudio</p><h2>Lo esencial<br /><em>también puede ser bello.</em></h2><p>Construye una selección que se sienta tuya. Los precios mostrados son orientativos cuando están definidos; cualquier pieza sin precio conserva su valor por confirmar.</p></section>
        </main>

        <footer className="site-footer"><div className="footer-brand"><span className="brand-mark">N</span><div><strong>NÁCAR</strong><small>estudio de belleza</small></div></div><p>Un espacio para encontrar lo que va contigo.</p><span className="footer-year">Hecho para tus rituales</span></footer>

        <dialog ref={dialogRef} className="cart-modal" aria-labelledby="cart-title" onClose={() => setCartOpen(false)}><section className="cart-drawer" data-glass-host><GlassLayer material="clear" tint={0.6} blur={15} swell={false} optics={{ borderColor: '#fff7ee', borderAlpha: 0.4, borderWidth: 1, shadow: 0.8 }} /><div className="drawer-header"><div><p className="kicker"><span /> Tu selección</p><h2 id="cart-title">Una elección <em>personal</em></h2></div><button className="icon-button" type="button" onClick={() => setCartOpen(false)} aria-label="Cerrar selección" autoFocus data-glass-host><GlassLayer material="clear" tint={0.28} blur={4} /><Icon name="close" /></button></div>{cartItems.length === 0 ? <div className="drawer-empty"><Icon name="bag" size={30} /><p>Tu selección está esperando.</p><button className="text-button" type="button" onClick={() => setCartOpen(false)}>Explorar piezas <Icon name="arrow" size={15} /></button></div> : <><div className="cart-list">{cartItems.map(({ product, quantity }) => <div className="cart-item" key={product.id}><div className="cart-thumb" style={{ '--fallback': FALLBACKS[safeProducts.indexOf(product) % FALLBACKS.length] }} /><div className="cart-item-copy"><strong>{product.name}</strong><span>{formatPrice(product.price)}</span><div className="quantity"><button type="button" aria-label={`Disminuir cantidad de ${product.name}`} onClick={() => updateQuantity(product.id, -1)}><Icon name="minus" size={14} /></button><span>{quantity}</span><button type="button" aria-label={`Aumentar cantidad de ${product.name}`} onClick={() => updateQuantity(product.id, 1)}><Icon name="plus" size={14} /></button><button className="remove" type="button" aria-label={`Quitar ${product.name}`} onClick={() => updateQuantity(product.id, -quantity)}><Icon name="trash" size={14} /></button></div></div></div>)}</div><div className="cart-summary"><div><span>{allPriced ? 'Total' : 'Total por confirmar'}</span><strong>{total !== null ? formatPrice(total) : '—'}</strong></div><p>{allPriced ? 'Precios expresados en MXN.' : 'Algunas piezas no tienen precio definido todavía.'}</p><button className="primary-button wide" type="button" onClick={copyOrder} data-glass-host><GlassLayer material="clear" tint={0.44} blur={5} /><Icon name="copy" size={17} />Copiar resumen de pedido</button>{orderText && <label className="order-fallback">Selecciona y copia tu resumen<textarea readOnly value={orderText} onFocus={(event) => event.currentTarget.select()} /></label>}<small>Este resumen no realiza pagos ni envíos. Es solo una forma de guardar tu selección.</small></div></>}</section></dialog>
        {notice && <div className="toast" role="status" aria-live="polite" data-glass-host><GlassLayer material="clear" tint={0.52} blur={8} swell={false} />{notice}</div>}
      </div>
    </>
  )
}

