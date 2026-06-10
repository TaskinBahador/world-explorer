// This page fetches fresh data every time.

export async function generateMetadata({ params }) {
  const { code } = await params;

  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${code}`
  );

  const data = await res.json();

  if (!Array.isArray(data) || data.length === 0) {
    return {
      title: "Country Not Found",
    };
  }

  return {
    title: data[0].name?.common || "Country",
  };
}

export default async function CountryDetails({
  params,
}) {
  const { code } = await params;

  const res = await fetch(
    `https://restcountries.com/v3.1/alpha/${code}`,
    {
      cache: "no-store",
    }
  );

  const data = await res.json();

  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div>
        <h1>Country Not Found</h1>
      </div>
    );
  }

  const country = data[0];

  return (
    <div className="details">
      <img
        src={country.flags?.png}
        alt={country.name?.common}
        width={400}
      />

      <h1>{country.name?.common}</h1>

      <p>
        <strong>Capital:</strong>{" "}
        {country.capital?.[0] || "N/A"}
      </p>

      <p>
        <strong>Region:</strong>{" "}
        {country.region}
      </p>

      <p>
        <strong>Population:</strong>{" "}
        {country.population?.toLocaleString()}
      </p>

      <p>
        <strong>Subregion:</strong>{" "}
        {country.subregion || "N/A"}
      </p>
    </div>
  );
}