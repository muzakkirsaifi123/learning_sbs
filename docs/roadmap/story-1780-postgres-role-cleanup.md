# Story 1780 — Clean up orphaned Postgres roles after a credential scope switch

## Overview

- **Issue:** #1780 (repo `sbs-cloud/sbcp/cloud-platform/backlog/saas-runtime-dev`, project_id 136176)
- **Goal:** A manually-triggered `cleanup` pipeline job that drops Postgres roles the
  postgres-operator intentionally KEPT during a credential-scope switch, once the
  switch is fully rolled out. Idempotent, safe (reassign-owned before drop), never
  touch roles a live workload still depends on.
- **Predecessor:** #1683 introduced the `application`/`namespace` credential scope and
  the keep-the-role-during-switch behaviour this story cleans up.
- **Current phase (2026-09-28, updated):** `ai-status::awaiting_requirements_review`.
  Analysis APPROVED — shivam.yadav gave a `thumbsup` on the updated analysis note
  19658746 at 2026-09-28T08:26Z. Spec MR `!46` opened
  (`sbs-cloud/sbcp/cloud-platform/cloud/misc/kiroDev/specs!46`). Now in requirements phase.
- **Assignee:** mohd-muzakkir.saifi

## Component: postgres-operator (code location)

- The credential-scope / role-keeping logic lives ONLY in the workspace copy:
  `workspaces-postgres-operator-1683/postgres-namespace-user/postgres-operator/`.
- The repo-root `postgres-operator/` is the OLD/predecessor code and has NONE of the
  scope logic. Story notes' bare `pkg/...` paths are relative to the workspace copy.

### Key behaviour verified (with evidence)

- `pkg/controller/postgresuser/postgresuser_controller.go` `reconcileNamespaceScope`
  (app -> ns path): after reassigning the individual role's objects, it sets
  `instance.Status.PostgresRole = ""`, `PostgresGroup = ""`, `PostgresLogin = ""` and
  persists that status. The Postgres role is KEPT but the CR record is ERASED.
  Branch is guarded by `Status.PostgresRole != ""`, so it runs once.
- `pkg/controller/postgrestenantuser/postgrestenantuser_controller.go`:
  - `cleanupOnApplicationScope` (ns -> app path) reassigns shared tenant role objects
    to `<db>-group` owner groups and KEEPS the shared role.
  - `computeTenantUsername(cr)` returns `cr.Namespace` verbatim (role name = namespace).
  - Tenant provisioning sets `Status.PostgresRole = roleName` and
    `Status.CredentialScope = ScopeNamespace` on the PostgresTenantUser CR (durable).
  - `allPostgresUsersMigrated` lists PostgresUser CRs in the ns; a user counts as NOT
    migrated when `Status.PostgresRole == "" || == tenantRole`. Migrated when count 0.
- CRD status fields:
  - `PostgresUserStatus`: Succeeded, PostgresRole, PostgresLogin, PostgresGroup,
    DatabaseName. (PostgresRole/Login/Group cleared on app->ns migration.)
    `PostgresUserSpec.Role` is NOT cleared (requested logical name, not the exact
    provisioned role).
  - `PostgresTenantUserStatus`: Succeeded, PostgresRole, CredentialScope, Databases,
    DatabaseOwners (db -> owner group), Information.
- No "radar" controller/CRD creates Postgres roles this operator manages. `radar` hits
  are unrelated istio/test/docs fixtures. Reviewer's "radar CR" example = ensure roles
  NOT owned by these pipelines/CRDs are never dropped.

## Decisions

- **CENTRAL TECHNICAL FINDING:** pure-CR-state role enumeration is ASYMMETRIC.
  - ns -> app (shared tenant role): findable from CR state
    (namespace name / `PostgresTenantUser.Status.PostgresRole`). WORKS.
  - app -> ns (individual roles): NO CR record survives migration. Pure CR state
    CANNOT find these. This is the exact gap flagged as "Option A cons" in the analysis.

## Reviewer feedback — RESOLVED (2026-09-28)

Reviewer (shivam.yadav) feedback on the analysis (note 19657756):
  1. Identify roles to clean up PURELY from Kubernetes CR state.
  2. Test: validate roles NOT owned by the component pipelines (e.g. radar CR) are
     never cleaned up.
  3. Rename the job generic: `cleanup-postgres-resource`.

Replied (note 19658682): roles come from CR **spec** (only migration-derived roles;
radar/user CRs never included); job renamed to `cleanup-postgres-resource`.

Conflict on point 1 (app->ns CR status cleared) resolved via **Option D** — see below.

## Option D (APPROVED) — spec.role-anchored cleanup

Posted as updated analysis (note 19658746), thumbs-up by shivam.yadav 2026-09-28T08:26Z.
Supersedes earlier Option C (which used owner-group `<db>-group` membership).

- **Key insight:** `PostgresUser.spec.role` SURVIVES a scope switch — only
  `status.postgresRole` is cleared. So app->ns leftovers ARE reachable from CR state
  via `spec.role`, resolving the point-1 conflict without an operator change.
- Cluster-verified: `spec.role: appval-user` -> RDS login role `appval-user-mGiwRr`
  (rolcanlogin=t, member of `appval-db-group`). Same spec.role in different namespaces
  yields DISTINCT suffixed roles (e.g. `way1-user-J5PBkR`, `way1-user-iYrNjg`) -> the
  live-claim filter is MANDATORY.
- **Rollout gate (per direction, from CR status):**
  - ns->app done when every PostgresUser has its OWN role (status.postgresRole set and
    != shared tenant role) = operator's `allPostgresUsersMigrated`.
  - app->ns done when every PostgresUser has `status.postgresRole == ""`.
- **Enumerate roles to drop:**
  - ns->app: shared tenant role name = namespace (derived directly).
  - app->ns: per PostgresUser take `spec.role` + `spec.database`; match `<spec.role>-%`
    in pg_roles scoped to that db; exclude any role a live PostgresUser still claims
    (status.postgresRole); confirm exists.
- **Drop step (corrected):** operator already ran REASSIGN OWNED + DROP OWNED at
  migration, so cleanup does plain `DROP ROLE`. REASSIGN/DROP OWNED only as fallback if
  DROP ROLE fails due to objects created post-migration.
- **Validation before drop:** exists in pg_roles; not live-claimed; in-scope
  (spec.role prefix for app->ns, or namespace for ns->app); dry-run reports only.
- **Delivery (unchanged):** no operator change; two sub-projects one MR each —
  `sbcp-env-setup` (component `cleanup_postgres.py` + `cleanup-postgres-resource`
  entry point + unit tests under `test/components/cleanup/`) and `sbcp-env-pipeline`
  (manual `purge`-stage job + CHANGELOG). when: manual, idempotent, dry-run. Execution
  via in-cluster K8s Job using admin creds (no new Python DB dep).
- **Fallback if spec.role scoping insufficient:** small operator change to record the
  exact kept role name in CR status.

## Open Items

- Story now at `ai-status::awaiting_requirements_review`. Next: requirements doc/review
  in spec MR `!46` (`sbs-cloud/sbcp/cloud-platform/cloud/misc/kiroDev/specs!46`).
- Job/CLI entry-point name is `cleanup-postgres-resource` (must match across
  sbcp-env-setup pyproject.toml and sbcp-env-pipeline job).

## References

- Issue: https://gitlab.sbs-software.com/sbs-cloud/sbcp/cloud-platform/backlog/saas-runtime-dev/-/issues/1780
- `workspaces-postgres-operator-1683/postgres-namespace-user/postgres-operator/pkg/controller/postgresuser/postgresuser_controller.go`
- `workspaces-postgres-operator-1683/postgres-namespace-user/postgres-operator/pkg/controller/postgrestenantuser/postgrestenantuser_controller.go`
- `workspaces-postgres-operator-1683/postgres-namespace-user/postgres-operator/pkg/apis/db/v1/postgresuser_types.go`
- `workspaces-postgres-operator-1683/postgres-namespace-user/postgres-operator/pkg/apis/db/v1/postgrestenantuser_types.go`
- `workspaces-postgres-operator-1683/postgres-namespace-user/postgres-operator/pkg/config/config.go`
