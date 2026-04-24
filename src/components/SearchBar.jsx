export default function SearchBar({ query, onChange }) {
  return (
    <input
      className="search-bar"
      type="search"
      placeholder="Search countries…"
      value={query}
      onChange={(e) => onChange(e.target.value)}
      aria-label="Search countries"
    />
  )
}
