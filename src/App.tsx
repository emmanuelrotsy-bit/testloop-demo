import { useState } from 'react'
import { Home } from './pages/Home'
import { Contact } from './pages/Contact'
import './App.css'

type Page = 'accueil' | 'contact'

const today = new Date().toLocaleDateString('fr-FR', { dateStyle: 'full' })

/** Petite app de démonstration pour TestLoop : deux pages, navigation sans routeur. */
export default function App() {
  const [page, setPage] = useState<Page>('accueil')

  return (
    <div className="layout">
      <header className="header">
        <span className="logo">Atelier Lumière</span>
        <nav className="nav">
          <button className={page === 'accueil' ? 'active' : ''} onClick={() => setPage('accueil')}>
            Accueil
          </button>
          <button className={page === 'contact' ? 'active' : ''} onClick={() => setPage('contact')}>
            Contact
          </button>
        </nav>
      </header>
      <main className="main">{page === 'accueil' ? <Home /> : <Contact />}</main>
      <footer className="footer">
        © 2026 Atelier Lumière — application de démonstration TestLoop —{' '}
        {today}
      </footer>
    </div>
  )
}
