# Stakeholder analytics reporting

Release prepared 11 December 2026. Production deployment and acceptance are pending.

Analytics administrators can download an aggregate report pack for the applied date range (inclusive SAST, up to 366 days). Existing authentication, notifications and analytics controls remain in place. The audience explorer has separate filters; these do not change the stakeholder export.

## Outputs

- ZIP: printable offline HTML report, aggregate CSV, text summary and seven editable vector SVG figures.
- Individual SVG and 3600 × 2250 PNG graphics.
- Print / save stakeholder PDF opens the browser print dialog with the aggregate report only. The downloadable HTML is an alternative for later printing.
- Figures: daily page views, top pages, top referring sources, global views, countries, maps/resources and devices.
- Summary: views, browser-tab sessions, distinct active signed-in accounts, registrations, unique IP identifiers, countries, searches and secondary download-link clicks.

Page views and interactions are events, not unique people. Referrers describe the first recorded entry per session within the selected dates; direct, internal and unavailable sources are combined. Ranked figures show ten rows; supporting tables retain the API's ranked limits. Maps/resources have up to twenty ranked rows and referrers fifty. Unknown locations remain in totals. Missing datasets are unavailable, not zero. The current day may be incomplete. Download clicks do not prove completed transfers.

## Privacy and geography

Exports allowlist aggregate datasets and exclude the audience explorer's names, account IDs, individual histories and search terms. The existing administrator middleware and current database role check protect the summary endpoint. New geography queries return aggregate page-view counts at existing coarse coordinate groups, with a separate mapped/unmapped total. The map is capped at 1,000 groups and explicitly flags truncation. No raw IPs or new tracking fields are introduced.

The offline basemap is derived from Natural Earth's public-domain 1:110m land geometry:
https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson
https://www.naturalearthdata.com/about/terms-of-use/

## Verification

- Frontend production build passes; targeted ESLint passes.
- Ten focused frontend tests pass (report exports, existing text export, map and tracked-page tests).
- Isolated HTTP route test passes: no-auth rejection, revoked-role rejection, leap-day SAST bounds, invalid date ranges, map truncation and unavailable data. It stubs the pool and makes no database connections.
- Chrome review with synthetic data passes: no runtime page errors; 390px mobile viewport has no horizontal overflow; seven chart previews, real ZIP/HTML/PNG downloads and PDF rendering work. ZIP CRC verified, ten files present; PNG verified at 3600 × 2250.
- Broader frontend suite also exposes four failures in existing community/explore navigation tests. Those tests and their shared navigation implementation are unchanged from origin/main; they are outside this change.
- Full PostgreSQL integration was not run: no isolated Docker/PostgreSQL service is available in the current WSL environment. The added aggregate SQL should be smoke-tested against the candidate backend before production switching.

## Release scope

Backend and frontend rebuild required; no schema migration, authentication change, notification change or configuration secret needed. Deployment has not been performed. Preserve existing production backup and blue/green procedures. Check summary response, geography totals and both export types on the candidate before switching live traffic. Other services and databases are outside this release.

After backing up and building, run `sudo docker compose run --rm --no-deps backend node scripts/check-analytics-report.js`. This uses the candidate image without starting the API. The script runs all database queries inside a read-only transaction, validates mapped/unmapped totals for seven SAST days and prints aggregate counts only. Stop if it fails. Deploy only the backend and inactive frontend slot; preserve configuration, all database volumes, uploads and rollback images. No migrations are required.
