/**
 * Database access for digital-logician.
 *
 * One lazily-created connection pool for the whole process. Lazy matters in Next.js: modules are
 * imported during `next build`, and connecting at import time would make the build require a live
 * database.
 *
 * The pool is stashed on `globalThis` in development because Next's hot reload re-evaluates modules
 * on every change — without this you leak a pool per reload until the database refuses connections.
 */
import postgres from "postgres";
// No file extension: Next/webpack resolves TS modules by extension-less specifier. A `.js`
// specifier (correct under Node ESM) typechecks fine here but fails the webpack build — so `tsc`
// alone will not catch it. Always run `npm run build`, not just `npm run typecheck`.
import { env } from "./env";

type Sql = ReturnType<typeof postgres>;

const globalForDb = globalThis as unknown as { __db?: Sql };

/* v8 ignore start -- imperative shell: opens a real connection pool, so it cannot be unit-tested
   without a live database. Excluded from coverage DELIBERATELY and explicitly rather than by
   lowering the threshold — the exclusion is visible here, at the code it applies to. Keep this
   block trivial; anything with a decision in it belongs in a tested pure function instead. */
export function db(): Sql {
  if (!globalForDb.__db) {
    globalForDb.__db = postgres(env().DATABASE_URL, {
      max: env().NODE_ENV === "production" ? 10 : 2,
    });
  }
  return globalForDb.__db;
}
/* v8 ignore stop */

export interface DbCheck {
  ok: boolean;
  error?: string;
}

/* v8 ignore start -- see the note on db(): touches the network, nothing to decide. */
/** The real probe — the only part of this module that touches the network. */
const defaultProbe = async (): Promise<void> => {
  await db()`SELECT 1`;
};
/* v8 ignore stop */

/**
 * Cheap liveness probe for the health route.
 *
 * Returns a result rather than throwing: an unreachable database is a reportable *state*, not a
 * reason for the health endpoint itself to 500 — that would make the app look entirely down when
 * only one dependency is.
 *
 * `probe` is injectable so this error-handling logic is unit-testable without a database. That is
 * the general pattern: pass the impure thing in, and the decision-making around it stays pure.
 */
export async function checkDb(probe: () => Promise<unknown> = defaultProbe): Promise<DbCheck> {
  try {
    await probe();
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
