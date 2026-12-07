export default function SporociloObrazca({ napaka, sporocilo, idNapake }) {
  if (napaka) {
    return <p className="napaka-obrazca" id={idNapake} role="alert">{napaka}</p>
  }

  if (sporocilo) {
    return <p role="status">{sporocilo}</p>
  }

  return null
}
