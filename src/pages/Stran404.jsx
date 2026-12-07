import { Link } from 'react-router'

export default function Stran404() {
  return (
    <section>
      <h1>404 – Stran ni bila najdena</h1>
      <p>Preveri naslov ali se vrni na domačo stran.</p>
      <Link to="/">Nazaj na domačo stran</Link>
    </section>
  )
}
