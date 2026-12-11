// Isolated HTTP contract test: the pool is stubbed; no database connection is made.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import express from 'express';
import { pool } from '../src/db/pool.js';
import { analyticsRouter } from '../src/routes/analytics.js';

test('report geographies use inclusive SAST bounds, retain unknown totals and enforce current admin role', async () => {
  process.env.AUTH_SECRET = 'synthetic-report-route-test-only';
  const original = pool.query;
  let allowed = true, unavailable = false;
  const calls = [];
  pool.query = async (sql, args) => {
    calls.push({ sql, args });
    if (sql.includes('SELECT 1 FROM sarva.app_user')) return { rowCount: allowed ? 1 : 0, rows: [] };
    if (sql.includes('LIMIT 1001')) {
      if (unavailable) throw Error('Synthetic unavailable geography');
      return { rows: Array.from({ length: 1001 }, (_, i) => ({ country: 'ZA', latitude: -26, longitude: i / 10, views: 1 })) };
    }
    if (sql.includes('AS unmapped')) return { rows: [{ mapped: 1001, unmapped: 12 }] };
    return { rows: [] };
  };
  const app = express(); app.use('/api', analyticsRouter);
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const encoded = Buffer.from(JSON.stringify({ sub: 'synthetic', roles: ['admin'], exp: Math.floor(Date.now()/1000)+600 })).toString('base64url');
  const token = encoded + '.' + crypto.createHmac('sha256', process.env.AUTH_SECRET).update(encoded).digest('base64url');
  const call = (query, authenticated = true) => fetch(`http://127.0.0.1:${server.address().port}/api/analytics/summary?${query}`, { headers: authenticated ? { Authorization: `Bearer ${token}` } : {} });
  try {
    assert.equal((await call('days=30', false)).status, 403);
    const result = await call('from=2020-02-28&to=2020-02-29');
    assert.equal(result.status, 200);
    const body = await result.json();
    assert.equal(body.days, 2); assert.equal(body.data.globalViews.length, 1000);
    assert.equal(body.limits.globalViewsTruncated, true);
    assert.equal(body.data.geoTotals[0].unmapped, 12);
    assert.deepEqual(calls.find(c => c.sql.includes('LIMIT 1001')).args, ['2020-02-28T00:00:00+02:00', '2020-02-29T22:00:00.000Z']);
    for (const c of calls.filter(c => c.sql.includes('LIMIT 1001') || c.sql.includes('AS unmapped'))) {
      assert.match(c.sql, /created_at >= \$1::timestamptz AND created_at < \$2::timestamptz/);
    }
    unavailable = true;
    const missing = await (await call('days=7')).json();
    assert.equal(missing.data.globalViews, null); assert.ok(missing.unavailable.includes('globalViews'));
    for (const q of ['from=2020-02-30&to=2020-03-01', 'from=2020-03-01&to=2020-02-29', 'from=2020-01-01&to=2022-01-01']) assert.equal((await call(q)).status, 400);
    allowed = false;
    assert.equal((await call('days=30')).status, 403);
  } finally {
    pool.query = original;
    await new Promise(resolve => server.close(resolve));
    await pool.end();
  }
});
