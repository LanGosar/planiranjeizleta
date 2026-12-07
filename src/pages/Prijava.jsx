import { Link } from 'react-router'
import ObrazecRacuna from '../components/ObrazecRacuna.jsx'

export default function Prijava() {
  return (
    <section>
      <h1>Prijava</h1>
      <p>Za preizkus obrazca uporabi izmišljene podatke.</p>
      <ObrazecRacuna />
      <p><Link to="/registracija">Ustvari račun</Link></p>
    </section>
  )
}
