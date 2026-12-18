# Defect Triage Exercise — Campus Document Request System

## Prioritized Fix Schedule (16-Hour Window Across 3 Members)

Total estimated effort for all 15 defects is **27.75 hours**, requiring at least **11.75 hours** to be deferred. Security/privacy vulnerabilities (RA 10173), credential leaks, and showcase-blocking functional failures are scheduled first.

| Order | ID | Defect Summary | Severity | Priority | Est. (h) | Running Total (h) | Decision |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **H-01** | IDOR: Student can open any other student's request by changing the URL id (`/requests/:id`) | Critical | P1 | 2.00 | **2.00** | **FIX** |
| **2** | **H-04** | Failed login attempts write the typed plaintext password to the server log | Critical | P1 | 1.00 | **3.00** | **FIX** |
| **3** | **H-11** | Database unreachable error exposes full stack trace, file paths, and DB user | Critical | P1 | 1.00 | **4.00** | **FIX** |
| **4** | **H-05** | Request form has no CSRF token; saved copy submits from another site (`/requests/new`) | Major | P1 | 2.00 | **6.00** | **FIX** |
| **5** | **H-07** | Pressing F5 after submitting files a second, identical request (`/requests`) | Major | P1 | 1.50 | **7.50** | **FIX** |
| **6** | **H-14** | Staff queue shows submission times 8 hours behind (UTC instead of Philippine time) | Major | P1 | 2.00 | **9.50** | **FIX** |
| **7** | **H-02** | Login page heading reads `"Registar Office"` (`/login`) | Trivial | P1 | 0.25 | **9.75** | **FIX** |
| **8** | **H-09** | Staff queue takes 9 seconds to load with 500 requests (violates NFR-01 ≤ 2s) | Major | P2 | 4.00 | **13.75** | **FIX** |
| **9** | **H-08** | In CSV export, names with `ñ` appear garbled when opened in Excel (`/admin/export`) | Minor | P2 | 2.00 | **15.75** | **FIX** |
| --- | --- | **--- 16-HOUR BUDGET CUTOFF (0.25h remaining; no remaining task fits) ---** | --- | --- | --- | --- | --- |
| **10** | **H-12** | Logout is a GET link, so any page can log the user out with an image tag | Minor | P3 | 1.00 | 16.75 | **DEFER** |
| **11** | **H-10** | Stylesheet removes focus outlines on every page | Major | P3 | 0.50 | 17.25 | **DEFER** |
| **12** | **H-06** | Request status is shown by colour alone; pills carry no text (`/requests`) | Minor | P3 | 1.50 | 18.75 | **DEFER** |
| **13** | **H-13** | Long purpose pushes the request table off the screen on phones (`/requests`) | Minor | P3 | 1.00 | 19.75 | **DEFER** |
| **14** | **H-03** | Monthly report crashes with 500 error when a month has no requests (`/admin/reports/monthly`) | Major | P4 | 3.00 | 22.75 | **DEFER** |
| **15** | **H-15** | Bulk import of student accounts fails over 1,000 rows (planned next semester) | Minor | P4 | 5.00 | 27.75 | **DEFER** |

---

## Deferral Justifications

- **H-12 (1.0h):** Deferred because forced logout via a GET link causes temporary inconvenience rather than data loss or exposure, and converting logout triggers to POST forms exceeds the remaining 0.25 hours.
- **H-10 (0.5h):** Deferred because the 16-hour budget is exhausted after resolving data exposure and showcase-blocking defects, though restoring CSS `:focus` outlines will be prioritized immediately post-showcase.
- **H-06 (1.5h):** Deferred because users can still infer request status contextually during the live demo, whereas fixing data exposure and duplicate submissions takes precedence.
- **H-13 (1.0h):** Deferred because the Round 2 showcase is presented on desktop browsers where the request table renders without horizontal overflow.
- **H-03 (3.0h):** Deferred because the monthly report is only used by the office head at month-end and the showcase database already contains seeded requests for the current month.
- **H-15 (5.0h):** Deferred because bulk importing over 1,000 student accounts is a next-semester feature excluded from the Round 2 showcase scope and consumes nearly one-third of the total sprint budget.

---

## Known Issues Entry (for Laboratory 16 `README.md`)

The following six deferred defects are documented under **Known Issues** in `README.md` with temporary workarounds:
- **H-12:** Logout currently uses a GET route; avoid opening untrusted external tabs while logged in.
- **H-10:** Focus outlines are suppressed by global CSS; a keyboard-focus stylesheet patch is scheduled post-showcase.
- **H-06:** Status badges rely on color styling; view request details to confirm exact status text.
- **H-13:** Long purpose strings may cause horizontal scrolling on narrow mobile viewports; view on desktop/tablet screens.
- **H-03:** Generating `/admin/reports/monthly` for an empty month returns HTTP 500; ensure at least one request exists in the selected month before exporting.
- **H-15:** Bulk account import supports up to 1,000 rows per upload; split larger CSV imports into batches of 1,000 or fewer.