import Link from "next/link";

export default function HomePage() {
  return (
    <main className="home-page">
      <section className="hero-section">
        <span className="hero-label">Discover the world</span>

        <h1>World Explorer</h1>

        <p>
          Explore countries around the world and learn about their flags,
          capitals, populations, regions, currencies, and languages.
        </p>

        <div className="hero-buttons">
          <Link href="/countries" className="main-button">
            Explore Countries
          </Link>

          <Link href="/search" className="second-button">
            Search Country
          </Link>
        </div>
      </section>

      <section className="home-features">
        <div className="feature-box">
          <h3>Country Flags</h3>
          <p>View national flags from different countries around the world.</p>
        </div>

        <div className="feature-box">
          <h3>Country Details</h3>
          <p>Learn about capitals, regions, populations, and time zones.</p>
        </div>

        <div className="feature-box">
          <h3>Search Easily</h3>
          <p>Search for countries by name and open their details page.</p>
        </div>
      </section>
    </main>
  );
}