import { Link } from 'react-router'

export default function Domov() {
  return (
    <section>
      <h1>Načrtuj športni izlet</h1>
      <p>Izberi dejavnost na prostem in poišči primerno destinacijo za svoj izlet.</p>
      <Link to="/nacrtovanje">Začni načrtovanje</Link>
    </section>
  )
}
