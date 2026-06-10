import Link from "next/link";

export default function CountryCard({ country }) {
  return (
    <div className="card">
      <img
        src={country.flags?.png}
        alt={country.name?.common}
        
      />

      <div className="card-content">
        <h3>{country.name?.common}</h3>

        <p>
          <strong>Capital:</strong>{" "}
          {country.capital?.[0] || "N/A"}
        </p>

        <p>
          <strong>Region:</strong>{" "}
          {country.region || "N/A"}
        </p>

        <p>
          <strong>Population:</strong>{" "}
          {country.population?.toLocaleString()}
        </p>

        <Link
          href={`/countries/${country.cca3}`}
          className="btn"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}