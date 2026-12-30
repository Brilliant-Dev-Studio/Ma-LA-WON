"use client";
import { useState } from "react";
import styles from "./local.module.css";

const pairs = [
  "EUR/USD",
  "GBP/USD",
  "AUD/USD",
  "NZD/USD",
  "USD/JPY",
  "USD/CHF",
  "USD/CAD",
  "USD/SGD",
  "EUR/GBP",
  "EUR/JPY",
  "GBP/JPY",
  "AUD/JPY",
  "EUR/CHF",
  "EUR/CAD",
  "GBP/CAD",
  "AUD/CAD",
];
const currencies = [
  "USD",
  "EUR",
  "GBP",
  "JPY",
  "AUD",
  "CAD",
  "CHF",
  "NZD",
  "SGD",
];
const fields = {
  balance: "Account balance",
  risk: "Risk (%)",
  stop: "Stop distance (pips)",
  units: "Position size (units)",
  pips: "Pip amount",
  rate: "Exchange rate",
};
const number = new Intl.NumberFormat("en-US", { maximumFractionDigits: 6 });

export default function FxCalculator({ sizing = false }: { sizing?: boolean }) {
  const [pair, setPair] = useState("EUR/USD");
  const [currency, setCurrency] = useState("USD");
  const [values, setValues] = useState({
    balance: "1000",
    risk: "2",
    stop: "50",
    units: "100000",
    pips: "1",
    rate: "",
  });
  const [base, quote] = pair.split("/");
  const convert = quote !== currency;
  const rate = convert ? Number(values.rate) : 1;
  const pipValue = 1 / ((quote === "JPY" ? 100 : 10000) * rate);
  const budget = (Number(values.balance) * Number(values.risk)) / 100;
  const units = sizing
    ? Math.floor(budget / (Number(values.stop) * pipValue))
    : Number(values.units);
  const value = units * pipValue * Number(values.pips);
  const valid =
    rate > 0 &&
    Number.isSafeInteger(units) &&
    units > 0 &&
    Number.isFinite(value) &&
    value > 0 &&
    (sizing
      ? Number(values.balance) > 0 &&
        Number(values.risk) > 0 &&
        Number(values.risk) <= 100 &&
        Number(values.stop) > 0
      : Number(values.pips) > 0);
  function input(key: keyof typeof fields) {
    return (
      <label key={key}>
        {key === "rate" ? quote + " per 1 " + currency : fields[key]}
        <input
          type="number"
          inputMode="decimal"
          required
          min="0"
          step={key === "units" ? 1 : "any"}
          max={key === "risk" ? 100 : undefined}
          value={values[key]}
          placeholder={key === "rate" ? "Enter current rate" : undefined}
          onChange={(e) => setValues({ ...values, [key]: e.target.value })}
        />
      </label>
    );
  }
  return (
    <div className={styles.wrap}>
      <div className={styles.calc}>
        <div className={styles.fields}>
          <label>
            Currency pair
            <select
              value={pair}
              onChange={(e) => {
                setPair(e.target.value);
                setValues({ ...values, rate: "" });
              }}
            >
              {pairs.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
          <label>
            Account currency
            <select
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value);
                setValues({ ...values, rate: "" });
              }}
            >
              {currencies.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          {sizing ? (
            <>
              {input("balance")}
              {input("risk")}
              {input("stop")}
            </>
          ) : (
            <>
              {input("units")}
              {input("pips")}
            </>
          )}
          {convert && input("rate")}
        </div>
        <div className={styles.result} aria-live="polite">
          <p className="hello">
            {sizing ? "Estimated position size" : "Estimated pip amount value"}
          </p>
          {valid ? (
            <>
              <h2 className="display-title">
                {sizing
                  ? number.format(units) + " " + base + " units"
                  : number.format(value) + " " + currency}
              </h2>
              <p>
                {sizing
                  ? "Risk budget " + number.format(budget) + " " + currency
                  : number.format(units * pipValue) +
                    " " +
                    currency +
                    " per pip"}
              </p>
            </>
          ) : (
            <p>
              {convert && !rate
                ? "Enter the current conversion rate."
                : sizing
                  ? "Check your inputs. Risk must be above 0% and at most 100%. The budget must cover at least one unit."
                  : "Use positive values and whole units."}
            </p>
          )}
        </div>
      </div>
      <p className={styles.note}>
        Example inputs only.{" "}
        {convert ? "Conversion uses your manual rate. " : ""}
        {sizing ? "Size rounds down to whole units. " : ""}Excludes fees, spread
        and slippage.
      </p>
    </div>
  );
}
