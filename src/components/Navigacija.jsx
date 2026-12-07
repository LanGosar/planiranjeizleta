import { useState } from 'react'
import { NavLink } from 'react-router'

export default function Navigacija() {
  const [odprt, nastaviOdprt] = useState(false)

  function zapriMeni() {
    if (odprt) {
      document.getElementById('glavna-vsebina').focus()
    }

    nastaviOdprt(false)
  }

  return (
    <div className="meni">
      <button
        type="button"
        className="gumb-menija"
        aria-expanded={odprt}
        aria-controls="glavna-navigacija"
        onClick={() => nastaviOdprt(!odprt)}
      >
        <span aria-hidden="true">☰</span> Meni
      </button>
      <nav
        id="glavna-navigacija"
        className={odprt ? 'navigacija odprta' : 'navigacija'}
        aria-label="Glavna navigacija"
      >
        <NavLink to="/" end onClick={zapriMeni}>Domov</NavLink>
        <NavLink to="/destinacije" onClick={zapriMeni}>Destinacije</NavLink>
        <NavLink to="/nacrtovanje" onClick={zapriMeni}>Načrtovanje</NavLink>
        <NavLink to="/prijava" onClick={zapriMeni}>Prijava</NavLink>
        <NavLink to="/registracija" onClick={zapriMeni}>Registracija</NavLink>
      </nav>
    </div>
  )
}
