import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import CountryList from './components/CountryList'
import './App.css'

const API_URL =
  'https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital'

export default function App() {
  const [countries, setCountries] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
        return res.json()
      })
      .then((data) => {
        const sorted = [...data].sort((a, b) =>
          a.name.common.localeCompare(b.name.common)
        )
        setCountries(sorted)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  const filtered = countries.filter((c) =>
    c.name.common.toLowerCase().includes(query.toLowerCase())
  )

  if (loading) return <p className="status">Loading countries…</p>
  if (error) return <p className="status error">Error: {error}</p>

  return (
    <div className="app">
      <header className="app-header">
        <h1>Countries</h1>
        <SearchBar query={query} onChange={setQuery} />
      </header>
      <CountryList countries={filtered} query={query} />
    </div>
  )
}
