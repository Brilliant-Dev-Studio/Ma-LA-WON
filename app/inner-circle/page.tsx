import { viewer } from "../account";
import Link from "next/link";
export const metadata = { title: "Inner Circle | Ma La Won" };
export default async function Page() {
  const user = await viewer();
  return (
    <main className="inside letter">
      <p className="hello">A preview · First edition coming soon</p>
      <h1 className="display-title">
        Ma La Won’s <em>Inner Circle</em>
      </h1>
      <p className="exercise">
        Which decision would you make again, even if the outcome were different?
      </p>
      <p className="copy">
        That’s a question I’d love to explore with you here. Think of a trade or
        a business decision you made this week. Write down the choices you had
        and what made you pick one.
      </p>
      <p className="copy">
        When you come back to that page, cover the result. See if the reasons
        still make sense to you.
      </p>
      <p className="signature">Ma La Won</p>
      <Link href={user ? "/user-portal" : "/login"} className="more">
        {user ? "My Portal" : "Login / Signup for free"} →
      </Link>
      <Link href="/academy/journal" className="more">
        Start a trading journal →
      </Link>
    </main>
  );
}
