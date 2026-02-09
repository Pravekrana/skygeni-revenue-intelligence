import { db } from "../db";

type ValueRow = { value: number };

export function getRecommendations() {
  const recommendations: any[] = [];

  /** High-value stale deals */
  const p75 =
    (db.prepare(`
      SELECT amount as value
      FROM deals
      ORDER BY amount
      LIMIT 1 OFFSET (
        SELECT CAST(COUNT(*) * 0.75 AS INT) FROM deals
      )
    `).get() as ValueRow)?.value ?? 0;

  const staleHighValue = db.prepare(`
    SELECT id, amount
    FROM deals
    WHERE stage NOT IN ('Closed Won', 'Closed Lost')
      AND julianday('now') - julianday(created_at) > 30
      AND amount >= ?
  `).all(p75);

  if (staleHighValue.length > 0) {
    recommendations.push({
      type: "pipeline",
      message: `Focus on ${staleHighValue.length} high-value deals stuck over 30 days`,
      context: staleHighValue
    });
  }

  /** Rep coaching */
  const teamWinRate =
    (db.prepare(`
      SELECT
        CAST(SUM(stage = 'Closed Won') AS FLOAT) /
        NULLIF(COUNT(stage IN ('Closed Won', 'Closed Lost')), 0) as value
      FROM deals
      WHERE stage IN ('Closed Won', 'Closed Lost')
    `).get() as ValueRow)?.value ?? 0;

  const weakReps = db.prepare(`
    SELECT rep_id,
      CAST(SUM(stage = 'Closed Won') AS FLOAT) / COUNT(*) as winRate
    FROM deals
    WHERE stage IN ('Closed Won', 'Closed Lost')
    GROUP BY rep_id
    HAVING winRate < ?
  `).all(teamWinRate * 0.7);

  weakReps.forEach((r: any) =>
    recommendations.push({
      type: "rep-coaching",
      message: `Coach rep ${r.rep_id} — win rate below team average`,
      context: r
    })
  );

  /** Low activity accounts */
  const lowActivity = db.prepare(`
    SELECT a.id as account_id, COUNT(act.id) as activityCount
    FROM deals d
    JOIN accounts a ON a.id = d.account_id
    LEFT JOIN activities act
      ON act.account_id = a.id
     AND julianday('now') - julianday(act.occurred_at) <= 14
    WHERE d.stage NOT IN ('Closed Won', 'Closed Lost')
    GROUP BY a.id
    HAVING activityCount < 2
  `).all();

  if (lowActivity.length > 0) {
    recommendations.push({
      type: "activity",
      message: `Increase outreach on ${lowActivity.length} accounts with low engagement`,
      context: lowActivity
    });
  }

  /** Weak overall win rate */
  if (teamWinRate < 0.4) {
    recommendations.push({
      type: "strategy",
      message: "Overall win rate is low — review lead qualification and pipeline quality",
      context: { teamWinRate }
    });
  }

  return recommendations.slice(0, 5);
}
