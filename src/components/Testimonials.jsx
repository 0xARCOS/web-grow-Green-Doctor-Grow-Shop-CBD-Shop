import styles from './Testimonials.module.css'

const testimonials = [
  {
    text: 'La mejor estética de grow shop en Madrid. Entrar aquí es como viajar en el tiempo pero con LEDs.',
    author: '@cultivador_urban',
    stars: 5,
  },
  {
    text: 'Vibrazo 50s + cultivo serio = Green Doctor. No hay más que hablar. El servicio es de 10.',
    author: '@cultivo_madrid',
    stars: 5,
  },
  {
    text: 'Compré un vinilo, un pre-roll CBD y los nutrientes para mi grow. Todo en el mismo sitio. ¿En serio?',
    author: '@vinilero_420',
    stars: 5,
  },
  {
    text: 'El sitio donde el Doctor sabe tu nombre, la música es siempre perfecta y el stock no falla.',
    author: '@alcala_verde',
    stars: 5,
  },
]

export default function Testimonials() {
  return (
    <section className={styles.section}>
      {/* Fondo checker oscuro */}
      <div className={styles.bg} aria-hidden="true" />

      <div className="container">
        <div className={`${styles.titleRow} fade-up`}>
          <span className={styles.neonLabel}>Qué dicen de nosotros</span>
          <h2 className={styles.title}>La comunidad<br />habla.</h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <figure key={i} className={`${styles.card} fade-up`} style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className={styles.stars}>
                {'★'.repeat(t.stars)}
                <span aria-label={`${t.stars} estrellas`} className="visually-hidden">{t.stars} estrellas</span>
              </div>
              <blockquote className={styles.quote}>
                <span className={styles.openQuote}>"</span>
                {t.text}
                <span className={styles.closeQuote}>"</span>
              </blockquote>
              <figcaption className={styles.author}>{t.author}</figcaption>
            </figure>
          ))}
        </div>

        <div className={`${styles.socialCta} fade-up`}>
          <span className={styles.socialText}>¿Nos visitas? Etiquétanos</span>
          <span className={styles.socialHandle}>@greendoctoralcala</span>
        </div>
      </div>
    </section>
  )
}
