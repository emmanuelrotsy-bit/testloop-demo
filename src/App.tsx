import { useState } from 'react'
import { Home } from './pages/Home'
import { Commande } from './pages/Commande'
import { Contact } from './pages/Contact'
import './App.css'

type Page = 'accueil' | 'commande' | 'contact'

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
          <button className={page === 'commande' ? 'bold active' : 'bold'} onClick={() => setPage('commande')}>
            Commande
          </button>
          <button className={page === 'contact' ? 'active' : ''} onClick={() => setPage('contact')}>
            Contact
          </button>
        </nav>
      </header>
      <main className="main">
        {page === 'accueil' && <Home />}
        {page === 'commande' && <Commande />}
        {page === 'contact' && <Contact />}
      </main>
      <footer className="footer">© 2026 Atelier Lumière — application de démonstration TestLoop</footer>
    </div>
  )
}
