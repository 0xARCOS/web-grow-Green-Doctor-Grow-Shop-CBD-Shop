import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section id="inicio" className={styles.hero}>
      {/* Fondo checkerboard */}
      <div className={styles.checkerboard} aria-hidden="true" />

      {/* Starburst decorativo */}
      <div className={styles.starburst} aria-hidden="true">
        <Starburst />
      </div>

      {/* Discos vinilo */}
      <div className={`${styles.vinyl} ${styles.vinylLeft}`} aria-hidden="true">
        <VinylDisc color="var(--teal)" />
      </div>
      <div className={`${styles.vinyl} ${styles.vinylRight}`} aria-hidden="true">
        <VinylDisc color="var(--red)" />
      </div>

      <div className={`container ${styles.content}`}>
        <div className={styles.badge}>
          <span className="badge" style={{ borderColor: 'var(--gold)', color: 'var(--gold)' }}>
            Est. 2018 · Alcalá de Henares
          </span>
        </div>

        <h1 className={styles.headline}>
          <span className={styles.headlineScript}>Green Doctor.</span>
          <span className={styles.headlineSub}>Where Vibes Meet Growth.</span>
        </h1>

        <p className={styles.tagline}>
          Cultiva como en los 50,<br />
          pero con tecnología 2026.
        </p>

        <div className={styles.ctaGroup}>
          <a href="#categorias" className="btn btn-primary">
            <ShopIcon /> Explorar Tienda
          </a>
          <a href="#sobre-nosotros" className="btn btn-secondary">
            Nuestra Historia
          </a>
        </div>

        {/* Stats retro */}
        <div className={styles.stats}>
          <div className={styles.stat}>
            <span className={styles.statNum}>500+</span>
            <span className={styles.statLabel}>Productos</span>
          </div>
          <div className={styles.statDivider} aria-hidden="true">✦</div>
          <div className={styles.stat}>
            <span className={styles.statNum}>8 años</span>
            <span className={styles.statLabel}>En Alcalá</span>
          </div>
          <div className={styles.statDivider} aria-hidden="true">✦</div>
          <div className={styles.stat}>
            <span className={styles.statNum}>CBD</span>
            <span className={styles.statLabel}>Premium</span>
          </div>
        </div>
      </div>

      {/* Micrófono vintage SVG */}
      <div className={styles.micWrapper} aria-hidden="true">
        <VintageMic />
      </div>

      {/* Onda cromada inferior */}
      <div className={styles.wave} aria-hidden="true">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,40 C360,80 720,0 1080,40 C1260,60 1380,50 1440,40 L1440,80 L0,80 Z"
            fill="var(--cream)"
          />
        </svg>
      </div>
    </section>
  )
}

function Starburst() {
  const rays = Array.from({ length: 16 }, (_, i) => i)
  const angle = 360 / 16
  return (
    <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(200,200)">
        {rays.map((i) => {
          const rotation = i * angle
          return (
            <line
              key={i}
              x1="0" y1="0"
              x2="0" y2="-190"
              stroke={i % 2 === 0 ? 'var(--gold)' : 'var(--teal)'}
              strokeWidth={i % 4 === 0 ? '3' : '1.5'}
              opacity={i % 2 === 0 ? '0.6' : '0.3'}
              transform={`rotate(${rotation})`}
            />
          )
        })}
        <circle cx="0" cy="0" r="20" fill="none" stroke="var(--gold)" strokeWidth="2" opacity="0.5"/>
        <circle cx="0" cy="0" r="60" fill="none" stroke="var(--gold)" strokeWidth="1" opacity="0.3" strokeDasharray="4 8"/>
        <circle cx="0" cy="0" r="120" fill="none" stroke="var(--teal)" strokeWidth="1" opacity="0.2" strokeDasharray="2 10"/>
      </g>
    </svg>
  )
}

function VinylDisc({ color }) {
  return (
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
      <circle cx="60" cy="60" r="58" fill="#111" stroke="#333" strokeWidth="1"/>
      {[50, 42, 34, 26, 18].map((r) => (
        <circle key={r} cx="60" cy="60" r={r} fill="none" stroke="#222" strokeWidth="1.5"/>
      ))}
      <circle cx="60" cy="60" r="12" fill={color} opacity="0.9"/>
      <circle cx="60" cy="60" r="4" fill="#111"/>
      <path d="M30 60 Q60 20 90 60" stroke={color} strokeWidth="1" fill="none" opacity="0.3"/>
    </svg>
  )
}

function VintageMic() {
  return (
    <svg viewBox="0 0 160 320" xmlns="http://www.w3.org/2000/svg" className={styles.micSvg}>
      {/* Cuerpo del mic */}
      <ellipse cx="80" cy="100" rx="45" ry="75" fill="url(#micGrad)" stroke="var(--gold)" strokeWidth="2"/>
      {/* Rejilla */}
      {[-40,-28,-16,-4,4,16,28,40].map((y) => (
        <line key={y} x1="40" y1={100+y} x2="120" y2={100+y}
          stroke="var(--black)" strokeWidth="1.5" opacity="0.4"/>
      ))}
      {[-30,-18,-6,6,18,30].map((x) => (
        <line key={x} x1={80+x} y1="30" x2={80+x} y2="170"
          stroke="var(--black)" strokeWidth="1.5" opacity="0.4"/>
      ))}
      {/* Banda superior */}
      <ellipse cx="80" cy="30" rx="45" ry="8" fill="var(--gold)"/>
      {/* Banda inferior */}
      <ellipse cx="80" cy="170" rx="45" ry="8" fill="var(--gold)"/>
      {/* Cable */}
      <line x1="80" y1="175" x2="80" y2="240" stroke="var(--gold)" strokeWidth="4"/>
      {/* Base */}
      <ellipse cx="80" cy="240" rx="30" ry="8" fill="var(--black)" stroke="var(--gold)" strokeWidth="1.5"/>
      <rect x="68" y="240" width="24" height="20" rx="4" fill="var(--black)" stroke="var(--gold)" strokeWidth="1.5"/>
      <ellipse cx="80" cy="260" rx="30" ry="8" fill="var(--black)" stroke="var(--gold)" strokeWidth="1.5"/>

      <defs>
        <linearGradient id="micGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#888"/>
          <stop offset="30%" stopColor="#ddd"/>
          <stop offset="50%" stopColor="#f5f5f5"/>
          <stop offset="70%" stopColor="#ddd"/>
          <stop offset="100%" stopColor="#888"/>
        </linearGradient>
      </defs>
    </svg>
  )
}

function ShopIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
      <path d="M6 2 3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
      <line x1="3" y1="6" x2="21" y2="6"/>
      <path d="M16 10a4 4 0 01-8 0"/>
    </svg>
  )
}
