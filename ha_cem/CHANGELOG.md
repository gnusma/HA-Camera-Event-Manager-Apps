# Changelog

## Standalone App 0.9.16 — Discovered snapshot URLs

- Offers camera-advertised still URLs and known Dahua endpoints before
  manual entry. Tries the discovered URLs in order and saves the first
  valid JPEG when saving is selected.
- Tests saved HTTP sources with or without a stored sign-in.

## Standalone App 0.9.15 — Camera snapshot list

- Lists every Home Assistant camera in Camera Snapshots. Search by name
  or entity ID and filter by saved source. Disabled, unavailable and
  unregistered entities retain their discovery status.
- Opens snapshot settings directly under the selected camera, with
  known recorder addresses and channels prefilled when available.
  Shows saved source and sign-in status beside each camera. Batch setup
  remains available in a separate expandable section.

## Standalone App 0.9.14 — Camera Snapshots

- Opens the snapshot tester from More views and Cameras. Tests registered
  Dahua HTTP channels with camera or recorder credentials.
- Accepts complete private HTTP(S) JPEG URLs for manual tests and saves
  their exact path and query for monitoring profiles.
- Offers test-only capture and explicit per-camera sign-in persistence.
  Saved sign-ins can be tested again from their source cards.
- Verifies an optional fallback through a camera configured for RTSP in
  Home Assistant. Saves the working capture method per channel and reuses it
  in monitoring profiles. Events record the method that supplied their JPEG.

## Standalone App 0.9.13 — Monitoring profiles

- Adds a Profiles page with test, edit, duplicate and delete actions for saved
  monitoring profiles. An explicit test uses the saved capture sequence and
  destinations and links to the private test event. Edits are staged until
  applied. Deleting a profile stops its rule and retains its archive.

- Adds configurable triggers with On/Off or false/true transitions in
  Quick Setup. New profiles use one event at a time, a final Security alert
  and a 60-second cooldown after the event.
- Supports explicitly approved shared-range endpoints in the manual HTTP
  snapshot tester for private camera networks.

## Standalone App 0.9.12 — Quick Setup search and thumbnails

- Filters the Camera and Trigger sensor lists as you type part of a name
  or Home Assistant entity ID. Keeps existing selections and sensor groups.
- Shows the latest available thumbnail next to each camera in the camera
  picker and beside the selected camera.

## Standalone App 0.9.11 — Snapshot Tester

- Moves Dahua snapshot testing to a dedicated Cameras submenu.
- Uses Home Assistant registry addresses and known recorder profile channels
  for batch testing. Saves successful sources and shows their URLs without
  credentials.

## Standalone App 0.9.10 — Quick Setup

- Guides a single local camera, an On/Off sensor and a push destination
  through four steps. Tests report the saved snapshot and push submission.
- Offers explicit activation of the saved profile from the review screen.
  The full Wizard remains available through Advanced Setup.
- Tests explicitly mapped Dahua HTTP channels with per-channel progress.
  Validated JPEG sources can be selected in Quick Setup or Advanced Setup.

## Standalone App 0.9.9 — Notification recipients

- Organizes destinations into Mobile push, Email and Other notifications.
  Search and optional identifiers help find a destination without mixing
  registered Companion devices with usable delivery targets.
- Opens the Notifications step of a new disabled draft with the selected
  destination. Unsupported and unavailable targets remain visible separately.

## Standalone App 0.9.8 — Daily thumbnails

- Refreshes camera thumbnails once per Home Assistant calendar day and when
  Refresh discovery is selected. Shows compact batch progress in the toolbar.
- Requests new stills from confirmed local mains cameras. Other cameras can
  display their latest archived frame without a capture request.

## Standalone App 0.9.7 — Camera thumbnails

- Displays a compact still beside the preview button and shares the latest
  still across Cameras, Related Entities and the Monitoring Profile Wizard.
- Adds automatic five-minute refresh for visible, explicitly approved local
  mains cameras. Search can select a set of recorder channels to enable at
  once. Recent stills stay available when refresh is paused or fails.

## Standalone App 0.9.6 — Responsive navigation

- Uses a compact bottom navigation and More menu on phones and a grouped side
  navigation on wider panels. Embedded Ingress uses the Home Assistant header.
- Shows overview counts earlier on small screens and uses a compact Wizard
  step picker. Preserves deep links, Back, discovery status and draft protection.

## Standalone App 0.9.5 — Diagnostic logs

- Added an administrator-only download of the current App session's diagnostics.
- Records startup, Core discovery, API outcomes, frame capture and notification
  delivery. Keeps the latest 1,000 entries in memory and starts empty on restart.

## Standalone App 0.9.4 — Release candidate

- Uses Supervisor Ingress for **Open Web UI** and **Show in sidebar**, with
  Home Assistant admin access and no manually configured pairing key.
- Uses the Core REST and WebSocket APIs directly. Keeps App archive, drafts and
  pauses in the existing App data directory across a same-App upgrade.
- Supports optional certificate-verified TLS SMTP from the App and new
  authenticated Android event links. The first standalone upgrade is manual.

## 0.9.3 — HAOS App bridge and distribution

- Added separate GitHub App Store distribution with independent App versions
  and Supervisor-managed automatic App updates.

- Added an optional HAOS App deployment. The existing native integration
  keeps the sidebar and private event routes, while the App runs monitoring,
  rules, notification policy and archive storage in its own container.
- Added first-start import of a verified archive backup. Existing event and
  frame IDs, draft revisions and active pause deadlines are preserved.
- Compatible App updates use the Supervisor App lifecycle. Initial bridge
  installation and later bridge code updates require a Core restart.

## 0.9.2 — Controls and camera identification

- First numbered Marketplace release under the MIT License.

- Added native Home Assistant Material Design icons to panel actions,
  navigation and Wizard controls.
- Refresh discovery shows progress, completion time or failure.
- Added an on-demand still-image thumbnail for the exact camera entity in
  Cameras and the Wizard. Requires administrator confirmation of a local,
  mains-powered camera and native JPEG support.

## 0.9.1 — Panel navigation and discovery feedback

- Added a Back arrow in the native panel header, including the narrow layout.
  Returns to the previous Home Assistant page or opens the default dashboard
  for direct links.
- Validate the status response by API schema and distinguish an unavailable
  integration, an unsupported response and a discovery failure.

## 0.9.0 — M6 release candidate

- Aligned the integration, frontend, CI installation package and intended
  Marketplace release tag on the same numeric version.
- Added offline backup and verified staging restore for profiles, event
  metadata and indexed JPEGs.
- Rejected duplicate frame index entries before publishing a JPEG.
- Added reproducible installation packaging and a synthetic archive benchmark.

## M5 health, power and locations (0.7.0)

- Added passive camera, host and provider status, persistent outages and
  recovery, battery and solar telemetry, and technical health notification tests.
- Added per-camera capture request budgets, quiet hours with recipient
  exceptions, maintenance, a separate health pause channel and site navigation.
- Migrated the private archive to schema 3 while preserving historical media.

## M4 archive and retention (v0.5.0)

- Added native gallery filters, pagination, private thumbnails, exact event
  annotations and protection.
- Added the Wizard storage probe, disk usage, quotas, retention dry-run,
  confirmed deletion and restart-safe cleanup audit.
- Added bounded read-only snapshot preview from approved local media roots.
- Migrated the M3 event index to schema 2 with stable event and frame IDs.

## M3 events, delivery and pauses (v0.4.0)

- Added explicit capture and delivery mode with native snapshots and existing scripts.
- Added private SQLite event and frame indexing with authenticated exact-event links.
- Added Android security payloads, SMTP JPEG attachments and scoped pause timers.
- Recorded unfinished capture and ambiguous delivery at restart. Existing passive rules retain their modes.

## M2 profiles and passive evaluation (v0.2.0)

- Added committed rule revisions, explicit evaluation and maintenance modes,
  staged edits, and restoration of the previous revision as disabled.
- Added reusable camera and recipient configurations in the Wizard.
- Added typed transition, threshold, attribute, event entity and event-bus
  triggers with camera mapping, conditions, correlation and cooldowns.
- Added dry runs and a recent match view. Capture and delivery remain staged.

## M1 discovery and Wizard (v0.1.0)

- Added live registry and action metadata to the native HA panel, including
  all same-device entity domains and separately labeled suggestions.
- Added the 12-step Quick and Advanced Wizard, disabled drafts and templates,
  stable registry references, revision checks and new-draft defaults.
- Added staged camera power, transport, push, email and pause configuration.
  Monitoring, capture and notification delivery remain unavailable.
- Added synthetic Core fixtures and actual browser and process restart checks.

## M0 foundation (2026-12-03)
- Continued after WSL installation: actual native panel, authorization, navigation/theme/keyboard/menu, reload/removal and full-process restart checks pass on Core 2026.10.4 and 2026.12.0. Added reproducible WSL tooling and screenshot evidence; M0 awaits human review and M1 remains unstarted.
- Added GUI singleton config flow, admin-only native sidebar registration and a protected read-only status endpoint, with explicit unload availability and safe diagnostics.
- Added reproducible TypeScript/Lit bundle, connection/error states, narrow-screen menu event and a clearly labeled 12-step Wizard navigation preview.
- Added portable checks, synthetic component tests, Linux HA fixture suite, CI definition, isolated container configuration and actual-HA browser acceptance harness.
- Documented official API evidence, ADR, exact commands, limitations and rollback. The initial blocked runtime state was resolved by the WSL continuation above. No production changes or release.

## Unreleased — documentation handoff (2026-12-03)
- Exported the specification for the sidebar, wizard, security push, email
  attachments, pause timers, Imou/Reolink power profiles and archive health.
- Added milestone tasks, Codex instructions, proposed module boundaries, API/data design and test traceability.
- Replaced installation-specific entity IDs with synthetic examples in repository-facing copies.
- At handoff: no application code, release, or real tests had been created.
