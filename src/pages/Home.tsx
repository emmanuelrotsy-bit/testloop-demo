const SERVICES = [
  { title: 'Luminaires sur mesure', text: 'Des lampes dessinées et fabriquées pour votre intérieur.' },
  { title: 'Restauration', text: 'Nous redonnons vie à vos luminaires anciens.' },
  { title: 'Conseil en éclairage', text: 'Un plan d’éclairage pensé pièce par pièce.' },
]

export function Home() {
  return (
    <section>
      <h1 className="home-title">Bienvenue chez Atelier Lumière</h1>
      <p className="lead">Artisans luminaires depuis 1987.</p>
      <div className="cards">
        {SERVICES.map((s) => (
          <article key={s.title} className="card">
            <h2>{s.title}</h2>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
