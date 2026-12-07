export default function OdsekNacrta({ naslov, children }) {
  return (
    <section className="odsek-nacrta">
      <h3>{naslov}</h3>
      {children}
    </section>
  )
}
