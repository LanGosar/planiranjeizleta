import { Link } from 'react-router'
import ObrazecRacuna from '../components/ObrazecRacuna.jsx'

export default function Registracija() {
  return (
    <section>
      <h1>Registracija</h1>
      <p>Za preizkus obrazca uporabi izmišljene podatke.</p>
      <ObrazecRacuna registracija />
      <p><Link to="/prijava">Pojdi na prijavo</Link></p>
    </section>
  )
}
