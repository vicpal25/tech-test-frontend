export default function CountryCard({ country }) {
  const { name, flags, population, region, capital } = country

  return (
    <li className="country-card">
      <img
        className="country-flag"
        src={flags.svg || flags.png}
        alt={flags.alt || `Flag of ${name.common}`}
      />
      <div className="country-info">
        <h2>{name.common}</h2>
        <p><span>Region:</span> {region || '—'}</p>
        <p><span>Capital:</span> {capital?.[0] || '—'}</p>
        <p><span>Population:</span> {population.toLocaleString()}</p>
      </div>
    </li>
  )
}
