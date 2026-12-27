# Source Code Inspection Report — Final Laboratory 1.2

## 1. Inspection Metadata
* **Counterpart Repository:** `https://github.com/emolicia-jpg/equipment-borrowing-system`
* **Commit Inspected:** `2c0041a` (`change the log in form fixing errrors`)
* **Local Clone Path:** `C:\xampp\htdocs\counterpart-ebs`
* **Date of Inspection:** December 28, 2026
* **Primary File Inspected:** `routes/requestRoutes.js` (492 lines)
* **Additional Files Checked:** `views/*.ejs` (escaping check), git commit history (secrets check)

### Inspection Roles
* **Author (Counterpart Group):** [Name]
* **Reader:** [Name]
* **Inspector / Moderator:** [Name]
* **Recorder:** [Name]

---

## 2. 10-Item Inspection Checklist

| # | Checklist Item | Status | Notes / Evidence |
|---|---|---|---|
| **a** | Every SQL query parameterised | **Pass** | All SQL queries in `routes/requestRoutes.js` use `?` placeholders with parameter arrays (including `db.all` and `connection.query` inside transactions). No string interpolation of user input into SQL values was found. |
| **b** | Every user value escaped on output (`<%= %>`, never `<%- %>`) | **Pass** | Checked via `findstr /s /n "<%-" views\*.ejs` across `admin.ejs`, `dashboard.ejs`, `equipment.ejs`, `notifications.ejs`, `report.ejs`, and `request.ejs`. Only `<%- include(...) %>` partials are used; no raw user data is rendered unescaped. |
| **c** | Server-side validation on every input | **Pass** | Positive safe integer checks (`Number.isSafeInteger`), string trimming and max length checks (`purpose.length > 500`, `reason.length > 500`), strict date/time regex (`isValidDate`, `parseDateTime`), past-date rejection (`getPhtDateTime()`), and condition allowlist (`['Returned Good', 'Returned Damaged', 'Returned Lost']`) are implemented on write routes. |
| **d** | Role and ownership checked on every protected route | **Pass** | Every route uses `isAuthenticated`. Mutating routes enforce `authorizeRoles(...)`. Read and write queries scope access by `department_id` (for non-admins) and `user_id` (for `student`/`faculty`). |
| **e** | Errors handled; nothing technical shown to the user | **Pass (with Defect)** | All async transactions and callbacks catch errors, log technical details via `console.error`, and return generic user-friendly HTTP messages. However, post-commit notification/audit failures return HTTP 500 after the database change has already succeeded (see `IN-03`). |
| **f** | No secrets, keys, or credentials in the source or the history | **Pass** | No hard-coded passwords, API keys, or secrets were found in `routes/requestRoutes.js` or the inspected `git log -p` output (passwords use `bcrypt.hash`). |
| **g** | Names say what things are; no dead code | **Pass** | Function and variable names (`isValidDate`, `parseDateTime`, `getPhtDateTime`, `requestScope`, `reservedQty`) are clear and descriptive. No obvious dead code was found in `routes/requestRoutes.js`. |
| **h** | Functions do one thing and fit on one screen | **Fail** | Route handlers in `routes/requestRoutes.js` (e.g., `GET /`, `POST /submit`, `POST /resubmit/:id`, `POST /return/:id`) combine input validation, transactional SQL queries, stock checks, notifications, and audit logging in single 50–80 line functions (see `IN-01`). |
| **i** | AI-generated sections identified and covered by tests | **Fail** | No comments identify whether any sections are AI-generated, and the repository contains no automated test files (`*.test.js` or `tests/` directory) to cover the request workflow logic (see `IN-04`). |
| **j** | Every requirement traceable to code and to a test | **Fail** | While requirements map to route handlers in `routes/requestRoutes.js`, there are no automated tests in the repository to trace requirements to passing test cases (see `IN-04`). |

---

## 3. Defect Findings

| Finding ID | File & Line | Checklist Item | Severity | Description / Evidence |
|---|---|---|---|---|
| **IN-01** | `routes/requestRoutes.js:46-490` | **h** | **Medium** | **Long, multi-responsibility route handlers & duplicated SQL logic:** Several handlers (`GET /`, `POST /submit`, `POST /resubmit/:id`, `POST /return/:id`) exceed one screen and mix validation, transaction management, SQL queries, notifications, and audit logging. Additionally, the reserved-quantity overlap query is duplicated in both `/submit` and `/resubmit/:id`. |
| **IN-02** | `routes/requestRoutes.js:116-175` | **g / c** | **Medium** | **Inconsistent stock validation between `/submit` and `/release/:id`:** In `/submit` and `/resubmit/:id`, availability is calculated using `equipment.total_quantity - reserved_qty`, whereas `/release/:id` decrements `equipment.available_qty` directly. Because `RETURNED_DAMAGED` sets `status = 'Maintenance'` without adjusting `available_qty`, or if stock changes between approval and release, the two checks can diverge. |
| **IN-03** | `routes/requestRoutes.js:186-200`, `248-262`, `292-306`, `335-349`, `417-431`, `482-490` | **e** | **Low** | **HTTP 500 returned after successful DB commit:** In all write routes, `notifyUser()` and `logAudit()` run *after* `db.transaction()` has already committed. If notification or audit logging fails, the endpoint responds with HTTP 500 even though the borrowing request state was already modified in the database. |
| **IN-04** | Repository root / `package.json` | **i, j** | **High** | **No automated tests present:** The counterpart repository lacks a `tests/` directory or `*.test.js` files, so critical business logic (schedule overlap checks, stock deductions, role/department scoping, and return condition updates) has no automated test coverage or requirement-to-test traceability. |

---

## 4. Summary
* **Total Findings Logged:** 4
* **High Severity:** 1 (`IN-04`) | **Medium Severity:** 2 (`IN-01`, `IN-02`) | **Low Severity:** 1 (`IN-03`)
* **Overall Assessment:** The inspected file (`routes/requestRoutes.js`) demonstrates strong security fundamentals—every SQL query is parameterized, output in EJS views is properly escaped, role and department scoping is consistently enforced, and inputs are validated server-side with `FOR UPDATE` row locking inside transactions. The main weaknesses are in maintainability (long route handlers with duplicated SQL), minor state/error-handling inconsistencies after transaction commit, and the absence of automated tests.