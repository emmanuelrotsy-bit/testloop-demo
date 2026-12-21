import { useState } from 'react'
import { Home } from './pages/Home'
import { Realisations } from './pages/Realisations'
import { Contact } from './pages/Contact'
import './App.css'

type Page = 'accueil' | 'realisations' | 'contact'

const PAGES: { value: Page; label: string }[] = [
  { value: 'accueil', label: 'Accueil' },
  { value: 'realisations', label: 'Réalisations' },
  { value: 'contact', label: 'Contact' },
]

/** Petite app de démonstration pour TestLoop : trois pages, navigation sans routeur. */
export default function App() {
  const [page, setPage] = useState<Page>('accueil')

  return (
    <div className="layout">
      <header className="header">
        <span className="logo">Atelier Lumière</span>
        <nav className="nav">
          {PAGES.map((p) => (
            <button
              key={p.value}
              className={page === p.value ? 'active' : ''}
              onClick={() => setPage(p.value)}
            >
              {p.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="main">
        {page === 'accueil' && <Home />}
        {page === 'realisations' && <Realisations />}
        {page === 'contact' && <Contact />}
      </main>
      <footer className="footer">© 2026 Atelier Lumière — application de démonstration TestLoop</footer>
    </div>
  )
}
