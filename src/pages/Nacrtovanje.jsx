import { useEffect, useRef, useState } from 'react'
import Gumb from '../components/Gumb.jsx'
import SporociloObrazca from '../components/SporociloObrazca.jsx'
import VzorcniNacrt from '../components/VzorcniNacrt.jsx'
import PoljeObrazca from '../components/PoljeObrazca.jsx'
import { destinacije, kategorije } from '../data/destinacije.js'

export default function Nacrtovanje() {
  const [napaka, nastaviNapako] = useState('')
  const [izlet, nastaviIzlet] = useState(null)

  const naslovNacrta = useRef(null)

  useEffect(() => {
    if (izlet) {
      naslovNacrta.current.focus()
    }
  }, [izlet])

  function oddajObrazec(dogodek) {
    dogodek.preventDefault()
    const podatki = new FormData(dogodek.currentTarget)
    const izhodisce = podatki.get('izhodisce').trim()

    if (izhodisce === '') {
      nastaviNapako('Vnesi kraj odhoda.')
      nastaviIzlet(null)
      dogodek.currentTarget.elements.namedItem('izhodisce').focus()
      return
    }

    nastaviNapako('')
    const destinacija = destinacije.find((zapis) => zapis.id === podatki.get('cilj'))

    nastaviIzlet({
      dejavnost: podatki.get('dejavnost'),
      datum: podatki.get('datum'),
      izhodisce,
      destinacija,
    })
  }

  return (
    <section>
      <h1>Načrtovanje izleta</h1>
      <p>Izberi dejavnost in datum ter vnesi, od kod in kam želiš potovati.</p>

      <form className="obrazec" onSubmit={oddajObrazec}>
        <PoljeObrazca oznaka="Dejavnost" htmlFor="izlet-dejavnost">
          <select id="izlet-dejavnost" name="dejavnost" defaultValue="" required>
            <option value="" disabled>Izberi dejavnost</option>
            {kategorije.map((kategorija) => <option key={kategorija}>{kategorija}</option>)}
          </select>
        </PoljeObrazca>

        <PoljeObrazca oznaka="Datum izleta" htmlFor="izlet-datum">
          <input id="izlet-datum" name="datum" type="date" required />
        </PoljeObrazca>

        <PoljeObrazca oznaka="Izhodišče" htmlFor="izlet-izhodisce">
          <input
            id="izlet-izhodisce"
            name="izhodisce"
            type="text"
            placeholder="Na primer Velenje"
            onChange={() => nastaviNapako('')}
            aria-invalid={napaka ? true : undefined}
            aria-describedby={napaka ? 'izlet-napaka' : undefined}
            required
          />
        </PoljeObrazca>

        <PoljeObrazca oznaka="Destinacija" htmlFor="izlet-cilj">
          <select id="izlet-cilj" name="cilj" defaultValue="" required>
            <option value="" disabled>Izberi destinacijo</option>
            {destinacije.map((destinacija) => (
              <option key={destinacija.id} value={destinacija.id}>{destinacija.naziv}</option>
            ))}
          </select>
        </PoljeObrazca>

        <Gumb>Pripravi načrt</Gumb>
        <SporociloObrazca napaka={napaka} idNapake="izlet-napaka" />
      </form>
      {izlet && <VzorcniNacrt izlet={izlet} naslovRef={naslovNacrta} />}
    </section>
  )
}
