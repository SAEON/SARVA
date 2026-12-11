const mapped = 'latitude BETWEEN -90 AND 90 AND longitude BETWEEN -180 AND 180';
export const reportGeographyQueries = {
  globalViews: [`SELECT country, latitude, longitude, count(*)::int AS views
    FROM sarva.analytics_event WHERE kind='page' AND created_at >= $1::timestamptz AND created_at < $2::timestamptz
    AND ${mapped} GROUP BY country, latitude, longitude ORDER BY views DESC, country, latitude, longitude LIMIT 1001`],
  geoTotals: [`SELECT count(*) FILTER (WHERE ${mapped})::int AS mapped,
    count(*) FILTER (WHERE (${mapped}) IS NOT TRUE)::int AS unmapped
    FROM sarva.analytics_event WHERE kind='page' AND created_at >= $1::timestamptz AND created_at < $2::timestamptz`],
};
