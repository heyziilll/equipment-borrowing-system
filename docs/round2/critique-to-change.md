# Round 1 Critique-to-Change — Equipment Borrowing System

**Course:** CCIT 106  
**Project:** Automated Equipment Borrowing System (EBS)  
**Group:** 11  
**Round:** 2

## Purpose

This document records the actual feedback received by Group 11 during the Round 1 peer review and tracks the changes made in response.

Every critique must have a corresponding GitHub issue, an implementation decision, and supporting evidence. For changed items, the required evidence includes a merged pull request and a passing test or screenshot. Do not invent feedback, issue numbers, pull requests, test results, or screenshots.

**Current progress:** One Round 1 critique (C-01) has been confirmed and documented. The GitHub tracking issue has been created. Its implementation and verification evidence are not yet fully complete.

## Critique-to-change table

| **Critique ID** | **Original Round 1 critique (quote or faithful summary)** | **GitHub issue** | **Decision / what changed** | **Pull request** | **Test or screenshot evidence** | **Status** |
|---|---|---|---|---|---|---|
| C-01 | Students and faculty needed administrator approval after creating an account. | [Issue #4 — Track verification of student and faculty registration change](https://github.com/heyziilll/equipment-borrowing-system/issues/4) | Registration and borrower email-verification changes are present in the development branch. The intended behavior allows students and faculty with valid institutional email addresses to register without waiting for administrator approval. Email verification remains required before signing in. Reservation requests still require staff approval. | [PR #1 — Add testing note to README](https://github.com/heyziilll/equipment-borrowing-system/pull/1) — **Open, not merged.** | Related commits in PR #1: `b5eca14` — Update borrower login and role email validation; `f6f0d79` — Require program/email verification for borrowers. Group 11 Messenger discussion contains a deployment confirmation. Actual registration and email-verification test evidence is still pending. | Issue created; implementation reported; merge and test evidence pending. |

## Implementation notes

Hazel confirmed in the Group 11 Messenger discussion that the registration and authentication changes were deployed to Render.

The reported updated behavior is:

1. Students and faculty can register without waiting for administrator approval.
2. Users must verify their institutional email before signing in.
3. Reservation requests still require staff approval.
4. The removal of the administrator approval button and API bypass was included in the update.

The related development commits are visible in the commit history of Pull Request #1:

- `b5eca14` — Update borrower login and role email validation.
- `f6f0d79` — Require program/email verification for borrowers.

**Important:** Pull Request #1 is still open and has not been merged. The presence of the commits and a deployment announcement does not, by itself, prove that the required tests have passed.

Issue #4 was created after Round 1 to document and track the confirmed feedback. It was not an issue opened during the original peer review.

## Evidence requirements for C-01

Before marking C-01 complete, attach or link the following:

- [x] Confirmed Round 1 feedback recorded in this document.
- [x] GitHub tracking issue created: [Issue #4](https://github.com/heyziilll/equipment-borrowing-system/issues/4).
- [ ] Pull request merged into the agreed target branch.
- [ ] Passing test or screenshot showing student and faculty registration without administrator approval.
- [ ] Passing test or screenshot showing institutional email verification is required before signing in.
- [ ] Evidence that the updated behavior is available on the deployed system.
- [ ] Retest results recorded and linked to the issue.

## Remaining Round 1 critiques

Every other actual critique received by Group 11 during Round 1 must be added here.

At the time of this update, C-01 is the confirmed critique documented in this file. The remaining peer-review feedback still needs to be checked against the original Round 1 review notes or messages.

Do not treat internal discussions, suggestions from groupmates, or unrelated development tasks as Round 1 peer-review feedback unless they were actually raised by the reviewing group.

For each additional critique, add one row to the table above and include:

- Original feedback or faithful summary.
- GitHub issue number or link.
- Decision and technical reason.
- Pull request link and merge status.
- Passing test or screenshot evidence.
- Final status.

If an item was not changed, write **Not changed**, explain the technical reason, and add it to the root README's **Known Issues** section.

## Completion rule

This document is complete only when every actual Round 1 critique received by Group 11 has been accounted for.

For each changed item:

- Provide its GitHub issue link.
- Provide its merged pull request.
- Provide a passing test or screenshot as evidence.
- Confirm that the fix works as expected.

For each item that was not changed:

- Clearly write **Not changed**.
- Explain the technical reason.
- Add it to the root README's **Known Issues** section.

Do not mark an item complete based only on a deployment announcement, an open pull request, or an implementation claim.

**Current document status:** Work in progress — C-01 is documented, but its required merge and verification evidence remain pending.
