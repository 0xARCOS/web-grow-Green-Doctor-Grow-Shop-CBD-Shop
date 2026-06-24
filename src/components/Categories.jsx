import styles from './Categories.module.css'

const categories = [
  {
    id: 'ropa',
    label: 'Ropa',
    tagline: 'Streetwear con vibe psicodélico',
    desc: 'Tees, hoodies y piezas de colección con la estética 50s aplicada al street de hoy.',
    color: 'var(--red)',
    shadow: 'var(--shadow-red)',
    Icon: RopaIcon,
    items: ['Vintage Grow Tee', 'CBD Jacket Limited', 'Retro Cap'],
  },
  {
    id: 'musica',
    label: 'Música & Merch',
    tagline: 'Suena como los 50s. Escala como hoy.',
    desc: 'Vinilos, ediciones especiales y merch de artistas. Para los que entienden que el sonido es sagrado.',
    color: 'var(--teal)',
    shadow: 'var(--shadow-teal)',
    Icon: MusicaIcon,
    items: ['Golden Era Vinyl', 'Diner Jukebox Merch', 'Ediciones Limitadas'],
  },
  {
    id: 'cbd',
    label: 'CBD Premium',
    tagline: 'Calidad de vinilo. En cada poro.',
    desc: 'Flores, pre-rolls y aceites CBD de primera. Cultivados con la misma obsesión con que se grababa un 45rpm.',
    color: 'var(--gold)',
    shadow: 'var(--shadow-gold)',
    Icon: CbdIcon,
    items: ['Premium Flower Blend', 'Golden Hour Pre-rolls', 'CBD Oil Drops'],
  },
  {
    id: 'cultivo',
    label: 'Material de Cultivo',
    tagline: 'Tecnología de hoy, actitud de siempre.',
    desc: 'Sistemas hidropónicos, luces LED 600W+, tiendas de cultivo. Todo lo que necesitas para crecer en serio.',
    color: 'var(--pink)',
    shadow: '4px 4px 0 #c800be',
    Icon: CultivoIcon,
    items: ['HydroPro LED 600W', 'Classic Grow Tent', 'Nutrientes Premium'],
  },
]

export default function Categories() {
  return (
    <section id="categorias" className={styles.section}>
      <div className="container">
        <div className="section-divider fade-up">
          <span>Nuestras Categorías</span>
        </div>

        <div className={styles.header}>
          <h2 className={`${styles.title} fade-up`}>
            Todo lo que<br />
            <span className={styles.titleAccent}>necesitas.</span>
          </h2>
          <p className={`${styles.subtitle} fade-up`}>
            Cuatro mundos, una actitud. Desde el hilo de tu camiseta
            hasta el lúmen de tu lámpara.
          </p>
        </div>

        <div className={styles.grid}>
          {categories.map((cat, i) => (
            <article
              key={cat.id}
              className={`${styles.card} fade-up`}
              style={{ '--card-color': cat.color, '--card-shadow': cat.shadow, animationDelay: `${i * 0.1}s` }}
            >
              <div className={styles.cardIcon}>
                <cat.Icon />
              </div>

              <div className={styles.cardBody}>
                <span className={`badge ${styles.cardBadge}`} style={{ borderColor: cat.color, color: cat.color }}>
                  {cat.tagline}
                </span>
                <h3 className={styles.cardTitle}>{cat.label}</h3>
                <p className={styles.cardDesc}>{cat.desc}</p>

                <ul className={styles.cardItems}>
                  {cat.items.map((item) => (
                    <li key={item}>
                      <span className={styles.bullet} style={{ color: cat.color }}>✦</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className={styles.cardFooter}>
                <a href={`#productos-${cat.id}`} className={`btn ${styles.cardBtn}`}>
                  Explorar →
                </a>
              </div>

              {/* Esquina decorativa */}
              <div className={styles.cornerDecor} aria-hidden="true">
                <svg width="40" height="40" viewBox="0 0 40 40">
                  <path d="M40 0 L40 40 L0 40" fill="none" stroke={cat.color} strokeWidth="2"/>
                  <circle cx="40" cy="40" r="4" fill={cat.color}/>
                </svg>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function RopaIcon() {
  return (
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 15 L10 30 L20 32 L20 65 L60 65 L60 32 L70 30 L60 15 C55 20 45 22 40 22 C35 22 25 20 20 15Z"
        fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
      <circle cx="40" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
      <line x1="35" y1="40" x2="45" y2="40" stroke="currentColor" strokeWidth="2" strokeDasharray="3 2"/>
      <path d="M28 50 Q40 55 52 50" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    </svg>
  )
}

function MusicaIcon() {
  return (
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      {/* Vinilo */}
      <circle cx="40" cy="40" r="28" fill="none" stroke="currentColor" strokeWidth="2.5"/>
      <circle cx="40" cy="40" r="18" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="40" cy="40" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
      <circle cx="40" cy="40" r="4" fill="currentColor"/>
      {/* Nota musical */}
      <text x="56" y="24" fontFamily="serif" fontSize="20" fill="currentColor" opacity="0.7">♪</text>
    </svg>
  )
}

function CbdIcon() {
  return (
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      {/* Hoja cannabis estilizada */}
      <path d="M40 70 L40 30" stroke="currentColor" strokeWidth="2.5"/>
      {/* Hojas */}
      <path d="M40 55 Q30 45 25 35 Q35 38 40 55Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M40 55 Q50 45 55 35 Q45 38 40 55Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M40 45 Q26 38 20 25 Q33 30 40 45Z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M40 45 Q54 38 60 25 Q47 30 40 45Z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M40 35 Q30 25 28 12 Q38 20 40 35Z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M40 35 Q50 25 52 12 Q42 20 40 35Z" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      {/* Base */}
      <path d="M32 70 Q40 65 48 70" stroke="currentColor" strokeWidth="2" fill="none"/>
    </svg>
  )
}

function CultivoIcon() {
  return (
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      {/* Tienda de cultivo */}
      <path d="M15 65 L15 35 L40 15 L65 35 L65 65 Z"
        fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/>
      {/* Puerta */}
      <rect x="32" y="45" width="16" height="20" rx="1" fill="none" stroke="currentColor" strokeWidth="2"/>
      {/* Ventilación */}
      <circle cx="40" cy="30" r="5" fill="none" stroke="currentColor" strokeWidth="1.5"/>
      {/* Rayos LED */}
      <line x1="40" y1="20" x2="40" y2="12" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2"/>
      <line x1="46" y1="22" x2="51" y2="16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2"/>
      <line x1="34" y1="22" x2="29" y2="16" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2"/>
    </svg>
  )
}
