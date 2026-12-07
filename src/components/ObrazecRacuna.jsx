import { useState } from 'react'
import Gumb from './Gumb.jsx'
import SporociloObrazca from './SporociloObrazca.jsx'
import PoljeObrazca from './PoljeObrazca.jsx'

export default function ObrazecRacuna({ registracija = false }) {
  const [napaka, nastaviNapako] = useState('')
  const [sporocilo, nastaviSporocilo] = useState('')

  function pocistiSporocilo() {
    nastaviNapako('')
    nastaviSporocilo('')
  }

  function oddajObrazec(dogodek) {
    dogodek.preventDefault()
    const obrazec = dogodek.currentTarget
    const podatki = new FormData(obrazec)

    if (registracija && podatki.get('geslo') !== podatki.get('potrditev')) {
      nastaviNapako('Gesli se ne ujemata.')
      nastaviSporocilo('')
      obrazec.elements.namedItem('potrditev').focus()
      return
    }

    nastaviNapako('')
    nastaviSporocilo('Testni obrazec je bil uspešno oddan.')
    obrazec.reset()
  }

  return (
    <form className="obrazec" onSubmit={oddajObrazec} onChange={pocistiSporocilo}>
      {registracija && (
        <PoljeObrazca oznaka="Ime" htmlFor="racun-ime">
          <input id="racun-ime" name="ime" autoComplete="name" pattern=".*\S.*" required />
        </PoljeObrazca>
      )}
      <PoljeObrazca oznaka="E-pošta" htmlFor="racun-posta">
        <input id="racun-posta" name="posta" type="email" autoComplete="username" required />
      </PoljeObrazca>
      <PoljeObrazca oznaka="Geslo" htmlFor="racun-geslo">
        <input
          id="racun-geslo"
          name="geslo"
          type="password"
          autoComplete={registracija ? 'new-password' : 'current-password'}
          required
        />
      </PoljeObrazca>
      {registracija && (
        <PoljeObrazca oznaka="Ponovi geslo" htmlFor="racun-potrditev">
          <input
            id="racun-potrditev"
            name="potrditev"
            type="password"
            autoComplete="new-password"
            aria-invalid={napaka ? true : undefined}
            aria-describedby={napaka ? 'racun-napaka' : undefined}
            required
          />
        </PoljeObrazca>
      )}
      <Gumb>{registracija ? 'Registriraj se' : 'Prijavi se'}</Gumb>
      <SporociloObrazca napaka={napaka} sporocilo={sporocilo} idNapake="racun-napaka" />
    </form>
  )
}
