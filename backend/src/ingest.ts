import fs from "fs";
import path from "path";
import { db } from "./db";
import { createSchema } from "./schema";

function loadJSON(file: string) {
  return JSON.parse(
    fs.readFileSync(path.join(__dirname, "../../data", file), "utf-8")
  );
}

function ingest() {
  createSchema();

  const accounts = loadJSON("accounts.json");
  const reps = loadJSON("reps.json");
  const deals = loadJSON("deals.json");
  const activities = loadJSON("activities.json");
  const targets = loadJSON("targets.json");

  const insertAccount = db.prepare(`
    INSERT OR REPLACE INTO accounts VALUES (?, ?, ?)
  `);

  accounts.forEach((a: any) =>
    insertAccount.run(a.id, a.name, a.segment)
  );

  const insertRep = db.prepare(`
    INSERT OR REPLACE INTO reps VALUES (?, ?)
  `);

  reps.forEach((r: any) =>
    insertRep.run(r.id, r.name)
  );

  const insertDeal = db.prepare(`
    INSERT OR REPLACE INTO deals VALUES (?, ?, ?, ?, ?, ?, ?)
  `);

  deals.forEach((d: any) =>
    insertDeal.run(
      d.id,
      d.account_id,
      d.rep_id,
      d.amount,
      d.stage,
      d.created_at,
      d.closed_at || null
    )
  );

  const insertActivity = db.prepare(`
    INSERT OR REPLACE INTO activities VALUES (?, ?, ?, ?, ?)
  `);

  activities.forEach((a: any) =>
    insertActivity.run(
      a.id,
      a.account_id,
      a.rep_id,
      a.type,
      a.occurred_at
    )
  );

  const insertTarget = db.prepare(`
    INSERT OR REPLACE INTO targets VALUES (?, ?, ?, ?)
  `);

  targets.forEach((t: any) =>
    insertTarget.run(
      t.id,
      t.rep_id,
      t.month,
      t.target
    )
  );

  console.log("✅ Data ingestion completed");
}

ingest();
