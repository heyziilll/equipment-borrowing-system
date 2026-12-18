# Round 2 Critique Draft — Counterpart Group's System

**Course:** CCIT 106  
**Reviewing group:** Group 11 — Equipment Borrowing System  
**Counterpart group:** [insert assigned group]  
**Counterpart system:** [insert system name]  
**Authorized live URL:** [insert URL supplied by instructor / counterpart group]  
**Review date and window:** [record actual date and 30-minute window]  
**Status:** Preparation template — no counterpart-system findings have been observed or verified in this file.

## Rules of engagement

- Test only the counterpart group's system assigned by the instructor and only within the agreed 30-minute review window.
- Use only accounts and test data authorized for the exercise. Do not access real personal records, change or delete real data, disrupt service, brute-force credentials, scan unrelated hosts, or continue after the authorized scope ends.
- Use harmless, reversible test records. For any test that could change data (for example, a CSRF form submission), agree on a safe test record first and clean it up only with the system owner's permission.
- Report the system and reproducible facts, never attack or mock the group or its members.
- A suspected issue is not a confirmed finding until the steps, observed result, and evidence support it.

## Required review passes from the handout

| Check | Safe test method | Actual result / evidence | Finding ID |
|---|---|---|---|
| Change record IDs in URLs | With an authorized ordinary test account, try only an approved test record belonging to another test account. Confirm the system denies access without disclosing data. | [Not tested yet — record actual result] | [R2-xx / None] |
| Saved form without CSRF token | Use a harmless test form and approved test record. Remove the token from a saved copy and submit only within the agreed safe test scope. Confirm the server rejects the request and no record changes. | [Not tested yet] | [R2-xx / None] |
| Over-long input | Enter a reasonably over-limit value in appropriate text fields using test data. Confirm validation is clear and the application remains stable. Do not flood the service. | [Not tested yet] | [R2-xx / None] |
| Script text in text fields | Use the harmless literal `<script>alert(1)</script>` in an authorized test field. Check whether it is safely displayed as text and never executes. Do not attempt data theft or persistence. | [Not tested yet] | [R2-xx / None] |
| SQL injection string at login | Make one controlled test using the handout's string `' OR 1=1 --` in the authorized test login form. Confirm authentication is not bypassed. Do not automate or repeat attempts. | [Not tested yet] | [R2-xx / None] |
| Privileged URLs as ordinary user | Using an ordinary test account, open documented privileged URLs. Confirm access is denied and no privileged data/action is exposed. | [Not tested yet] | [R2-xx / None] |
| Recheck counterpart's Round 1 items | Verify each item from the counterpart's Round 1 critique/commit evidence on the live system. | [Not tested yet] | [R2-xx / None] |

## Finding log

Create one finding per confirmed issue. Every finding must contain all five required elements: exact steps, result/evidence, what requirement or security principle it violates, severity, and a concrete recommendation.

### Finding [R2-01] — [Short factual title]

- **Target page / feature:** [URL path and feature; omit secrets and personal data]
- **Test account role:** [authorized test role; no real name]
- **Preconditions:** [test data and state]
- **Exact reproduction steps:**
  1. [Step 1]
  2. [Step 2]
  3. [Step 3]
- **Expected result:** [safe/authorized behavior]
- **Actual result:** [what actually happened; do not speculate]
- **Evidence:** [screenshot path or recording reference; redact identifiers]
- **Requirement / principle violated:** [specific requirement, e.g. ownership authorization, CSRF protection, input validation, output encoding, role authorization]
- **Severity:** [Critical / Major / Minor / Trivial] — [reason]
- **Priority:** [P1 / P2 / P3 / P4] — [reason]
- **Concrete recommendation:** [specific fix]
- **Counterpart's Round 1 status:** [fixed / not fixed / unable to verify / not applicable]

## Summary

- Authorized review time used: [actual duration]
- Checks completed: [actual count]
- Confirmed findings: [actual count and IDs]
- Checks not completed and reason: [list]
- Most significant confirmed finding: [ID and concise summary, or None]

Do not invent a vulnerability or mark a test as passed without carrying it out and recording evidence.
