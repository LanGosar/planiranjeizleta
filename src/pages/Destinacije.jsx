import { useState } from 'react'
import KarticaDestinacije from '../components/KarticaDestinacije.jsx'
import { destinacije, kategorije } from '../data/destinacije.js'

export default function Destinacije() {
  const [iskanje, nastaviIskanje] = useState('')
  const [kategorija, nastaviKategorijo] = useState('')
  const vnos = iskanje.trim().toLowerCase()

  const rezultati = destinacije.filter((destinacija) => {
    const nazivUstreza = destinacija.naziv.toLowerCase().includes(vnos)
    const kategorijaUstreza = kategorija === '' || destinacija.kategorija === kategorija

    return nazivUstreza && kategorijaUstreza
  })

  return (
    <section>
      <h1>Destinacije</h1>
      <p>Razišči testne destinacije za športni izlet.</p>

      <div className="filtri-destinacij">
        <label>
          Išči po nazivu
          <input type="search" value={iskanje} onChange={(e) => nastaviIskanje(e.target.value)} />
        </label>
        <label>
          Dejavnost
          <select value={kategorija} onChange={(e) => nastaviKategorijo(e.target.value)}>
            <option value="">Vse dejavnosti</option>
            {kategorije.map((moznost) => <option key={moznost}>{moznost}</option>)}
          </select>
        </label>
      </div>

      {rezultati.length === 0 && <p role="status">Ni zadetkov.</p>}
      <div className="mreza-destinacij">
        {rezultati.map((destinacija) => (
          <KarticaDestinacije key={destinacija.id} destinacija={destinacija} />
        ))}
      </div>
    </section>
  )
}
