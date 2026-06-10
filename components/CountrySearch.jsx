"use client";

import { useEffect, useState } from "react";

export default function CountrySearch() {
  const [countries, setCountries] = useState([]);
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function fetchCountries() {
      const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,flags,capital,region,population,cca3"
      );

      const data = await res.json();
      setCountries(Array.isArray(data) ? data : []);
    }

    fetchCountries();
  }, []);

  const filtered =
    query.trim() === ""
      ? []
      : countries.filter((country) =>
          country.name?.common
            ?.toLowerCase()
            .includes(query.toLowerCase())
        );

  return (
    <div>
      <input
        type="text"
        placeholder="🔍 Search country..."
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
      />

      <div className="grid">
        {filtered.map((country) => (
          <div
            className="search-card"
            key={country.cca3}
          >
            <img
              src={country.flags?.png}
              alt={country.name.common}
            />

            <h3>{country.name.common}</h3>

            <p>
              Capital:
              {country.capital?.[0] || "N/A"}
            </p>

            <p>Region: {country.region}</p>

            <p>
              Population:
              {country.population?.toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}