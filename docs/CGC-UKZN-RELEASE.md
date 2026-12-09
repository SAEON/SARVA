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

Production accepted by the operator on 9 December 2026; details and evidence limits are recorded below. Apply migration `074_cgc_ukzn.sql` using the normal migration runner and deploy both the rebuilt backend and frontend. Preserve existing environment, auth secrets, uploads and databases. There are no auth or notification source changes. PR #79 contains the reviewed Partners/directory and Contact presentation updates; this follow-up completes UKZN submission support. Both must be included in the release.

## Production handover — 9 December 2026 (SAST)

Release: PR #80 merged as `33b1b37a757caaf64f47039caeccf8ee1de86568`, atomically incorporating PR #79 and complete UKZN support. The server previously ran `e1a1d15`, so this release also includes the previously merged About, Explore, Contact and Partners updates, including Explore filtering and scroll restoration; the accumulated release is not solely cosmetic.

Operator terminal output confirms:
- Database archive verified, CGC uploads copied and rollback images retained under `/home/marc/sarva-backups/before-ukzn-20261209-080001`. Backup marker: `/var/backups/sarva-ukzn-backup.txt`.
- Backend and frontend builds passed with running container IDs unchanged during the build stage.
- Migration `074_cgc_ukzn.sql` applied; the saved-affiliation constraint includes all eight centre codes.
- Backend updated and candidate frontend prepared on 8090 while the previous live frontend remained on 8091. Prepared candidate ID: `36d20e5eaa2b365654bfde78a7b40219c58079e9e453868a7c103a1e72037182`.
- Frontend recovery backup: `/var/backups/sarva-frontend-bluegreen/20261209-060838`; rollback tag: `sarva-frontend:rollback-bluegreen-20261209-060838`.

After receiving the switch and health-check commands, the operator reported “ok all working” and requested handover/cleanup. Production acceptance is operator-reported: the final switch status, per-endpoint results and individual authenticated-flow results were not pasted into this chat. Before release, server output showed the Lab, tracker, WEF and databases running, and Lab PostGIS responded with 3.6.4.

Preserve the latest frontend/backend rollback images, both frontend slots, database volumes, CGC uploads, configuration and recovery backups. Authentication and notification implementation files are unchanged by the UKZN completion. Do not replace Lab, notice board, tracker, WEF, Martin or database services for cleanup.

Cleanup is pending operator confirmation. Limit it to unused Docker build cache older than 24 hours; compare running container IDs and check SARVA, CGC API, WEF, Lab, tracker and PostGIS before and after. Do not run image/volume/system pruning or remove backups. Keep the release rollback images above. This documentation update requires no application rebuild or deployment.

## Cleanup confirmed — 9 December 2026 (SAST)

Operator terminal output confirms the prescribed cleanup completed: unused Docker build cache older than 24 hours reclaimed 337.1 MB. Running container IDs remained unchanged. All seven HTTP checks returned 200: SARVA homepage, health and CGC work API; WEF Nexus; Lab homepage and health; and El Niño tracker. The Lab database returned PostGIS 3.6.4. All images, latest rollback references, persistent volumes, uploads and recovery backups were retained. No runtime services were replaced during cleanup. These endpoint checks supplement the operator's prior acceptance; they do not independently exercise authenticated login, submissions or notifications. No further cleanup is required for this release.
