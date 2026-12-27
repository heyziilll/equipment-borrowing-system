# Round 2 Critique — Counterpart Group (Equipment Borrowing System)
---

## 1. Round 1 Critique Verification

| Original Critique | Verification Result | Evidence |
|---|---|---|
| Missing CSRF protection on state-changing forms | CSRF middleware and token validation were added. | Issue #41; PR #58; `tests/routes.test.js` |
| Students could access another student's borrowing request by changing the record ID. | Backend ownership validation was added, with unauthorized requests expected to return 403 or 404. | Issue #42; PR #60; `TC-SEC-01_Student_Request_Isolation.png` |
| Overlapping reservation schedules were allowed for the same equipment. | Server-side reservation overlap validation was added. | Issue #43; PR #62; `TC-REQ-04_Overlapping_Reservation.png` |
| Lack of automated regression testing. | Vitest tests and mutation checks were added. | Issue #44; PR #64; `docs/testing/test-run.txt` |
| Equipment return review and quantity restoration needed clearer tracking. | A quick return review workflow was added. | Issue #45; PR #66; `TC-RET-01_Mark_as_Returned.png` and `TC-RET-02_Quantity_Restoration.png` |

## 2. Critique Findings

### Finding R2-01 — Reservation Ownership Verification

**Steps**
1. Log in using an authorized student test account.
2. Open a reservation belonging to that account.
3. Change the reservation ID to another test user's record ID.
4. Check the server response and whether the other reservation details are accessible.

**Result:** The counterpart's Round 1 records document an ownership-validation correction through PR #60. Unauthorized access is expected to return HTTP 403 or 404. The deployed behavior still needs direct confirmation.

**Violates:** Broken Access Control and reservation ownership requirements if unauthorized records remain accessible.

**Severity:** No new vulnerability confirmed from the available repository evidence.

**Recommend:** Verify the ownership check on the deployed application using two authorized test accounts and retain the actual response as evidence.

---

### Finding R2-02 — Purpose Field Input Validation

**Steps**
1. Log in using an authorized borrower test account.
2. Open the equipment reservation form.
3. Enter a reasonably over-limit value in the Purpose field.
4. Enter the harmless test string `<script>alert('XSS')</script>`.
5. Submit the form and inspect how the input is handled when displayed.

**Result:** The available review record does not establish whether the deployed application rejects overlong input or safely handles the script string. These behaviors require verification before a vulnerability can be confirmed.

**Violates:** Input validation, data integrity, and cross-site scripting prevention requirements if unsafe input is accepted or executed.

**Severity:** Not assigned; dependent on the actual test result.

**Recommend:** Apply server-side length validation and safely encode user-provided text before displaying it.

---

### Finding R2-03 — Authentication Cookie Security

**Steps**
1. Log in using an authorized test account.
2. Open the browser Developer Tools.
3. Navigate to Application and select Cookies.
4. Inspect the authentication cookie's HttpOnly, Secure, and SameSite attributes.
5. Check the production authentication configuration.

**Result:** The available screenshots do not establish the actual cookie attributes of the deployed counterpart system. The live configuration must be inspected before identifying a session-security issue.

**Violates:** Secure session management and authentication requirements if the required cookie protections are missing.

**Severity:** Not assigned; dependent on the actual cookie configuration.

**Recommend:** Configure HttpOnly cookies, enable Secure for HTTPS deployments, apply an appropriate SameSite policy, and require a strong production JWT secret.

---

## 3. Additional Security Checks

| Security Check | Expected Result |
|---|---|
| CSRF Protection | Requests without a valid CSRF token should be rejected. |
| SQL Injection | The test input `' OR 1=1 --` should not bypass authentication. |
| Role-Based Access | Ordinary users should not access staff or administrator pages. |
| Overlong Input | Excessive input should be rejected through appropriate validation. |
| Round 1 Fixes | Previously reported issues should remain corrected in the deployed application. |

## 4. Testing Summary

| Category | Result |
|---|---:|
| Round 1 Issues Reviewed | 5 |
| Round 1 Fixes Documented | 5 |
| New Confirmed Vulnerabilities | 0 from the available evidence |
| Critical Findings | 0 confirmed |
| Major Findings | 0 confirmed |
| Minor Findings | 0 confirmed |
| Additional Live Checks Requiring Evidence | 3 |

## 5. Overall Evaluation

The counterpart's repository documents several improvements made after the Round 1 critique, including CSRF protection, reservation ownership validation, reservation conflict checking, automated tests, and an improved return review workflow.

The main areas requiring further verification are reservation ownership enforcement, purpose field input handling, and authentication cookie security on the deployed application.

These checks are important because the system manages borrower information, equipment reservations, and staff operations. Any additional issue should be reported only after it has been reproduced and supported by evidence.

## 6. Recommendations

1. Recheck reservation ownership restrictions on the deployed application.
2. Verify server-side validation and safe handling of borrower input.
3. Inspect authentication cookie attributes in the deployed environment.
4. Repeat the CSRF, SQL injection, and role-access checks using authorized test accounts.
5. Retain screenshots and actual test responses for every confirmed finding.
