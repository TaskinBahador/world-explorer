import CountryCard from "../../components/CountryCard";

export default async function CountriesPage() {
  const res = await fetch(
    "https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital,cca3",
    {
      cache: "force-cache",
    }
  );

  if (!res.ok) {
    return <h2>Failed to load countries.</h2>;
  }

  const data = await res.json();

  const countries = Array.isArray(data) ? data : [];

  const sortedCountries = countries.sort(
    (a, b) => b.population - a.population
  );

  return (
    <div>
      <h1>Countries</h1>

      <div className="grid">
        {sortedCountries.map((country) => (
          <CountryCard
            key={country.cca3}
            country={country}
          />
        ))}
      </div>
    </div>
  );
}