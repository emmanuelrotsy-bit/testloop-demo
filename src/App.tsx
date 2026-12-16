import { useState } from 'react'
import { Home } from './pages/Home'
import { Contact } from './pages/Contact'
import './App.css'

type Page = 'accueil' | 'contact'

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
      <div className="content">
        <main className="main">{page === 'accueil' ? <Home /> : <Contact />}</main>
        <aside className="sidebar">
          <section className="ad">
            <span className="ad-label">Publicité</span>
            <h2>Offre de printemps</h2>
            <p>-20 % sur toutes les suspensions jusqu’à la fin du mois.</p>
            <button className="ad-button">Découvrir</button>
          </section>
        </aside>
      </div>
      <footer className="footer">© 2026 Atelier Lumière — application de démonstration TestLoop</footer>
    </div>
  )
}
