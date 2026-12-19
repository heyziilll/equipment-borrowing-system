# Counterpart System Security Review — Working Record

**Status:** Not yet performed. Complete this record during the authorized 30-minute review of the counterpart group's live system. Do not record a vulnerability without reproducing it.

For each check, record the counterpart project, date/time, reviewer, exact steps, actual result, screenshot or other evidence, violated principle, severity, and recommendation. Use test accounts and data approved for the review. Do not access or alter real users' data.

| Check | Test target | Steps / evidence to record | Finding | Severity | Recommendation |
|---|---|---|---|---|---|
| CSEC-01 | Change record IDs in URLs (IDOR) | Sign in as an ordinary test user; change a test record ID to another test user's record; record response and whether unauthorized data is exposed. | Pending review | — | Pending review |
| CSEC-02 | Remove CSRF token from a saved form submission | Capture an authorized test form request, remove the CSRF token, replay it; record whether the server rejects the request. | Pending review | — | Pending review |
| CSEC-03 | Overlong input | Submit input exceeding documented limits using a test account; record server-side validation and response. | Pending review | — | Pending review |
| CSEC-04 | Script text in text fields | Submit the harmless string `<script>alert(1)</script>` in a designated test field; check that it is safely encoded and never executes. | Pending review | — | Pending review |
| CSEC-05 | SQL injection string at login | Submit the test string `' OR 1=1 --` as a username/email value; verify authentication is not bypassed and no data is exposed. | Pending review | — | Pending review |
| CSEC-06 | Privileged URL as ordinary user | Sign in as a normal test user and request known privileged URLs directly; record status and data visibility. | Pending review | — | Pending review |
| CSEC-07 | Recheck counterpart Round 1 items | Repeat each documented Round 1 issue and record fixed / still reproducible with evidence. | Pending review | — | Pending review |

## Finding detail template

- **Finding ID:**
- **Counterpart system / group:**
- **Exact URL / endpoint:**
- **Date and environment:**
- **Steps to reproduce:**
- **Expected result:**
- **Actual result:**
- **Evidence file/link:**
- **Violated security principle:**
- **Severity / priority:**
- **Recommendation:**
