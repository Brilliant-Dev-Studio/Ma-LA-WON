import Link from "next/link";
import { Journal } from "../academy";
export const metadata = { title: "Practice Chart | Ma La Won" };
export default function Page() {
  return (
    <main className="inside spread">
      <div>
        <p className="hello">Trading Academy · Practice chart</p>
        <h1 className="display-title">
          Reading a chart <br />
          <em>in hindsight</em>
        </h1>
        <p className="copy">
          Pause at the circled candle. Write down what you expect the next
          candle to do and one reason why. Then reveal the ending and compare it
          with your prediction.
        </p>
        <p className="copy">
          These practice notes are temporary. Keep a longer reflection in your
          trading journal.
        </p>
        <div className="links">
          <Link href="/tools">Trading journal ↗</Link>
          <Link href="/academy/candles">Review candlesticks →</Link>
        </div>
      </div>
      <Journal />
    </main>
  );
}
