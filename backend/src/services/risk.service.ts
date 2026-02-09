import { db } from "../db";

type CountRow = { count: number };
type RateRow = { rate: number };

export function getRiskFactors() {
  /** 1️⃣ Stale deals */
  const staleDeals = db.prepare(`
    SELECT id, account_id, rep_id, amount, created_at
    FROM deals
    WHERE stage NOT IN ('Closed Won', 'Closed Lost')
      AND julianday('now') - julianday(created_at) > 30
  `).all();

  /** 2️⃣ Underperforming reps */
  const teamWinRate =
    (db.prepare(`
      SELECT
        CAST(SUM(stage = 'Closed Won') AS FLOAT) /
        NULLIF(COUNT(stage IN ('Closed Won', 'Closed Lost')), 0) as rate
      FROM deals
      WHERE stage IN ('Closed Won', 'Closed Lost')
    `).get() as RateRow)?.rate ?? 0;

  const underperformingReps = db.prepare(`
    SELECT
      rep_id,
      COUNT(*) as total,
      SUM(stage = 'Closed Won') as wins,
      CAST(SUM(stage = 'Closed Won') AS FLOAT) / COUNT(*) as winRate
    FROM deals
    WHERE stage IN ('Closed Won', 'Closed Lost')
    GROUP BY rep_id
    HAVING total >= 3
       AND winRate < ?
  `).all(teamWinRate * 0.7);

  /** 3️⃣ Low-activity accounts */
  const lowActivityAccounts = db.prepare(`
    SELECT
      a.id as account_id,
      COUNT(act.id) as activityCount
    FROM deals d
    JOIN accounts a ON a.id = d.account_id
    LEFT JOIN activities act
      ON act.account_id = a.id
     AND julianday('now') - julianday(act.occurred_at) <= 14
    WHERE d.stage NOT IN ('Closed Won', 'Closed Lost')
    GROUP BY a.id
    HAVING activityCount < 2
  `).all();

  return {
    staleDeals,
    underperformingReps,
    lowActivityAccounts
  };
}
