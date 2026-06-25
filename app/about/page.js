export default function AboutPage() {
    return (
        <main className="about-page">
            <section className="about-hero">
                <h1>About World Explorer</h1>

                <p>
                    World Explorer is a simple country explorer website built with
                    Next.js. The project helps users learn basic information about
                    countries around the world.
                </p>
            </section>

            <section className="about-content">
                <div className="about-section">
                    <h2>What does this project do?</h2>

                    <p>
                        Users can browse countries, view their flags, capitals, regions,
                        populations, languages, currencies, time zones, and open each
                        country on Google Maps.
                    </p>
                </div>

                <div className="about-section">
                    <h2>Data Source</h2>

                    <p>
                        This project uses public country data to display real information
                        about countries around the world.
                    </p>
                </div>

                <div className="about-section">
                    <h2>Next.js Topics Practiced</h2>

                    <ul className="about-list">
                        <li>App Router</li>
                        <li>File-based routing</li>
                        <li>Shared layout</li>
                        <li>Dynamic country pages</li>
                        <li>Server components</li>
                        <li>Client components</li>
                        <li>Data fetching with async and await</li>
                        <li>Caching and dynamic rendering</li>
                    </ul>
                </div>
            </section>
        </main>
    );
}