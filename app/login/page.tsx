import { redirect } from "next/navigation";
import Image from "next/image";
import { viewer } from "../account";
import LoginForm from "./form";
import styles from "../portal.module.css";

export const metadata = { title: "Login / Signup | Ma La Won" };
export default async function Login() {
  if (await viewer()) redirect("/user-portal");
  return (
    <main className={`inside ${styles.login}`}>
      <div className={styles.photo}>
        <Image
          src="/ma-la-won-studio.webp"
          alt="Ma La Won at her trading desk"
          fill
          sizes="(max-width:760px) 0px, 45vw"
        />
        <span className="signature">Ma La Won</span>
      </div>
      <LoginForm />
    </main>
  );
}
