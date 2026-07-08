# HoldStuff Product Specification

## Paid Product Being Replaced

Relativity Legal Hold, Everlaw, Logikcull, Exterro, and Onna.

## User Pain And Pricing / Lock-In Problem

Legal teams pay high per-matter, per-custodian, and data-volume fees just to preserve notices, track acknowledgements, document collection scope, and export defensible audit packets. The most valuable evidence of reasonable preservation effort is usually trapped in vendor timelines, proprietary exports, and matter-specific workspaces.

## Anti-Lock-In Headline

Run defensible legal holds from local files, with every notice, custodian response, collection, and audit event exportable on demand.

## Exact User Workflows

- Open the dashboard and review active matters, acknowledgement gaps, upcoming escalations, collection status, and recent audit activity.
- Create or edit a matter with jurisdiction, status, outside counsel, owner, risk tier, preservation deadline, and narrative scope.
- Add custodians with department, manager, system ownership, acknowledgement status, escalation date, and notes.
- Draft and track hold notices by matter, target cohort, sent date, due date, version, language, and delivery status.
- Record collections for custodians or systems, including source, date range, collection owner, chain-of-custody notes, status, and export location.
- Manage data sources under hold with system owner, connector/path, retention override, preservation status, and notes.
- Track review tasks and escalation work until each matter has defensible closure evidence.
- Archive or restore operational records without losing audit history.
- Import a workspace JSON snapshot and export all collections as JSON / CSV plus a full matter packet.

## Data Model

- Workspace: organization name, default hold language, escalation policy, jurisdictions, custodians owners, local session.
- Matters: title, matter type, owner, outside counsel, jurisdiction, risk tier, status, preservation deadline, scope, tags, timestamps, archive state.
- Custodians: matter relation, name, email, department, manager, acknowledgement status, escalation date, notes.
- Notices: matter relation, title, audience, version, sent date, due date, delivery status, language summary, notes.
- Collections: matter and custodian relation, source, date range, status, collection owner, chain-of-custody notes, export path.
- Data sources: matter relation, system, owner, connector or path, preservation status, retention override, notes.
- Tasks: matter relation, owner, status, priority, due date, notes.
- Activity: actor, action, entity type, entity id, metadata, created timestamp.

## Must-Have Screens

- Dashboard with computed preservation metrics, matter status breakdown, priority queue, recent audit activity, and data exits.
- Matters workbench with search, filters, sorting, create, edit, archive, restore, export, and detail inspection.
- Custodians workbench with acknowledgement and escalation filters.
- Notices workbench with version, due date, delivery status, and matter filters.
- Collections workbench with chain-of-custody and export-path tracking.
- Data sources workbench with retention override and preservation status tracking.
- Tasks workbench for review/escalation completion.
- Workspace settings for local hold policy, jurisdictions, owners, and deployment context.
- Import workspace JSON flow and per-entity JSON / CSV exports.

## Local / Self-Hosted Behavior

- Runs with Node 24 using local JSON persistence and no paid SaaS credentials.
- Uses `HOLDSTUFF_DATA` to relocate the durable store for mounted volumes or backups.
- Keeps workflow history in a local audit activity feed.
- Supports unlimited matters, custodians, notices, collections, and exports by default.
- Exports every collection as JSON and CSV plus one full workspace JSON snapshot.

## Acceptance Criteria

- Users can create, inspect, edit, archive, and restore every core entity.
- Users can search, filter, and sort collection tables.
- Dashboard metrics are computed from local persisted records.
- Workflow actions mutate real persisted state and append audit activity.
- Settings updates persist and are included in exports.
- Importing a workspace JSON snapshot replaces local operational data and logs the import.
- Empty, loading, error, and validation states are present for core flows.
- No core workflow requires a third-party paid credential.
- Secret scan, lint scan, tests, typecheck, and build pass before publishing.

## Validation Commands

```bash
npm install
npm run typecheck
npm run lint
npm test
npm run build
npm run secret-scan
```

Rendered validation should load `http://127.0.0.1:4190`, verify dashboard content, select an active matter, run the escalation workflow action, and confirm console health.

## GitHub Publishing Expectations

- Confirm `gh api user --jq .login` returns `JoshuaStorm1017` before any GitHub write.
- Set local git config to `user.name=JoshuaStorm1017` and `user.email=JoshuaStorm1017@gmail.com`.
- Run validation and no-secret scan immediately before committing.
- Create or update public repo `JoshuaStorm1017/holdstuff`.
- Push only this Codex-owned directory after validation succeeds.
