import CountryCard from './CountryCard'

export default function CountryList({ countries, query }) {
  if (countries.length === 0) {
    return (
      <p className="status">
        No countries match &ldquo;{query}&rdquo;.
      </p>
    )
  }

  return (
    <ul className="country-list">
      {countries.map((c) => (
        <CountryCard key={c.name.common} country={c} />
      ))}
    </ul>
  )
}
