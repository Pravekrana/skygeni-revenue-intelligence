import { db } from "../db";

type RevenueRow = { revenue: number | null };
type TargetRow = { target: number | null };

function getQuarterRange(date: Date) {
  const q = Math.floor(date.getMonth() / 3);
  const start = new Date(date.getFullYear(), q * 3, 1);
  const end = new Date(date.getFullYear(), q * 3 + 3, 0);

  return {
    start: start.toISOString(),
    end: end.toISOString()
  };
}

function previousQuarter(date: Date) {
  const prev = new Date(date);
  prev.setMonth(prev.getMonth() - 3);
  return getQuarterRange(prev);
}

export function getSummary() {
  const now = new Date();
  const current = getQuarterRange(now);
  const prev = previousQuarter(now);

  const revenueStmt = db.prepare(`
    SELECT SUM(amount) as revenue
    FROM deals
    WHERE stage = 'Closed Won'
      AND closed_at BETWEEN ? AND ?
  `);

  const currentRevenue =
    (revenueStmt.get(current.start, current.end) as RevenueRow)?.revenue ?? 0;

  const previousRevenue =
    (revenueStmt.get(prev.start, prev.end) as RevenueRow)?.revenue ?? 0;

  const targetStmt = db.prepare(`
    SELECT SUM(target) as target
    FROM targets
    WHERE month BETWEEN ? AND ?
  `);

  const target =
    (targetStmt.get(
      current.start.slice(0, 7),
      current.end.slice(0, 7)
    ) as TargetRow)?.target ?? 0;

  const gapPct =
    target > 0 ? ((currentRevenue - target) / target) * 100 : null;

  const qoqChange =
    previousRevenue > 0
      ? ((currentRevenue - previousRevenue) / previousRevenue) * 100
      : null;

  return {
    currentQuarterRevenue: currentRevenue,
    target,
    gapPercentage: gapPct,
    qoqChangePercentage: qoqChange
  };
}
