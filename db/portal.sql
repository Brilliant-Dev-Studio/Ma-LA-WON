BEGIN;
CREATE SCHEMA IF NOT EXISTS mlw_portal;
CREATE TABLE IF NOT EXISTS mlw_portal.users (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  email text UNIQUE NOT NULL,
  password text NOT NULL
);
CREATE TABLE IF NOT EXISTS mlw_portal.sessions (
  digest text PRIMARY KEY,
  user_id integer NOT NULL REFERENCES mlw_portal.users ON DELETE CASCADE,
  expires timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS sessions_expiry ON mlw_portal.sessions(expires);
CREATE TABLE IF NOT EXISTS mlw_portal.lessons (
  user_id integer REFERENCES mlw_portal.users ON DELETE CASCADE,
  course text NOT NULL,
  done integer NOT NULL CHECK (done > 0),
  updated timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY(user_id, course)
);
CREATE TABLE IF NOT EXISTS mlw_portal.attempts (
  email text PRIMARY KEY,
  count integer NOT NULL,
  expires timestamptz NOT NULL
);
CREATE INDEX IF NOT EXISTS attempts_expiry ON mlw_portal.attempts(expires);
COMMIT;
