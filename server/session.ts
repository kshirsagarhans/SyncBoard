import session from "express-session";

// Create the PostgreSQL session store, with a safe in-memory fallback for local dev
const createSessionStore = () => {
  const useMemoryStore =
    process.env.USE_MEMORY_SESSION === "true" ||
    process.env.DISABLE_DB === "true" ||
    !process.env.DATABASE_URL;

  if (useMemoryStore) {
    return new session.MemoryStore();
  }

  // Lazy-load connect-pg-simple only when needed to avoid requiring 'pg' in memory mode
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const connectPgSimple = require("connect-pg-simple");
  const PostgresStore = connectPgSimple(session);
  return new PostgresStore({
    conObject: {
      connectionString: process.env.DATABASE_URL,
    },
    createTableIfMissing: true,
  });
};

export { createSessionStore, session };