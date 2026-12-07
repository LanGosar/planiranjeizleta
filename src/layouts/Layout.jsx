import { Outlet } from 'react-router'
import Navigacija from '../components/Navigacija.jsx'

export default function Layout() {
  return (
    <>
      <header className="glava">
        <p className="ime-aplikacije">Planiranje izleta</p>
        <Navigacija />
      </header>
      <main className="vsebina">
        <Outlet />
      </main>
      <footer className="noga">Planiranje izleta</footer>
    </>
  )
}
