# Round 1 Critique-to-Change — Equipment Borrowing System

**Course:** CCIT 106  
**Project:** Automated Equipment Borrowing System (EBS)  
**Group:** 11  
**Round:** 2

## Purpose

This document records the actual feedback received by Group 11 during the Round 1 peer review and tracks the improvements made in response.

Every critique must be supported by a GitHub issue, an implementation decision, and test or screenshot evidence. Do not invent feedback, issue numbers, pull requests, test results, or screenshots.

## Critique-to-change table

| Critique ID | Original Round 1 critique | GitHub issue | Decision / what changed | Pull request | Test or screenshot evidence | Status |
|---|---|---|---|---|---|---|
| C-01 | Students and faculty needed administrator approval after creating an account. | [Issue #4](https://github.com/heyziilll/equipment-borrowing-system/issues/4) | Registration was updated so students and faculty with valid institutional email addresses can register without waiting for administrator approval. Email verification is still required before signing in. Reservation requests still require staff approval. | [PR #1](https://github.com/heyziilll/equipment-borrowing-system/pull/1) — Open, not merged. | Group 11 reported successful manual functional testing on the deployed EBS. Registration and email-verification behavior worked smoothly. Actual test screenshots should be attached as supporting evidence. | Functional testing passed; PR merge and screenshot evidence pending. |

## Implementation notes

Hazel confirmed in the Group 11 Messenger discussion that the registration and authentication changes were deployed to Render.

The updated behavior is:

1. Students and faculty can register without administrator approval.
2. Users must verify their institutional email before signing in.
3. Reservation requests still require staff approval.
4. The administrator approval button and API bypass were removed in the update.

Related development commits:

- `b5eca14` — Update borrower login and role email validation.
- `f6f0d79` — Require program/email verification for borrowers.

The Group 11 member reported that the registration and email-verification functionality was tested successfully on the deployed system.

**Pull request status:** PR #1 remains open and has not been merged. A successful functional test does not mean the pull request has been merged.

## Evidence requirements for C-01

- [x] Actual Round 1 feedback documented.
- [x] GitHub tracking issue created: [Issue #4](https://github.com/heyziilll/equipment-borrowing-system/issues/4).
- [x] Registration and email-verification functionality manually tested successfully, as reported by Group 11.
- [ ] Attach actual screenshots of the successful tests.
- [ ] Review and merge the required pull request into the agreed target branch.
- [ ] Record the final merged PR link.
- [ ] Verify the deployed version after the merge.

## Remaining Round 1 critiques

Every other actual critique received by Group 11 during Round 1 must be added to the table.

C-01 is the confirmed critique currently documented. The remaining peer-review feedback must be checked against the original Round 1 peer-review notes or messages.

Do not include internal discussions, suggestions from groupmates, or assumptions as peer-review feedback unless they were actually raised by the reviewing group.

For every additional critique, include:

- Original feedback or faithful summary.
- GitHub issue link.
- Decision and technical reason.
- Pull request link and merge status.
- Passing test or screenshot evidence.
- Final status.

For any item that was not changed, write **Not changed**, explain the technical reason, and add it to the root README's **Known Issues** section.

## Completion rule

This document is complete only when every actual Round 1 critique has been accounted for.

For each changed item, provide:

- GitHub issue link.
- Merged pull request.
- Passing test or screenshot evidence.
- Confirmation that the updated behavior works correctly.

For each item that was not changed:

- Clearly write **Not changed**.
- Explain the technical reason.
- Add the item to the root README's **Known Issues** section.

Do not mark an item complete based only on a deployment announcement, an open pull request, or an implementation claim.

**Current status:** C-01 documented and functionally tested. Required merge and supporting screenshot evidence remain pending. Other Round 1 feedback still needs to be accounted for.

