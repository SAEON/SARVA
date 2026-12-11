// Run with the candidate image and normal DB environment, without starting the API.
// All SQL runs in a read-only transaction. Only aggregate totals are printed.
import assert from 'node:assert/strict';
import { pool } from '../src/db/pool.js';
import { reportGeographyQueries } from '../src/routes/analyticsReportQueries.js';

let client;
try {
  client = await pool.connect();
  await client.query('BEGIN READ ONLY');
  await client.query("SET LOCAL statement_timeout = '30s'");
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Johannesburg' });
  const end = Date.parse(`${today}T00:00:00+02:00`) + 86400000;
  const range = [new Date(end - 7 * 86400000).toISOString(), new Date(end).toISOString()];
  const rows = (await client.query(reportGeographyQueries.globalViews[0], range)).rows;
  const totals = (await client.query(reportGeographyQueries.geoTotals[0], range)).rows[0];
  const total = (await client.query("SELECT count(*)::int AS views FROM sarva.analytics_event WHERE kind='page' AND created_at >= $1::timestamptz AND created_at < $2::timestamptz", range)).rows[0].views;
  assert.equal(totals.mapped + totals.unmapped, total, 'Mapped/unmapped totals must equal all page views');
  assert.ok(rows.length <= 1001);
  assert.ok(rows.every(r => r.latitude != null && r.longitude != null && Math.abs(Number(r.latitude)) <= 90 && Math.abs(Number(r.longitude)) <= 180 && Number(r.views) > 0));
  const selected = rows.reduce((sum, r) => sum + Number(r.views), 0);
  if (rows.length < 1001) assert.equal(selected, totals.mapped);
  else assert.ok(selected <= totals.mapped);
  console.log(JSON.stringify({ status: 'ok', readOnly: true, period: 'last seven inclusive SAST calendar days', pageViews: total, mapped: totals.mapped, unmapped: totals.unmapped, locationGroupsReturned: rows.length }));
} catch (error) {
  console.error('Analytics report database check failed:', error.message);
  process.exitCode = 1;
} finally {
  if (client) { await client.query('ROLLBACK').catch(() => {}); client.release(); }
  await pool.end();
}
