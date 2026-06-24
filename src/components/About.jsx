import styles from './About.module.css'

export default function About() {
  return (
    <section id="sobre-nosotros" className={styles.section}>
      <div className="container">
        <div className={styles.layout}>
          {/* Columna visual */}
          <div className={`${styles.visual} fade-in`} aria-hidden="true">
            <div className={styles.recordPlayer}>
              <RecordPlayerSVG />
            </div>
            <div className={styles.vinylFl}>
              <FloatingVinyl />
            </div>
          </div>

          {/* Columna texto */}
          <div className={styles.text}>
            <div className="section-divider fade-up">
              <span>Sobre Nosotros</span>
            </div>

            <h2 className={`${styles.title} fade-up`}>
              Desde 2018,<br />
              <span className={styles.titleScript}>trayendo la vibra<br />50s al mundo del cultivo.</span>
            </h2>

            <div className={`${styles.body} fade-up`}>
              <p>
                Green Doctor nació en Alcalá de Henares con una obsesión simple:
                que una grow shop pudiera tener tanta actitud como una tienda de discos de los 50.
                Que entrar a buscar nutrientes se sintiera como encontrar un vinilo raro.
              </p>
              <p>
                Somos más que una tienda. Somos la esquina donde el cultivador serio
                y el apasionado del sonido analógico se encuentran, comparten y aprenden.
                Donde el CBD se trata con la misma reverencia que un disco de Sun Records.
              </p>
              <p>
                El dueño colecciona jukebox. La música nunca para. El cultivo, tampoco.
              </p>
            </div>

            {/* Quote ornamental */}
            <blockquote className={`${styles.quote} fade-up`}>
              <span className={styles.quoteMarks}>"</span>
              El mejor surco de vinilo y la mejor raíz de cultivo
              tienen algo en común: los dos necesitan el ambiente perfecto.
              <span className={styles.quoteAttrib}>— El Doctor</span>
            </blockquote>

            {/* Datos clave */}
            <div className={`${styles.facts} fade-up`}>
              {[
                { n: '2018', label: 'Año de apertura' },
                { n: 'Alcalá', label: 'de Henares, Madrid' },
                { n: '4', label: 'Mundos en uno' },
                { n: '∞', label: 'Vinilos girados' },
              ].map(({ n, label }) => (
                <div key={n} className={styles.fact}>
                  <span className={styles.factNum}>{n}</span>
                  <span className={styles.factLabel}>{label}</span>
                </div>
              ))}
            </div>

            <a href="#contacto" className={`btn btn-primary fade-up ${styles.cta}`}>
              Visítanos →
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function RecordPlayerSVG() {
  return (
    <svg viewBox="0 0 300 260" xmlns="http://www.w3.org/2000/svg">
      {/* Base del tocadiscos */}
      <rect x="20" y="180" width="260" height="70" rx="6" fill="#1A1A1A" stroke="var(--gold)" strokeWidth="1.5"/>
      {/* Plato */}
      <circle cx="150" cy="160" r="110" fill="#1A1A1A" stroke="#333" strokeWidth="2"/>
      <circle cx="150" cy="160" r="100" fill="#111" stroke="var(--gold)" strokeWidth="1"/>
      {/* Vinilo */}
      <circle cx="150" cy="160" r="90" fill="#0A0A0A"/>
      {[80,65,50,35].map((r) => (
        <circle key={r} cx="150" cy="160" r={r} fill="none" stroke="#1a1a1a" strokeWidth="3"/>
      ))}
      {/* Etiqueta central */}
      <circle cx="150" cy="160" r="22" fill="var(--red)"/>
      <circle cx="150" cy="160" r="5" fill="#111"/>
      <text x="150" y="157" textAnchor="middle" fontFamily="'Dancing Script',cursive" fontSize="8" fill="var(--cream)">Green</text>
      <text x="150" y="167" textAnchor="middle" fontFamily="'Dancing Script',cursive" fontSize="8" fill="var(--cream)">Doctor</text>
      {/* Brazo */}
      <line x1="240" y1="80" x2="190" y2="155" stroke="var(--gold)" strokeWidth="3" strokeLinecap="round"/>
      <circle cx="240" cy="78" r="10" fill="#222" stroke="var(--gold)" strokeWidth="1.5"/>
      <circle cx="190" cy="155" r="5" fill="var(--teal)"/>
      {/* Botones */}
      <circle cx="250" cy="200" r="8" fill="#333" stroke="var(--gold)" strokeWidth="1"/>
      <circle cx="270" cy="200" r="8" fill="var(--red)" stroke="var(--gold)" strokeWidth="1"/>
    </svg>
  )
}

function FloatingVinyl() {
  return (
    <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
      <circle cx="60" cy="60" r="58" fill="#0A0A0A" stroke="var(--teal)" strokeWidth="1"/>
      {[50,42,34,26].map((r) => (
        <circle key={r} cx="60" cy="60" r={r} fill="none" stroke="#111" strokeWidth="2"/>
      ))}
      <circle cx="60" cy="60" r="14" fill="var(--teal)"/>
      <circle cx="60" cy="60" r="5" fill="#0A0A0A"/>
      <text x="60" y="58" textAnchor="middle" fontFamily="sans-serif" fontSize="5" fill="var(--black)">GD</text>
      <text x="60" y="65" textAnchor="middle" fontFamily="sans-serif" fontSize="4" fill="var(--black)">✦</text>
    </svg>
  )
}
