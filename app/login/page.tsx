import { redirect } from "next/navigation";
import MarketDisplay from "./market-display";
import { viewer } from "../account";
import LoginForm from "./form";
import styles from "../portal.module.css";

export const metadata = { title: "Login / Signup | Ma La Won" };
export default async function Login() {
  if (await viewer()) redirect("/user-portal");
  return (
    <main className={`inside ${styles.login}`}>
      <MarketDisplay />
      <LoginForm />
    </main>
  );
}
