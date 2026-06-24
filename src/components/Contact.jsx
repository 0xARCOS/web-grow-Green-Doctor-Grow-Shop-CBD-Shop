import styles from './Contact.module.css'

const hours = [
  { day: 'Lunes – Viernes', time: '10:00 – 20:00' },
  { day: 'Sábado', time: '11:00 – 14:00 / 17:00 – 20:30' },
  { day: 'Domingo', time: 'Cerrado' },
]

export default function Contact() {
  return (
    <section id="contacto" className={styles.section}>
      <div className="container">
        <div className="section-divider fade-up">
          <span>Encuéntranos</span>
        </div>

        <div className={styles.layout}>
          {/* Info */}
          <div className={styles.info}>
            <h2 className={`${styles.title} fade-up`}>
              Ven a la<br />
              <span className={styles.titleAccent}>tienda.</span>
            </h2>

            {/* Horario */}
            <div className={`${styles.block} fade-up`}>
              <h3 className={styles.blockTitle}>
                <ClockIcon /> Horario
              </h3>
              <table className={styles.hoursTable}>
                <tbody>
                  {hours.map(({ day, time }) => (
                    <tr key={day}>
                      <td className={styles.dayCell}>{day}</td>
                      <td className={styles.timeCell}>{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Dirección */}
            <div className={`${styles.block} fade-up`}>
              <h3 className={styles.blockTitle}>
                <PinIcon /> Dirección
              </h3>
              <address className={styles.address}>
                <strong>Green Doctor Grow Shop</strong><br />
                Alcalá de Henares, Madrid<br />
                <span className={styles.addressSub}>Pregúntanos por DM la ubicación exacta</span>
              </address>
            </div>

            {/* CTA WhatsApp + Redes */}
            <div className={`${styles.ctaGroup} fade-up`}>
              <a
                href="https://wa.me/34XXXXXXXXX"
                className={`btn btn-primary ${styles.waCta}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WaIcon /> WhatsApp
              </a>
              <a
                href="https://instagram.com/greendoctoralcala"
                className={`btn btn-outline ${styles.igCta}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <IgIcon /> Instagram
              </a>
            </div>

            {/* Disclaimer CBD */}
            <p className={`${styles.disclaimer} fade-up`}>
              ✦ Los productos CBD que comercializamos cumplen con la legislación
              española vigente (contenido en THC &lt; 0,2%). No vendemos ni
              asesoramos sobre productos ilegales.
            </p>
          </div>

          {/* Mapa */}
          <div className={`${styles.mapWrapper} fade-in`}>
            <div className={styles.mapFrame}>
              <iframe
                title="Green Doctor Grow Shop — Mapa"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3035.8707830786376!2d-3.366096!3d40.481663!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd424f34b29d8365%3A0x4df44b6f95e2cf1a!2sAlcal%C3%A1%20de%20Henares!5e0!3m2!1ses!2ses!4v1700000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className={styles.mapBadge}>
              <PinIcon />
              <span>Alcalá de Henares · Madrid</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  )
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

function WaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

function IgIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  )
}
