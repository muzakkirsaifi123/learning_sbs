# Postgres Namespace-Scope User (Story #1683 / #1780)

## Decisions

### KEY BEHAVIOR CHANGE — namespace-scope user status (remember for ALL testing/checks)
In **namespace scope**, the postgres-operator now sets a PostgresUser's status to the
**namespace name** (the shared tenant role), NOT empty:
- `status.postgresRole  = <namespace>`  (e.g. `qa-test`)
- `status.postgresLogin = <namespace>`
- `status.postgresGroup = ""`

This applies to BOTH fresh namespace users and users migrated app->namespace.
Previously (old code) these were left EMPTY. Do NOT assume empty anymore.

Implications to remember when testing or reading logs:
- A fresh namespace-scope user, after reconcile, shows `postgresRole = <namespace>` (not "").
- A migrated app->namespace user ends with `postgresRole = <namespace>` (role KEPT, objects reassigned).
- `kubectl get postgresuser -o yaml` in namespace scope → expect role/login = the namespace.

### Coupled guards that depend on this value (all already aligned)
File: `workspaces-postgres-operator-1683/postgres-namespace-user/postgres-operator/pkg/controller/postgresuser/postgresuser_controller.go`
- namespace scope (`reconcileNamespaceScope`): outer guard `if postgresRole != instance.Namespace`;
  inner `if postgresRole != ""` reassigns a real leftover role; then sets role/login = namespace.
- application-scope creation guard: `if postgresRole == "" || postgresRole == instance.Namespace`
  (so a migrated-back user re-provisions its own individual role, overwriting the namespace value;
  `== ""` still needed for a brand-new app-scope user's first reconcile).

File: `.../postgres-operator/pkg/controller/postgrestenantuser/postgrestenantuser_controller.go`
- `allPostgresUsersMigrated`: a user is NOT migrated if `postgresRole == "" || == tenantRole`.
  Compatible: a user still on the namespace role counts as not-migrated.

File (cleanup, separate repo): `workspaces/postgres-role-cleanup/sbcp-env-setup/sbcp_env_setup/components/cleanup/cleanup_postgres_resource.py`
- `_rollout_complete` namespace scope: `all(_status_role(u) == namespace)` (NOT `== ""`).
- `_rollout_complete` application scope: `all(_status_role(u) != "")`
  (NOTE: looser than operator's `!= "" && != namespace`; a not-yet-reprovisioned user still on
  the namespace role is counted rolled-out here — potential subtle mismatch, flagged, not changed).
- `_live_claimed_roles`: protects whatever `postgresRole` holds (namespace value OR individual role),
  so an in-use role is never dropped.

### Test expectations updated
`.../postgresuser/postgresuser_namespace_scope_test.go`:
- namespace-scope fresh user and migration tests now expect `postgresRole == namespace`,
  `postgresLogin == namespace`, `postgresGroup` empty (NOT BeEmpty on role).

## Open Items
- Operator `go test ./pkg/controller/postgresuser/...` must be re-run after the app-scope guard
  change (`== "" || == namespace`) — an existing app-scope test may need its expectation updated.
- Decide whether to tighten the cleanup's application-scope gate from `!= ""` to
  `!= "" && != namespace` to exactly match the operator's "migrated" definition.
- Operator CHANGELOG entry for the status-records-namespace change (recommended).

## References
- Branch: feat/pg-update-1780 (operator) ; cleanup on postgres-role-cleanup workspace.
- computeTenantUsername(cr) returns cr.Namespace → shared role name == namespace (why instance.Namespace is the correct value).


---
## Cross-Namespace Access Bug & Fix (2026-10-19)

### Issue Discovered
**Bug:** PostgreSQL's default `CREATE DATABASE` grants CONNECT to PUBLIC. Any authenticated user can CONNECT to any database (though they cannot READ/WRITE data).

This violates the isolation intent of both application scope and namespace scope.

### Evidence
- `SELECT datacl FROM pg_database WHERE datname='mytest-db-spec';`
- Shows: `=Tc/"mytest-db-spec-group"` — the `=Tc` means PUBLIC has CONNECT+TEMP privileges.

### Fix Applied
File: `workspaces-postgres-operator-1683/postgres-namespace-user/postgres-operator/pkg/postgres/database.go`

```go
// Added constant
REVOKE_CONNECT_PUBLIC = `REVOKE CONNECT ON DATABASE "%s" FROM PUBLIC`

// Added in CreateDB() after ALTER_DB_OWNER
_, err = db.Exec(fmt.Sprintf(REVOKE_CONNECT_PUBLIC, database))
```

### Why This Fix Works for Both Scopes
- Both namespace-scope (`postgrestenantuser_controller.go`) and application-scope (`postgresuser_controller.go`) explicitly GRANT CONNECT to their users.
- Revoking PUBLIC only removes the default "everyone can connect" — legitimate users still get access via explicit grants.

### Manual Test Plan (BEFORE fix — current bug behavior)
#### Application Scope Tests:
| Step | Command | Expected Result |
|------|---------|-----------------|
| 1.9 | radar → qa-test CONNECT | ✅ Works (BUG) |
| 1.10 | radar → qa-test SELECT | ❌ Permission denied (correct) |
| 1.11 | radar → qa-test INSERT | ❌ Permission denied (correct) |
| 1.12 | qa-test → radar CONNECT | ✅ Works (BUG) |
| 1.13 | qa-test → radar SELECT | ❌ Permission denied (correct) |

#### Namespace Scope Tests:
| Step | Command | Expected Result |
|------|---------|-----------------|
| 2.2 | radar tenant → qa-test CONNECT | ✅ Works (BUG) |
| 2.3 | radar tenant → qa-test SELECT | ❌ Permission denied (correct) |
| 2.4 | qa-test tenant → radar CONNECT | ✅ Works (BUG) |

### After Fix Expected Behavior
All cross-namespace CONNECT attempts should fail with: `FATAL: permission denied for database "xxx"`

### Related Radar Tests
- `test_namespace_scope_user_accesses_databases_with_different_schemas` (line ~732)
- `test_namespace_scope_user_accesses_noconvention_database` (line ~795)
- These tests are blocked by unrelated password auth issue for `qa-test` user.

