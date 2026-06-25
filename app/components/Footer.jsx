import Link from "next/link";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">
                <div>
                    <h2>World Explorer</h2>
                    <p>A simple Next.js project for exploring countries.</p>
                </div>

                <div className="footer-links">
                    <Link href="/">Home</Link>
                    <Link href="/countries">Countries</Link>
                    <Link href="/search">Search</Link>
                    <Link href="/about">About</Link>
                </div>
            </div>

            <p className="footer-bottom">© 2026 World Explorer. Built with Next.js.</p>
        </footer>
    );
}