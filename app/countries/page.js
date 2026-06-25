import CountryCard from "../components/CountryCard";

export default async function CountriesPage() {
    // This page can be statically rendered and cached.
    const res = await fetch(
        "https://raw.githubusercontent.com/mledoze/countries/master/countries.json",
        {
            cache: "force-cache",
        }
    );

    const data = await res.json();

    const countries = data.slice(0, 20).map((country) => ({
        cca3: country.cca3,
        name: country.name,
        capital: country.capital,
        region: country.region,
        population: country.population,
        flags: {
            png: `https://flagcdn.com/w320/${country.cca2.toLowerCase()}.png`,
        },
    }));

    return (
        <main className="countries-page">
            <h1>Explore Countries</h1>

            <p className="countries-intro">
                Browse countries around the world and learn about their capitals,
                regions, populations, currencies, and languages.
            </p>

            <div className="countries-grid">
                {countries.map((country) => (
                    <CountryCard key={country.cca3} country={country} />
                ))}
            </div>
        </main>
    );
}