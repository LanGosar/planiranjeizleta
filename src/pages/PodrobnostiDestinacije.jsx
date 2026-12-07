import { Link, useParams } from 'react-router'
import { destinacije } from '../data/destinacije.js'

export default function PodrobnostiDestinacije() {
  const { id } = useParams()
  const destinacija = destinacije.find((zapis) => zapis.id === id)

  if (!destinacija) {
    return (
      <section>
        <h1>Destinacija ni bila najdena</h1>
        <Link to="/destinacije">Nazaj na destinacije</Link>
      </section>
    )
  }

  return (
    <section>
      <Link to="/destinacije">Nazaj na destinacije</Link>
      <h1>{destinacija.naziv}</h1>
      <p>{destinacija.kategorija} · {destinacija.drzava}</p>
      <p>{destinacija.opis}</p>
    </section>
  )
}
