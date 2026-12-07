import { Link } from 'react-router'

export default function KarticaDestinacije({ destinacija }) {
  return (
    <article className="kartica-destinacije">
      <h2><Link to={'/destinacije/' + destinacija.id}>{destinacija.naziv}</Link></h2>
      <p>{destinacija.kategorija} · {destinacija.drzava}</p>
      <p>{destinacija.opis}</p>
    </article>
  )
}
