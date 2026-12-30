import styles from "./desk.module.css";
import MarketDesk from "./market-desk";
import Checklist from "./checklist";
export const metadata = { title: "Trading Tools | Ma La Won" };
export default function Page() {
  return (
    <main className={`inside ${styles.page}`}>
      <div className={styles.head}>
        <div>
          <p className="hello">Trading Academy</p>
          <h1 className="display-title">
            Trading <em>Tools</em>
          </h1>
        </div>
        <a href="#journal">Checklist & journal ↓</a>
      </div>
      <MarketDesk />
      <div id="journal" className={styles.notes}>
        <Checklist />
      </div>
    </main>
  );
}
