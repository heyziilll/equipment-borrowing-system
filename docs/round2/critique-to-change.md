# Round 2 Critique-to-Change Table

## Project: Automated Equipment Borrowing System (EBS)

**Group:** 11  
**Record status:** Provisional. The C-01 entry below documents a team-observed registration issue. The complete formal Round 1 critique received from the counterpart group has not yet been confirmed. Do not treat C-01 as counterpart feedback unless the original review record confirms it.

| Critique ID | Raised in Round 1 | GitHub Issue | What Changed | Evidence |
|---|---|---|---|---|
| C-01 (team-observed; formal Round 1 source unconfirmed) | During team testing, a newly registered student/faculty account appeared to require administrator approval before sign-in. The team discussed allowing borrower registration with a valid institutional email, followed by email verification, while retaining staff approval for reservation requests. | [Issue #4](https://github.com/heyziilll/equipment-borrowing-system/issues/4) | A registration change was prepared on the `development` branch: student/faculty borrowers can register using the applicable institutional email domain and must verify their email before signing in; reservation requests still require custodian/administrator approval. This describes the change in the development work, not a confirmed merge into `master`. | [PR #1](https://github.com/heyziilll/equipment-borrowing-system/pull/1) is shown as **Open** with merge conflicts in the supplied GitHub screenshot. Therefore, it is not evidence of a merged change. The supplied records do not establish a post-merge passing test or final verification. The Messenger discussion is private team context and should not be uploaded to the public repository. |

## Summary

Group 11 has documented one team-observed registration issue and linked it to GitHub Issue #4 and PR #1. The development work describes institutional-email registration and verification for student/faculty borrowers while preserving staff approval for reservation requests. However, the supplied GitHub screenshot shows PR #1 as open with merge conflicts, so the change must not be described as merged or fully verified.

The complete formal Round 1 critique list is still required before this table can be marked complete. Add one row for every actual item in the counterpart group's original feedback, including items the team disagrees with. For each item, provide its GitHub issue and evidence of a merged pull request plus a passing test or screenshot. For an item not changed, state the technical reason and include it in the root `README.md` under **Known issues**.
