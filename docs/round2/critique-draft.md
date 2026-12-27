# Round 2 Critique — Counterpart Group (Equipment Borrowing System)

---

## 1. Round 1 Critique Verification

| Original Critique | Verification Result | Evidence |
|---|---|---|
| Missing CSRF protection on state-changing forms | CSRF middleware and token validation were documented as implemented. | Issue #41; PR #58; `tests/routes.test.js` |
| Students could access another student's borrowing request by changing the record ID. | Backend ownership validation was documented in `routes/requestRoutes.js`, with unauthorized access expected to return 403 or 404. | Issue #42; PR #60; `TC-SEC-01_Student_Request_Isolation.png` |
| Overlapping reservation schedules were allowed for the same equipment. | Server-side date overlap validation and centralized validation helpers were added. | Issue #43; PR #62; `tests/validation.test.js` |
| Lack of automated regression testing. | Vitest test files and mutation checks were added. | Issue #44; PR #64; `docs/testing/test-run.txt` |
| Equipment return review and quantity restoration needed clearer tracking. | A quick return review workflow was documented and added. | Issue #45; PR #66; `TC-RET-01_Mark_as_Returned.png`; `TC-RET-02_Quantity_Restoration.png` |

## 2. Round 2 Review Findings

### R2-01 — Reservation Ownership and Access Control

**Steps**
1. Log in using an authorized student test account.
2. Open a reservation belonging to that account.
3. Change the reservation ID to another test user's record ID.
4. Check whether the other reservation can be accessed.

**Result:** The Round 1 documentation shows that backend ownership validation was added. Unauthorized access is expected to return HTTP 403 or 404. Live retesting is still required to confirm the deployed behavior.

**Violates:** Broken Access Control and reservation ownership requirements if unauthorized records remain accessible.

**Severity:** No new vulnerability confirmed.

**Recommendation:** Retest the ownership restriction using two authorized test accounts and retain the actual response as evidence.

---

### R2-02 — Purpose Field Validation and XSS Handling

**Steps**
1. Log in using an authorized borrower test account.
2. Open the equipment reservation form.
3. Enter an over-limit value in the Purpose field.
4. Enter the harmless test string `<script>alert('XSS')</script>`.
5. Submit and inspect how the input is handled when displayed.

**Result:** The available repository review does not establish whether overlong input is rejected or whether the script string is safely escaped. No new vulnerability is confirmed without the actual test result.

**Violates:** Input validation, data integrity, and cross-site scripting prevention requirements if unsafe input is accepted or executed.

**Severity:** Not assigned.

**Recommendation:** Apply server-side length validation and safely encode user-provided content before displaying it.

---

### R2-03 — Authentication Session Cookie Security

**Steps**
1. Log in using an authorized test account on the counterpart's deployed application.
2. Open browser Developer Tools.
3. Navigate to Application and select Cookies.
4. Inspect the authentication cookie's HttpOnly, Secure, and SameSite attributes.
5. Check the production authentication configuration.

**Result:** The available repository screenshots do not establish the deployed cookie attributes. Live inspection is required before identifying a session-security issue.

**Violates:** Secure session management and authentication requirements if required cookie protections are missing.

**Severity:** Not assigned.

**Recommendation:** Use HttpOnly cookies, enable Secure for HTTPS deployments, configure an appropriate SameSite policy, and require a strong production JWT secret.

---

## 3. Additional Security Checks

| Security Check | Expected Result | Review Status |
|---|---|---|
| CSRF Protection | Requests without a valid CSRF token should be rejected. | Live verification required |
| SQL Injection | The test input `' OR 1=1 --` should not bypass authentication. | Live verification required |
| Role-Based Access | Ordinary users should not access staff or administrator pages. | Live verification required |
| Overlong Input | Excessive input should be rejected through validation. | Live verification required |
| Round 1 Fixes | Previously reported issues should remain corrected on the deployed application. | Live verification required |

## 4. Testing Summary

| Category | Result |
|---|---:|
| Round 1 Critique Items Reviewed | 5 |
| Round 1 Fixes Documented | 5 |
| New Confirmed Vulnerabilities | 0 from repository evidence |
| Critical Findings Confirmed | 0 |
| Major Findings Confirmed | 0 |
| Minor Findings Confirmed | 0 |
| Additional Security Checks | 5 |

## 5. Overall Evaluation

The counterpart's repository documents several improvements following the Round 1 critique. These include CSRF protection, reservation ownership validation, overlapping reservation prevention, automated regression testing, and an improved equipment return review workflow.

The main areas for further review are reservation ownership enforcement, input validation and XSS handling, and authentication session security.

The documented changes provide a basis for checking whether the reported issues have been addressed. The corresponding live application must still be tested before any new security vulnerability can be confirmed.

## 6. Recommendations

1. Verify reservation ownership restrictions on the deployed application.
2. Check server-side validation and safe handling of borrower input.
3. Inspect authentication cookie attributes in the production environment.
4. Repeat the CSRF, SQL injection, and role-based access checks using authorized test accounts.
5. Keep screenshots and actual test responses as evidence for every confirmed finding.
