import Link from "next/link";

export default function CountryCard({ country }) {
    return (
        <div className="country-card">
            <img
                src={country.flags?.png}
                alt={country.name?.common || "Country flag"}
                className="flag"
            />

            <div className="info">
                <h3>{country.name?.common}</h3>

                <p>
                    <strong>Capital:</strong> {country.capital?.[0] || "No capital"}
                </p>

                <p>
                    <strong>Region:</strong> {country.region}
                </p>

                <p>
                    <strong>Population:</strong>{" "}
                    {country.population ? country.population.toLocaleString() : "Unknown"}
                </p>

                <Link href={`/countries/${country.cca3}`} className="btn">
                    View Details
                </Link>
            </div>
        </div>
    );
}