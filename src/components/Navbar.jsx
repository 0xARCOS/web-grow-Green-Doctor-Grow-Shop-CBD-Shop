import { useState, useEffect } from 'react'
import styles from './Navbar.module.css'

const navLinks = [
  { label: 'Ropa', href: '#categorias' },
  { label: 'Música', href: '#categorias' },
  { label: 'CBD', href: '#categorias' },
  { label: 'Cultivo', href: '#categorias' },
  { label: 'Sobre Nosotros', href: '#sobre-nosotros' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" className={styles.logo}>
          <LogoMark />
          <span className={styles.logoText}>
            <span className={styles.logoGreen}>Green</span>
            <span className={styles.logoDoc}>Doctor</span>
          </span>
        </a>

        <nav className={`${styles.nav} ${open ? styles.navOpen : ''}`}>
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={styles.navLink}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/34XXXXXXXXX"
            className={`btn btn-primary ${styles.navCta}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsappIcon /> WhatsApp
          </a>
        </nav>

        <button
          className={styles.burger}
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          <span className={`${styles.burgerLine} ${open ? styles.open : ''}`} />
          <span className={`${styles.burgerLine} ${open ? styles.open : ''}`} />
          <span className={`${styles.burgerLine} ${open ? styles.open : ''}`} />
        </button>
      </div>
    </header>
  )
}

function LogoMark() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="18" cy="18" r="17" fill="#1A1A1A" stroke="#D4AF37" strokeWidth="1.5"/>
      {/* Cruz médica */}
      <rect x="15" y="10" width="6" height="16" rx="1" fill="#0ABAB5"/>
      <rect x="10" y="15" width="16" height="6" rx="1" fill="#0ABAB5"/>
      {/* Hoja sutil */}
      <path d="M22 10 Q26 14 22 18 Q18 14 22 10Z" fill="#D4AF37" opacity="0.7"/>
    </svg>
  )
}

function WhatsappIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}
