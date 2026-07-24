import { useEffect, useState } from "react";
import type { Country } from "./types";

const API =
  "https://cdn.jsdelivr.net/gh/mledoze/countries@master/countries.json";

function App() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load countries");
        return res.json();
      })
      .then((data) => setCountries(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (error) {
    return <p>Something went wrong: {error}</p>;
  }

  if (loading) {
    return <p>Loading..</p>;
  }

  const filtered = countries.filter((country) => {
    return country.name.common.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <main>
      <h1>Globetrotter 🌍</h1>
      <p> {filtered.length} of {countries.length} countries</p>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search countries" />
      <ul>
        {filtered.map((country) => (
          <li key={country.cca2}> {country.flag} {country.name.common}</li>
        ))}
      </ul>
    </main>
  );
}

export default App;
