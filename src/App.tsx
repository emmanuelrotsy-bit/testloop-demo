import { useState } from 'react'
import { Home } from './pages/Home'
import { Contact } from './pages/Contact'
import { Help } from './pages/Help'
import './App.css'

type Page = 'accueil' | 'contact' | 'aide'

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
          <button className={page === 'aide' ? 'active' : ''} onClick={() => setPage('aide')}>
            Aide
          </button>
        </nav>
      </header>
      <main className="main">{page === 'accueil' ? <Home /> : page === 'contact' ? <Contact /> : <Help />}</main>
      <footer className="footer">© 2026 Atelier Lumière — application de démonstration TestLoop</footer>
    </div>
  )
}
