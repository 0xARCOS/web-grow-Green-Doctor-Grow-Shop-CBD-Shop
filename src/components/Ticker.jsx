export default function Ticker() {
  const items = [
    'Ropa Streetwear 50s',
    'Vinilos & Merch',
    'CBD Premium',
    'Cultivo Indoor',
    'Alcalá de Henares',
    'Est. 2018',
    'Material de Invernadero',
    'Grow Shop',
  ]

  const doubled = [...items, ...items]

  return (
    <div className="ticker" role="marquee" aria-label="Categorías destacadas">
      <div className="ticker-inner" aria-hidden="true">
        {doubled.map((item, i) => (
          <span key={i} className="ticker-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
