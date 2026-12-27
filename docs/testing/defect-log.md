# Defect Log — Automated Equipment Borrowing System (EBS)

## Summary Table (Newest First)

| ID | Title | Severity | Priority | Status | Assigned |
| :--- | :--- | :--- | :--- | :--- | :--- |
| DEF-002 | Valid Monday/Tuesday reservation times within 7:30 AM–5:30 PM rejected as outside campus hours (400 Bad Request) | Major | P1 | Open | Nelju Sibo |
| DEF-001 | Registration form does not clear input fields or show post-registration Login / Create Another Account actions after successful submission | Minor | P2 | Open | Nelju Sibo |

---

## Detailed Defect Reports

### DEF-002
- **ID:** DEF-002
- **Title:** Valid Monday/Tuesday reservation times within 7:30 AM–5:30 PM rejected as outside campus hours (400 Bad Request)
- **Found by:** Nelju Sibo, 2026-12-18
- **Test case:** TC-11
- **Build commit:** `<git-commit-hash>`, local dev
- **Environment:** Chrome 131, Windows 11
- **STEPS TO REPRODUCE:**
  1. Log in as student borrower `s1@my.cspc.edu.ph`.
  2. Navigate to `http://localhost:5173/reserve/2`.
  3. Set Pickup date and time to `12/21/2026 10:06 AM` (Monday) and Expected return date and time to `12/22/2026 03:10 PM` (Tuesday).
  4. Enter Academic purpose `"For personal project"`.
  5. Submit the reservation form (`POST /api/reservations`).
- **ACTUAL:** The backend returns `HTTP 400 Bad Request` and the UI displays `"Pickup and return times must be Monday through Saturday, 7:30 AM–5:30 PM campus time."` despite both timestamps falling within valid operating hours.
- **EXPECTED:** The reservation is accepted (`HTTP 201`) with `pending` status because both pickup and return times fall within Monday–Saturday, 7:30 AM–5:30 PM campus time.
- **Severity:** Major (Blocks core reservation workflow during normal morning/afternoon campus hours; likely caused by UTC vs. PST `+08:00` timezone comparison on the backend)
- **Priority:** P1 (Core lending requirement broken; blocks `TC-11` unless shifted to late afternoon)
- **Traces to:** FR-3, INC-2, TC-11
- **Evidence:** `docs/evidence/DEF-002.png`
- **Assigned:** Nelju Sibo
- **Status:** Open
- **Retest:** Pending

---

### DEF-001
- **ID:** DEF-001
- **Title:** Registration form does not clear input fields or show post-registration Login / Create Another Account actions after successful submission
- **Found by:** Nelju Sibo, 2026-12-16
- **Test case:** TC-01
- **Build commit:** `<git-commit-hash>`, local dev
- **Environment:** Chrome 131, Windows 11
- **STEPS TO REPRODUCE:**
  1. Navigate to `http://localhost:5173/register`.
  2. Select `Student` and fill in `Mateo Peñaflor`, `2026-0001`, `BSIT`, `s1@my.cspc.edu.ph`, and password.
  3. Submit the registration form (`POST /api/auth/register`).
- **ACTUAL:** The account is created (`HTTP 201`), but all typed values (including the password) remain inside the input boxes with no clear prompt or buttons to either go to Login or create another account.
- **EXPECTED:** Form fields clear immediately upon successful registration, and a confirmation message appears with clear **"Go to Login"** and **"Create Another Account"** options.
- **Severity:** Minor (Usability / UX issue; workaround is manual refresh or navbar navigation)
- **Priority:** P2 (Improves user flow and reduces accidental duplicate submissions)
- **Traces to:** FR-1, NFR-2, TC-01
- **Evidence:** `docs/evidence/DEF-001.png`
- **Assigned:** Nelju Sibo
- **Status:** Open
- **Retest:** Pending