import OdsekNacrta from './OdsekNacrta.jsx'
import { vzorcnaDejavnost, vzorcnaPot } from '../data/vzorcniNacrt.js'

export default function VzorcniNacrt({ izlet, naslovRef }) {
  const { dejavnost, datum, izhodisce, destinacija } = izlet
  const pot = vzorcnaPot[destinacija.drzava]
  const primer = vzorcnaDejavnost[destinacija.kategorija]
  const ustreza = dejavnost === destinacija.kategorija
  const skupaj = pot.gorivo + primer.nastanitev + primer.oprema
  const [leto, mesec, dan] = datum.split('-')

  return (
    <section className="vzorcni-nacrt" aria-labelledby="naslov-nacrta">
      <h2 id="naslov-nacrta" ref={naslovRef} tabIndex={-1}>Vzorčni načrt izleta</h2>
      <p>Čas poti, vreme, prenočišče in cene so testni podatki.</p>
      <p>{izhodisce} → {destinacija.naziv} · {dan}. {mesec}. {leto}</p>

      <div className="mreza-destinacij">
        <OdsekNacrta naslov="Primernost destinacije">
          <p>Izbrana dejavnost: {dejavnost}</p>
          <p>{ustreza ? 'Destinacija ustreza izbrani dejavnosti v testnem katalogu.' : 'Destinacija je v testnem katalogu označena za drugo dejavnost.'}</p>
          {!ustreza && <p>Kategorija destinacije: {destinacija.kategorija}</p>}
        </OdsekNacrta>

        <OdsekNacrta naslov="Pot in vreme">
          <p>Primer časa vožnje v eno smer: {pot.cas}</p>
          <p>Primer vremena: {primer.vreme}</p>
        </OdsekNacrta>

        <OdsekNacrta naslov="Prenočišče in stroški">
          <p>Primer prenočišča: {primer.prenocisce}</p>
          <ul>
            <li>Gorivo: {pot.gorivo} €</li>
            <li>Nastanitev: {primer.nastanitev} €</li>
            <li>Izposoja opreme: {primer.oprema} €</li>
          </ul>
          <p><strong>Skupaj: {skupaj} €</strong></p>
        </OdsekNacrta>
      </div>
    </section>
  )
}
