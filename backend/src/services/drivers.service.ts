import { db } from "../db";

type NumberRow = { value: number | null };

export function getDrivers() {
  const pipeline =
    (db.prepare(`
      SELECT SUM(amount) as value
      FROM deals
      WHERE stage NOT IN ('Closed Won', 'Closed Lost')
    `).get() as NumberRow)?.value ?? 0;

  const wins =
    (db.prepare(`
      SELECT COUNT(*) as value FROM deals WHERE stage = 'Closed Won'
    `).get() as NumberRow)?.value ?? 0;

  const losses =
    (db.prepare(`
      SELECT COUNT(*) as value FROM deals WHERE stage = 'Closed Lost'
    `).get() as NumberRow)?.value ?? 0;

  const winRate =
    wins + losses > 0 ? (wins / (wins + losses)) * 100 : null;

  const avgDealSize =
    (db.prepare(`
      SELECT AVG(amount) as value FROM deals WHERE stage = 'Closed Won'
    `).get() as NumberRow)?.value ?? 0;

  const salesCycle =
    (db.prepare(`
      SELECT AVG(
        julianday(closed_at) - julianday(created_at)
      ) as value
      FROM deals
      WHERE stage = 'Closed Won'
        AND closed_at IS NOT NULL
    `).get() as NumberRow)?.value ?? 0;

  return {
    pipelineSize: pipeline,
    winRatePercentage: winRate,
    averageDealSize: avgDealSize,
    averageSalesCycleDays: salesCycle
  };
}
