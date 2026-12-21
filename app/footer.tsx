import Link from "next/link";
export default function Footer() {
  return (
    <footer className="siteFooter">
      <div>
        <Link href="/" className="display-title">
          Ma La <em>Won</em>
        </Link>
        <p className="hello">Education · Discipline · Growth</p>
      </div>
      <nav aria-label="Explore">
        <p className="hello">Explore</p>
        <Link href="/">Home</Link>
        <Link href="/about">About Me</Link>
        <Link href="/inner-circle">Inner Circle</Link>
      </nav>
      <nav aria-label="Learn">
        <p className="hello">Learn</p>
        <Link href="/academy">Trading Academy</Link>
        <Link href="/practice">Practice Chart</Link>
        <Link href="/insights">Market Insights</Link>
        <Link href="/tools">Trading Tools</Link>
      </nav>
      <a href="#home">Back to top ↑</a>
      <small>© Ma La Won　·　For educational purposes only.</small>
    </footer>
  );
}
