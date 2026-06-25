import Link from "next/link";

export default function Navbar() {
    return (
        <header className="navbar">
            <Link href="/" className="site-logo">
                World Explorer
            </Link>

            <nav className="nav-links">
                <Link href="/">Home</Link>
                <Link href="/countries">Countries</Link>
                <Link href="/search">Search</Link>
                <Link href="/about">About</Link>
            </nav>
        </header>
    );
}