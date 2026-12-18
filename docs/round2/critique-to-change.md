# Round 1 Critique-to-Change — Equipment Borrowing System

**Course:** CCIT 106  
**Project:** Automated Equipment Borrowing System (EBS)  
**Group:** 11  
**Round:** 2

## Purpose

This document records the actual feedback received by Group 11 during the Round 1 peer review and tracks the changes made in response.

Every critique must have a GitHub issue, an implementation decision, and supporting evidence. Do not invent feedback, issue numbers, pull requests, test results, or screenshots.

## Critique-to-change table

| Critique ID | Original Round 1 critique | GitHub issue | Decision / what changed | Pull request | Test or screenshot evidence | Status |
|---|---|---|---|---|---|---|
| C-01 | Students and faculty needed administrator approval after creating an account. | [Issue #4](https://github.com/heyziilll/equipment-borrowing-system/issues/4) | Registration was updated to allow students and faculty with valid institutional email addresses to register without administrator approval. Email verification is still required before signing in. Reservation requests still require staff approval. | [PR #1](https://github.com/heyziilll/equipment-borrowing-system/pull/1) — Open, not merged. | Related commits: b5eca14 and f6f0d79. Deployment was reported, but actual registration and email-verification test evidence is still pending. | Implementation reported; verification pending. |

## Implementation notes

Hazel confirmed in the Group 11 Messenger discussion that the registration and authentication changes were deployed to Render.

The reported updated behavior is:

1. Students and faculty can register without administrator approval.
2. Users must verify their institutional email before signing in.
3. Reservation requests still require staff approval.
4. The administrator approval button and API bypass were removed in the update.

PR #1 remains open and has not been merged. A deployment announcement alone does not prove that all required tests have passed.

## Evidence requirements for C-01

- [x] Confirmed Round 1 feedback documented.
- [x] GitHub tracking issue created: Issue #4.
- [ ] Required pull request merged.
- [ ] Passing test or screenshot showing registration without administrator approval.
- [ ] Passing test or screenshot showing email verification before sign-in.
- [ ] Deployment evidence confirming the updated behavior.
- [ ] Retest results recorded.

## Remaining Round 1 critiques

Add one row for every other actual critique received by Group 11 during Round 1.

At the time of this update, C-01 is the confirmed critique documented here. The remaining feedback must still be checked against the original Round 1 peer-review notes or messages.

Do not include internal discussions or assumptions as peer-review feedback unless they were actually raised by the reviewing group.

For every additional critique, record:

- Original feedback or faithful summary.
- GitHub issue link.
- Decision and technical reason.
- Pull request and merge status.
- Passing test or screenshot evidence.
- Final status.

For any item not changed, write "Not changed", explain the technical reason, and add it to the root README's Known Issues section.

## Completion rule

This document is complete only when every actual Round 1 critique has been accounted for.

For each changed item, provide its GitHub issue, merged pull request, and passing test or screenshot evidence.

For each item not changed, explain why and record it in the root README's Known Issues section.

Do not mark an item complete based only on a deployment announcement or an open pull request.

**Current status:** Work in progress. C-01 is documented, but its required merge and verification evidence remain pending.
