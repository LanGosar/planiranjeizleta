import { Outlet } from 'react-router'
import Navigacija from '../components/Navigacija.jsx'

export default function Layout() {
  return (
    <>
      <a className="preskok" href="#glavna-vsebina">Preskoči na vsebino</a>
      <header className="glava">
        <p className="ime-aplikacije">Planiranje izleta</p>
        <Navigacija />
      </header>
      <main className="vsebina" id="glavna-vsebina" tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="noga">Planiranje izleta</footer>
    </>
  )
}
