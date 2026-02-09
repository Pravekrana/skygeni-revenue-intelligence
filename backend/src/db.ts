import Database from "better-sqlite3";

export const db = new Database("revenue.db");

// safer defaults
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
