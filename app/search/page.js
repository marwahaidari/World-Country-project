import CountrySearch from "../components/CountrySearch";

export default async function SearchPage() {
    const res = await fetch(
        "https://raw.githubusercontent.com/mledoze/countries/master/countries.json",
        {
            cache: "force-cache",
        }
    );

    const data = await res.json();

    const countries = data.map((country) => ({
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
        <main className="search-page">
            <h1>Search Countries</h1>

            <p className="search-intro">
                Search for a country by name and view basic information about it.
            </p>

            <CountrySearch countries={countries} />
        </main>
    );
}   