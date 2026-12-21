import { useState } from 'react'

type Category = 'tout' | 'suspension' | 'lampe' | 'applique'

const FILTERS: { value: Category; label: string }[] = [
  { value: 'tout', label: 'Tout' },
  { value: 'suspension', label: 'Suspensions' },
  { value: 'lampe', label: 'Lampes' },
  { value: 'applique', label: 'Appliques' },
]

const PROJECTS: { name: string; category: Exclude<Category, 'tout'>; year: number }[] = [
  { name: 'Suspension Nacre', category: 'suspension', year: 2025 },
  { name: 'Lampe de bureau Orme', category: 'lampe', year: 2024 },
  { name: 'Applique en laiton brossé pour la bibliothèque du château de Valmont', category: 'applique', year: 2024 },
  { name: 'Lampe de chevet Lin', category: 'lampe', year: 2023 },
  { name: 'Suspension triple Canopée', category: 'suspension', year: 2023 },
  { name: 'Applique Atelier', category: 'applique', year: 2022 },
]

export function Realisations() {
  const [filter, setFilter] = useState<Category>('tout')
  const visible = filter === 'tout' ? PROJECTS : PROJECTS.filter((p) => p.category === filter)

  return (
    <section>
      <h1>Nos réalisations</h1>
      <div className="filters">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={filter === f.value ? 'filter filter-active' : 'filter'}
            aria-pressed={filter === f.value}
            onClick={() => setFilter(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <p className="count">
        {visible.length} réalisation{visible.length > 1 ? 's' : ''}
      </p>
      <ul className="projects">
        {visible.map((p) => (
          <li key={p.name} className="project">
            <span className="project-name">{p.name}</span>
            <span className="project-year">{p.year}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
