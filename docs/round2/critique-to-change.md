
# Round 1 Critique-to-Change — Equipment Borrowing System

**Course:** CCIT 106  
**Project:** Automated Equipment Borrowing System (EBS)  
**Group:** 11  
**Round:** 2

## Purpose

This document records the actual feedback received during the Round 1 peer review and explains how Group 11 addressed each item.

Every critique must be supported by its corresponding GitHub issue, implementation decision, pull request, and test or screenshot evidence. Do not invent feedback, issue numbers, pull requests, test results, or screenshots.

## Critique-to-change table

| Critique ID | Original Round 1 critique (quote or faithful summary) | GitHub issue | Decision / what changed | Merged PR | Test or screenshot evidence | Status |
|---|---|---|---|---|---|---|
| C-01 | Students and faculty needed administrator approval after creating an account. | To be linked | Updated registration so students and faculty with valid institutional email addresses can register without waiting for admin approval. Email verification is still required before signing in. Reservation requests still require staff approval. | To be linked | Group 11 GC deployment confirmation and actual registration/email-verification test evidence. | Implemented; evidence review pending. |

## Implementation notes

Hazel confirmed in the Group 11 Messenger discussion that the registration and authentication changes were deployed to Render.

The updated behavior is:

1. Students and faculty can register without administrator approval.
2. Users must verify their institutional email before signing in.
3. Reservation requests still require staff approval.
4. The removal of the admin approval button and API bypass was included in the update.

## Evidence requirements

Before marking C-01 complete, attach or link:

- The relevant Round 1 peer-review feedback.
- The GitHub issue associated with the improvement.
- The merged pull request, if applicable.
- A passing test or screenshot showing the updated registration and email-verification behavior.
- Deployment evidence confirming the updated version is live.

## Remaining Round 1 critiques

Add one row for every other actual critique received by Group 11 during Round 1.

Do not add assumptions or internal discussions as peer-review feedback unless they were actually raised by the reviewing group.

For each additional critique, document:

- Original feedback or faithful summary.
- GitHub issue number or link.
- Decision and technical reason.
- Merged pull request or N/A with explanation.
- Passing test or screenshot evidence.
- Final status.

## Completion rule

This document is complete only when every actual Round 1 critique has been accounted for.

For each changed item, provide the merged pull request and passing test or screenshot evidence.

For an item that was not changed, write **Not changed**, explain the technical reason, and add it to the root README's **Known Issues** section.

Do not mark an item as complete based only on a deployment announcement.
