import styles from './Footer.module.css'

const navCols = [
  {
    title: 'Tienda',
    links: [
      { label: 'Ropa', href: '#categorias' },
      { label: 'Música & Merch', href: '#categorias' },
      { label: 'CBD Premium', href: '#categorias' },
      { label: 'Material de Cultivo', href: '#categorias' },
    ],
  },
  {
    title: 'Info',
    links: [
      { label: 'Sobre Nosotros', href: '#sobre-nosotros' },
      { label: 'Contacto', href: '#contacto' },
      { label: 'Horario', href: '#contacto' },
      { label: 'Cómo Llegar', href: '#contacto' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Aviso Legal', href: '#' },
      { label: 'Privacidad', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'Info CBD', href: '#' },
    ],
  },
]

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/greendoctoralcala', Icon: IgIcon },
  { label: 'WhatsApp', href: 'https://wa.me/34XXXXXXXXX', Icon: WaIcon },
  { label: 'TikTok', href: 'https://tiktok.com/@greendoctor', Icon: TkIcon },
]

export default function Footer() {
  return (
    <footer className={styles.footer}>
      {/* Banda ornamental */}
      <div className={styles.ornament} aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => (
          <span key={i} className={styles.ornamentDiamond} />
        ))}
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Logo + descripción */}
        <div className={styles.brand}>
          <a href="#inicio" className={styles.logo}>
            <span className={styles.logoG}>Green</span>
            <span className={styles.logoD}>Doctor</span>
          </a>
          <p className={styles.brandDesc}>
            Grow Shop & CBD Shop<br />
            Alcalá de Henares, Madrid
          </p>
          <p className={styles.brandTagline}>
            "Where Vibes Meet Growth."
          </p>

          <div className={styles.socials}>
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                className={styles.socialLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>

        {/* Columnas de nav */}
        {navCols.map((col) => (
          <div key={col.title} className={styles.navCol}>
            <h4 className={styles.colTitle}>{col.title}</h4>
            <ul className={styles.colLinks}>
              {col.links.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className={styles.colLink}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className="container">
          <div className={styles.bottomInner}>
            <p className={styles.copy}>
              © {new Date().getFullYear()} Green Doctor Grow Shop & CBD Shop.
              Todos los derechos reservados.
            </p>
            <p className={styles.disclaimer}>
              ✦ Los productos CBD contienen &lt; 0,2% THC conforme al RD 1729/1999.
              Solo para mayores de 18 años.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function IgIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5"/>
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}

function WaIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

function TkIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.2 8.2 0 004.79 1.53V6.77a4.85 4.85 0 01-1.02-.08z"/>
    </svg>
  )
}
