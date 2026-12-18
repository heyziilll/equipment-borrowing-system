# Mutation Check — Final Laboratory 1.2

This document records the three intentional mutations introduced to verify that the automated test suite catches real regressions in validation, ownership scoping, and role-based access control. After each failing test run and screenshot capture, the mutated file was restored with `git restore`.

## Summary

| ID | Category | File & Line | Intentional Mutation | Catching Test | Status |
|---|---|---|---|---|---|
| M1 | Input Validation | `lib/validation.js` (line 5) | Changed `why.length < 5` to `why.length < 3` | `rejects purpose shorter than 5 characters` | Caught (FAIL) |
| M2 | Ownership Query | `server/routes/api.js` (line 599) | Removed `WHERE user_id = ?` from `GET /api/notifications` | `Student 2 only receives their own notifications` | Caught (FAIL) |
| M3 | Role-Based Access | `server/routes/api.js` (line 1359) | Removed `...staffOnly,` middleware from `GET /api/reports/dashboard` | `Student is refused access to staff/admin route with 403` | Caught (FAIL) |

---

## M1 — Validation Mutation
- **File:** `lib/validation.js` (line 5)
- **Change:** Changed minimum purpose length check from `why.length < 5` to `why.length < 3`.
- **Caught by:** `tests/validation.test.js > validateReservation > rejects purpose shorter than 5 characters`
- **Evidence:**
  ![M1 Validation Fail](m1-fail.png)
- **Restored:** `git restore lib/validation.js`

---

## M2 — Ownership Query Mutation
- **File:** `server/routes/api.js` (line 599)
- **Change:** Removed `WHERE user_id = ?` from the `GET /api/notifications` SQL query.
- **Caught by:** `tests/routes.test.js > API Health & Auth > Student 2 only receives their own notifications`
- **Result:** `AssertionError: expected { id: 1, type: 'system', ... } to be undefined`
- **Evidence:**
  ![M2 Ownership Fail](m2-fail.png)
- **Restored:** `git restore server/routes/api.js`

---

## M3 — Role Refusal Mutation
- **File:** `server/routes/api.js` (line 1359)
- **Change:** Removed `...staffOnly,` middleware from `router.get("/reports/dashboard", ...)`.
- **Caught by:** `tests/routes.test.js > API Health & Auth > Student is refused access to staff/admin route with 403`
- **Result:** `AssertionError: expected 200 to be 403 // Object.is equality`
- **Evidence:**
  ![M3 Role Refusal Fail](m3-fail.png)
- **Restored:** `git restore server/routes/api.js`