import { useState, useRef } from 'react'
import styles from './FeaturedProducts.module.css'

const products = [
  {
    id: 1,
    name: 'Vintage Grow Tee',
    category: 'Ropa',
    price: 25,
    desc: 'Algodón 100%. Serigrafía de edición limitada. Tan suave como un groove de Fats Domino.',
    tag: 'BESTSELLER',
    tagColor: 'var(--red)',
    accent: 'var(--red)',
  },
  {
    id: 2,
    name: 'CBD Jacket Limited',
    category: 'Ropa',
    price: 120,
    desc: 'Chaqueta bomber con bordado exclusivo. Edición limitada de 50 unidades. No hay segunda vuelta.',
    tag: 'EDICIÓN LIMITADA',
    tagColor: 'var(--pink)',
    accent: 'var(--pink)',
  },
  {
    id: 3,
    name: 'Golden Era Vinyl Collection',
    category: 'Música',
    price: 40,
    desc: 'Selección curada de clásicos. Cada vinilo, una máquina del tiempo. Incluye slip mat exclusivo.',
    tag: 'COLECCIÓN',
    tagColor: 'var(--gold)',
    accent: 'var(--gold)',
  },
  {
    id: 4,
    name: 'Premium Flower Blend',
    category: 'CBD',
    price: 35,
    desc: 'Flores CBD de primera selección. Tanta calidad como el vinilo de tu abuela, pero sin el humo.',
    tag: 'TOP CALIDAD',
    tagColor: 'var(--teal)',
    accent: 'var(--teal)',
  },
  {
    id: 5,
    name: 'Golden Hour Pre-rolls',
    category: 'CBD',
    price: 12,
    desc: 'Pre-rolls premium. Perfectos para esa hora dorada al final del día. Sin filtro: pura vibra.',
    tag: 'PACK x5',
    tagColor: 'var(--gold)',
    accent: 'var(--gold)',
  },
  {
    id: 6,
    name: 'HydroPro LED 600W',
    category: 'Cultivo',
    price: 450,
    desc: 'La luz perfecta para tu canción favorita de la naturaleza. Espectro completo. Calor mínimo.',
    tag: 'PRO',
    tagColor: 'var(--teal)',
    accent: 'var(--teal)',
  },
  {
    id: 7,
    name: 'Classic Grow Tent 2x2',
    category: 'Cultivo',
    price: 180,
    desc: 'Tienda de cultivo profesional. 120x120x200cm. Reflectante 98%. Setup en 20 minutos.',
    tag: 'SETUP FÁCIL',
    tagColor: 'var(--red)',
    accent: 'var(--red)',
  },
  {
    id: 8,
    name: 'Diner Jukebox Merch',
    category: 'Música',
    price: 15,
    desc: 'Merch oficial con la estética de los diners 50s. Parches, pins, postales. Nostalgia en formato físico.',
    tag: 'MERCH',
    tagColor: 'var(--pink)',
    accent: 'var(--pink)',
  },
]

export default function FeaturedProducts() {
  const [active, setActive] = useState(0)
  const [dragging, setDragging] = useState(false)
  const dragStart = useRef(0)
  const maxIndex = products.length - getVisible()

  function getVisible() {
    if (typeof window === 'undefined') return 3
    if (window.innerWidth < 600) return 1
    if (window.innerWidth < 900) return 2
    return 3
  }

  const prev = () => setActive((a) => Math.max(0, a - 1))
  const next = () => setActive((a) => Math.min(maxIndex, a + 1))

  return (
    <section className={styles.section}>
      <div className="container">
        <div className="section-divider fade-up">
          <span>Productos Destacados</span>
        </div>

        <div className={`${styles.header} fade-up`}>
          <h2 className={styles.title}>
            Los favoritos<br />
            <span className={styles.titleAccent}>de la casa.</span>
          </h2>
          <div className={styles.controls}>
            <button className={`${styles.arrow} btn btn-outline`} onClick={prev} disabled={active === 0} aria-label="Anterior">
              ←
            </button>
            <span className={styles.counter}>
              <span className={styles.counterCurrent}>{String(active + 1).padStart(2, '0')}</span>
              <span>/</span>
              <span>{String(products.length).padStart(2, '0')}</span>
            </span>
            <button className={`${styles.arrow} btn btn-outline`} onClick={next} disabled={active >= maxIndex} aria-label="Siguiente">
              →
            </button>
          </div>
        </div>

        {/* Carrusel */}
        <div className={styles.carousel}>
          <div
            className={styles.track}
            style={{ transform: `translateX(calc(-${active} * (var(--card-w) + var(--gap))))` }}
          >
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className={styles.dots}>
          {products.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
              onClick={() => setActive(i)}
              aria-label={`Producto ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProductCard({ product, index }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <article
      className={`${styles.card} fade-up`}
      style={{ '--accent': product.accent, transitionDelay: `${index * 0.05}s` }}
    >
      {/* Tag */}
      <div className={styles.cardTag} style={{ background: product.tagColor }}>
        {product.tag}
      </div>

      {/* Imagen mock con patrón retro */}
      <div className={styles.cardImage}>
        <ProductMock product={product} />
      </div>

      {/* Info */}
      <div className={styles.cardBody}>
        <span className={`badge ${styles.category}`} style={{ borderColor: product.accent, color: product.accent }}>
          {product.category}
        </span>
        <h3 className={styles.cardName}>{product.name}</h3>
        <p className={styles.cardDesc}>{product.desc}</p>
      </div>

      <div className={styles.cardFooter}>
        <span className={styles.price}>
          <span className={styles.currency}>€</span>
          {product.price}
        </span>
        <button className={`btn btn-primary ${styles.addBtn}`}>
          + Añadir
        </button>
      </div>
    </article>
  )
}

function ProductMock({ product }) {
  const icons = {
    'Ropa': '👕',
    'Música': '🎵',
    'CBD': '🌿',
    'Cultivo': '💡',
  }

  const patterns = {
    'Ropa': { bg: '#C41E3A', secondary: '#9E1830' },
    'Música': { bg: '#0ABAB5', secondary: '#088F8B' },
    'CBD': { bg: '#D4AF37', secondary: '#B8960A' },
    'Cultivo': { bg: '#FF10F0', secondary: '#c800be' },
  }

  const p = patterns[product.category] || { bg: '#333', secondary: '#222' }

  return (
    <svg viewBox="0 0 280 180" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '180px' }}>
      {/* Fondo */}
      <rect width="280" height="180" fill={p.bg}/>
      {/* Patrón diagonal */}
      <pattern id={`diag-${product.id}`} width="20" height="20" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <line x1="0" y1="10" x2="20" y2="10" stroke={p.secondary} strokeWidth="6" opacity="0.3"/>
      </pattern>
      <rect width="280" height="180" fill={`url(#diag-${product.id})`}/>
      {/* Circulo central */}
      <circle cx="140" cy="90" r="55" fill={p.secondary} opacity="0.5"/>
      <circle cx="140" cy="90" r="40" fill={p.secondary} opacity="0.3"/>
      {/* Precio en starburst */}
      <polygon
        points="140,30 148,50 170,50 154,62 160,82 140,70 120,82 126,62 110,50 132,50"
        fill="#F5F1E3" opacity="0.9"
      />
      <text x="140" y="60" textAnchor="middle" fontFamily="'Archivo Black',sans-serif" fontSize="11" fill={p.bg} fontWeight="bold">
        €{product.price}
      </text>
      {/* Nombre del producto */}
      <rect x="20" y="130" width="240" height="36" rx="2" fill="rgba(0,0,0,0.4)"/>
      <text x="140" y="154" textAnchor="middle" fontFamily="'Archivo Black',sans-serif" fontSize="13" fill="#F5F1E3" letterSpacing="1">
        {product.name}
      </text>
    </svg>
  )
}
