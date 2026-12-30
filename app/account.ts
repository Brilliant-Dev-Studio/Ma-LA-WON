import "server-only";
import { Pool } from "pg";
import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";

import { cookies } from "next/headers";
import { cache } from "react";

const shared = globalThis as typeof globalThis & { mlwPool?: Pool };
export function db() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing");
  return (shared.mlwPool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    enableChannelBinding: true,
    max: 5,
    connectionTimeoutMillis: 10000,
    idleTimeoutMillis: 30000,
  }));
}

export async function derive(
  password: string,
  salt = randomBytes(16).toString("hex"),
) {
  const hash = await new Promise<Buffer>((resolve, reject) =>
    scrypt(
      password,
      salt,
      64,
      { N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024 },
      (err, key) => (err ? reject(err) : resolve(key)),
    ),
  );
  return salt + "." + hash.toString("hex");
}
export async function matches(password: string, stored: string) {
  const result = await derive(password, stored.split(".")[0]);
  return timingSafeEqual(Buffer.from(result), Buffer.from(stored));
}
const cookie = "mlw-session";
const digest = (token: string) =>
  createHash("sha256").update(token).digest("hex");
export async function endSession() {
  const jar = await cookies();
  const token = jar.get(cookie)?.value;
  if (token)
    await db().query("DELETE FROM mlw_portal.sessions WHERE digest=$1", [
      digest(token),
    ]);
  jar.delete(cookie);
}
export async function startSession(id: number) {
  await endSession();
  const token = randomBytes(32).toString("hex");
  const age = 60 * 60 * 24 * 14;
  await db().query(
    `WITH expired AS (DELETE FROM mlw_portal.sessions WHERE expires<=now())
  INSERT INTO mlw_portal.sessions(digest,user_id,expires) VALUES($1,$2,now()+$3*interval '1 second')`,
    [digest(token), id, age],
  );
  (await cookies()).set(cookie, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    secure: process.env.NODE_ENV === "production",
    maxAge: age,
  });
}
export const viewer = cache(async () => {
  const token = (await cookies()).get(cookie)?.value;
  if (!token) return null;
  const {
    rows: [user],
  } = await db().query<{
    id: number;
    name: string;
    email: string;
    progress: Record<string, number>;
  }>(
    `SELECT u.id,u.name,u.email,
      COALESCE((SELECT json_object_agg(l.course,l.done ORDER BY l.updated DESC)
                FROM mlw_portal.lessons l WHERE l.user_id=u.id),'{}'::json) AS progress
     FROM mlw_portal.users u JOIN mlw_portal.sessions s ON u.id=s.user_id
     WHERE s.digest=$1 AND s.expires>now()`,
    [digest(token)],
  );
  return user ?? null;
});
