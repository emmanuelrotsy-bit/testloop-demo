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
      <div className="body">
        <aside className="sidebar">
          <p className="sidebar-title">Laissez la lumière raconter votre intérieur</p>
          <p className="sidebar-text">
            Une lampe bien choisie transforme une pièce en refuge. Offrez à vos soirées la douceur d’un luminaire
            qui vous ressemble.
          </p>
          <p className="sidebar-cta">Craquez pour la lumière de vos rêves ✨</p>
        </aside>
        <main className="main">{page === 'accueil' ? <Home /> : <Contact />}</main>
      </div>
      <footer className="footer">© 2026 Atelier Lumière — application de démonstration TestLoop</footer>
    </div>
  )
}
