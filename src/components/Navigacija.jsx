import { NavLink } from 'react-router'

export default function Navigacija() {
  return (
    <nav className="navigacija" aria-label="Glavna navigacija">
      <NavLink to="/" end>Domov</NavLink>
      <NavLink to="/destinacije">Destinacije</NavLink>
      <NavLink to="/nacrtovanje">Načrtovanje</NavLink>
      <NavLink to="/prijava">Prijava</NavLink>
      <NavLink to="/registracija">Registracija</NavLink>
    </nav>
  )
}
