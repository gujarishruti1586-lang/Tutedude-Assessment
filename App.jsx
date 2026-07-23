import { useState } from 'react'
import './App.css'

const menuItems = ['Home', 'About', 'Services', 'Contact']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="app">
      <nav className="navbar">
        <div className="navbar__brand">GreenWave</div>
        <button
          className="navbar__toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((value) => !value)}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
        <div className={`navbar__menu ${menuOpen ? 'navbar__menu--open' : ''}`}>
          <ul className="navbar__list">
            {menuItems.map((item) => (
              <li key={item} className="navbar__item">
                <a href={`#${item.toLowerCase()}`} className="navbar__link">
                  {item}
                </a>
              </li>
            ))}
          </ul>
          <a href="#create" className="navbar__button">
            Create Account
          </a>
        </div>
      </nav>
      <main className="hero">
        <div className="hero__content">
          <h1>Build better products with a responsive navbar.</h1>
          <p>Resize the browser to see the desktop, tablet, and mobile layouts.</p>
        </div>
      </main>
    </div>
  )
}

export default App
