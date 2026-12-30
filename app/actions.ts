"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import {
  db,
  viewer,
  derive,
  matches,
  startSession,
  endSession,
} from "./account";
import { courses } from "./course-data";

export async function authenticate(_: string, data: FormData) {
  const email = String(data.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(data.get("password") ?? "");
  const name = String(data.get("name") ?? "").trim();
  const signup = data.get("mode") === "signup";
  if (email.length > 254 || !/^\S+@[^@\s]+\.\S+$/.test(email))
    return "Enter a valid email address.";
  if (password.length < 10 || password.length > 128)
    return "Use 10–128 characters for your password.";
  if (signup && (!name || name.length > 60))
    return "Enter a name up to 60 characters.";
  const sql = db();
  const {
    rows: [tries],
  } = await sql.query<{ count: number }>(
    `
    WITH expired AS (DELETE FROM mlw_portal.attempts WHERE expires<=now() AND email<>$1)
    INSERT INTO mlw_portal.attempts AS a(email,count,expires)
    VALUES($1,1,now()+interval '10 minutes')
    ON CONFLICT(email) DO UPDATE SET
    count=CASE WHEN a.expires<=now() THEN 1 ELSE a.count+1 END,
    expires=CASE WHEN a.expires<=now() THEN excluded.expires ELSE a.expires END
    RETURNING count`,
    [email],
  );
  if (Number(tries?.count) > 8)
    return "Too many attempts. Try again in 10 minutes.";
  let id: number;
  if (signup) {
    const {
      rows: [created],
    } = await sql.query<{ id: number }>(
      "INSERT INTO mlw_portal.users(name,email,password) VALUES($1,$2,$3) ON CONFLICT(email) DO NOTHING RETURNING id",
      [name, email, await derive(password)],
    );
    if (!created) return "This email is already registered. Log in instead.";
    id = created.id;
  } else {
    const {
      rows: [row],
    } = await sql.query<{ id: number; password: string }>(
      "SELECT id,password FROM mlw_portal.users WHERE email=$1",
      [email],
    );
    const valid = row
      ? await matches(password, String(row.password))
      : await derive(password).then(() => false);
    if (!row || !valid) return "Email or password is incorrect.";
    id = Number(row.id);
  }
  await sql.query("DELETE FROM mlw_portal.attempts WHERE email=$1", [email]);
  await startSession(id);
  redirect("/user-portal");
}

export async function logout() {
  await endSession();
  redirect("/login");
}

export async function recordLesson(
  userId: number,
  course: string,
  count: number,
) {
  const user = await viewer();
  const item = courses.find((c) => c.id === course);
  if (
    !user ||
    user.id !== userId ||
    !item ||
    !Number.isInteger(count) ||
    count < 1 ||
    count > item.lessons.length
  )
    return false;
  await db().query(
    `INSERT INTO mlw_portal.lessons AS l(user_id,course,done) VALUES($1,$2,$3)
   ON CONFLICT(user_id,course) DO UPDATE SET done=GREATEST(l.done,excluded.done),updated=now()`,
    [user.id, course, count],
  );
  revalidatePath("/", "layout");
  return true;
}
export async function updateName(data: FormData) {
  const user = await viewer();
  if (!user) redirect("/login");
  const name = String(data.get("name") ?? "").trim();
  if (!name || name.length > 60) return;
  await db().query("UPDATE mlw_portal.users SET name=$1 WHERE id=$2", [
    name,
    user.id,
  ]);
  revalidatePath("/", "layout");
  redirect("/user-portal");
}
