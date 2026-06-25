import Link from "next/link";

export default async function CountryDetailsPage({ params }) {
    const { code } = await params;

    // This page fetches fresh data every time.
    const res = await fetch(
        "https://raw.githubusercontent.com/mledoze/countries/master/countries.json",
        {
            cache: "no-store",
        }
    );

    const countries = await res.json();

    const country = countries.find(
        (item) => item.cca3?.toLowerCase() === code.toLowerCase()
    );

    if (!country) {
        return (
            <main className="details-page">
                <h1>Country not found</h1>

                <Link href="/countries" className="back-link">
                    ← Back to Countries
                </Link>
            </main>
        );
    }

    const flagUrl = country.cca2
        ? `https://flagcdn.com/w320/${country.cca2.toLowerCase()}.png`
        : "";

    const languages = country.languages
        ? Object.values(country.languages).join(", ")
        : "No languages available";

    const currencies = country.currencies
        ? Object.values(country.currencies)
            .map((currency) => `${currency.name} (${currency.symbol || "No symbol"})`)
            .join(", ")
        : "No currency available";

    const timezones = country.timezones
        ? country.timezones.join(", ")
        : "No time zone available";

    const googleMapLink =
        country.maps?.googleMaps || "https://www.google.com/maps";

    return (
        <main className="details-page">
            <Link href="/countries" className="back-link">
                ← Back to Countries
            </Link>

            <section className="details-card">
                <img
                    src={flagUrl}
                    alt={country.name?.common || "Country flag"}
                    className="details-flag"
                />

                <div className="details-info">
                    <h1>{country.name?.common}</h1>

                    <p>
                        <strong>Official Name:</strong>{" "}
                        {country.name?.official || "No official name"}
                    </p>

                    <p>
                        <strong>Capital:</strong> {country.capital?.[0] || "No capital"}
                    </p>

                    <p>
                        <strong>Region:</strong> {country.region || "No region"}
                    </p>

                    <p>
                        <strong>Subregion:</strong> {country.subregion || "No subregion"}
                    </p>

                    <p>
                        <strong>Population:</strong>{" "}
                        {country.population
                            ? country.population.toLocaleString()
                            : "Unknown"}
                    </p>

                    <p>
                        <strong>Languages:</strong> {languages}
                    </p>

                    <p>
                        <strong>Currencies:</strong> {currencies}
                    </p>

                    <p>
                        <strong>Time Zones:</strong> {timezones}
                    </p>

                    <a
                        href={googleMapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn"
                    >
                        View on Google Maps
                    </a>
                </div>
            </section>
        </main>
    );
}