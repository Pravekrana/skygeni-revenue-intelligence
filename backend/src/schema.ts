import { db } from "./db";

export function createSchema() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS accounts (
      id TEXT PRIMARY KEY,
      name TEXT,
      segment TEXT
    );

    CREATE TABLE IF NOT EXISTS reps (
      id TEXT PRIMARY KEY,
      name TEXT
    );

    CREATE TABLE IF NOT EXISTS deals (
      id TEXT PRIMARY KEY,
      account_id TEXT,
      rep_id TEXT,
      amount REAL,
      stage TEXT,
      created_at TEXT,
      closed_at TEXT
    );

    CREATE TABLE IF NOT EXISTS activities (
      id TEXT PRIMARY KEY,
      account_id TEXT,
      rep_id TEXT,
      type TEXT,
      occurred_at TEXT
    );

    CREATE TABLE IF NOT EXISTS targets (
      id TEXT PRIMARY KEY,
      rep_id TEXT,
      month TEXT,
      target REAL
    );
  `);
}
