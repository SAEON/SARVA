# CGC UKZN support and local workspace verification

UKZN is now available in the shared centre choices used by contributor affiliation, submission checkboxes and public filtering. Backend metadata validation accepts `ukzn`. Migration 074 widens the saved-affiliation constraint while retaining all seven existing codes. The homepage footer includes the UKZN logo already supplied by PR #79; Partners and directory changes from that PR are retained.

## Local workspace error

The earlier read-only previews on ports 8132/8133 proxied to an old local backend on 5060 that returned HTML 404 for `/api/cgc/work`. This was a local deployment-version mismatch, not a CGC rendering bug. The corrected full-stack preview is on http://localhost:8134 and uses the current backend plus a separate synthetic PostgreSQL/PostGIS database. It does not change the existing local backend, accounts or database.

The preview frontend proxies `/api/` and `/public/` to `sarva-cgc-ukzn-api:5050`. API and database use the internal `sarva-cgc-ukzn-review` network; only the frontend publishes a loopback port. Test configuration and synthetic credentials are in ignored `.local/partners-review/`. No production credentials are used. Catalogue synchronization and remote LoggerNet access are disabled.

## Validation (9 December 2026)

- 38 isolated backend tests pass: all eight centres, saved affiliations, draft/submission/review/public filters, private uploads including 100 MB boundaries, database role checks, password/passkey authentication and recipient-specific notifications/read state.
- 5 focused frontend tests pass; targeted ESLint and production frontend/backend builds pass.
- Browser: published workspace loads, UKZN affiliation saves and prefills the checkbox, password sign-in works, synthetic UKZN draft saves and submits successfully.
- Existing four navigation-test failures were reproduced on the unchanged main baseline during the initial review; these are outside this change.

## Deployment requirements

Local verification complete; production acceptance is pending. Apply migration `074_cgc_ukzn.sql` using the normal migration runner and deploy both the rebuilt backend and frontend. Preserve existing environment, auth secrets, uploads and databases. There are no auth or notification source changes. PR #79 contains the reviewed Partners/directory and Contact presentation updates; this follow-up completes UKZN submission support. Both must be included in the release.
