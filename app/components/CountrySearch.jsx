"use client";

import { useState } from "react";
import Link from "next/link";

export default function CountrySearch({ countries }) {
    const [searchText, setSearchText] = useState("");

    const filteredCountries = countries.filter((country) =>
        country.name.common.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <section className="search-box">
            <input
                type="text"
                placeholder="Search Afghanistan, Japan, Germany..."
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
                className="search-input"
            />

            <div className="search-results">
                {searchText === "" ? (
                    <p className="search-message">Type a country name to search.</p>
                ) : filteredCountries.length === 0 ? (
                    <p className="search-message">No country found.</p>
                ) : (
                    filteredCountries.slice(0, 20).map((country) => (
                        <div key={country.cca3} className="search-card">
                            <img
                                src={country.flags.png}
                                alt={country.name.common}
                                className="search-flag"
                            />

                            <div>
                                <h3>{country.name.common}</h3>
                                <p>{country.region}</p>
                                <p>{country.capital?.[0] || "No capital"}</p>
                            </div>

                            <Link href={`/countries/${country.cca3}`} className="btn">
                                View Details
                            </Link>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}