export default function PoljeObrazca({ oznaka, htmlFor, children }) {
  return (
    <div className="polje-obrazca">
      <label htmlFor={htmlFor}>{oznaka}</label>
      {children}
    </div>
  )
}
