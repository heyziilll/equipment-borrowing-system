# Round 1 Critique-to-Change — Automated Equipment Borrowing System

**Record status:** Partially documented. The C-01 registration-approval issue is supported by the team's Messenger development discussion and the supplied development-branch code. The Messenger discussion is internal team evidence; it is not, by itself, proof that a counterpart reviewer raised the item during the formal Round 1 critique. Add every formal Round 1 item from the counterpart's actual critique record, including items the team disagreed with.

| Critique ID | Feedback / observation | Decision | GitHub issue | Pull request | Change / response | Evidence and verification | Status |
|---|---|---|---|---|---|---|---|
| C-01 | During team review of the borrower sign-in flow, Junel observed that a newly created account still appeared to require administrator approval. The team discussed that a valid institutional email should be sufficient for account registration, subject to email verification. | Accept the usability change; retain staff approval for reservation requests. | [Issue #4](https://github.com/heyziilll/equipment-borrowing-system/issues/4) | [PR #1](https://github.com/heyziilll/equipment-borrowing-system/pull/1) | The development branch changes student/faculty registration so that users can register with an institutional email and must verify it before signing in. The administrator approval button/API bypass is removed; reservation requests still require staff approval. | `docs/evidence/round1-internal-c01.png` is the supplied Messenger record of the discussion and Hazel's deployment update. The supplied GitHub screenshot showed PR #1 open with a merge conflict in `client/src/main.jsx`; merge and post-merge test evidence are not yet established. | Change present in development archive; PR merge and final verification pending. Formal Round 1 provenance still needs confirmation. |

## Evidence rules

- A team discussion or internal test observation may support the history of a change, but must not be mislabeled as an independent counterpart critique.
- For each formal Round 1 critique, record the original reviewer wording or a faithful summary, the team's agree/disagree decision, issue link, PR link, and either passing verification evidence or the required “Not changed” reason and root README Known Issues entry.
- A code change is not complete evidence until it is merged and the required passing test or screenshot is linked.
