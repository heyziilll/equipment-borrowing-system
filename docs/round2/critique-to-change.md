# Round 1 Critique-to-Change — Automated Equipment Borrowing System

**Record status:** Incomplete pending confirmation of the complete formal Round 1 critique list. The C-01 row below records a team-observed registration issue and its development response. The supplied team Messenger discussion is not a formal counterpart critique record, so C-01 must not be represented as independently raised by the counterpart unless the original review record confirms it. Add every formal Round 1 item, including items the team disagreed with.

| Critique ID | Feedback / observation | Decision | GitHub issue | Pull request | Change / response | Evidence and verification | Status |
|---|---|---|---|---|---|---|---|
| C-01 (team-observed; formal Round 1 source unconfirmed) | During team testing of borrower sign-in, a newly created student/faculty account appeared to require administrator approval. The team discussed allowing registration with a valid institutional email, followed by email verification before sign-in. | Accept the registration usability change; retain staff approval for reservation requests. | [Issue #4](https://github.com/heyziilll/equipment-borrowing-system/issues/4) | [PR #1](https://github.com/heyziilll/equipment-borrowing-system/pull/1) | The development branch implements student/faculty registration using an institutional email and requires email verification before sign-in. The administrator approval button/API bypass is removed; reservation requests still require staff approval. | The supplied branch archive contains the updated workflow. The previously supplied GitHub screenshot showed PR #1 open with a conflict in `client/src/main.jsx`. Merge, current deployed behavior, and post-merge verification are not established. Private Messenger screenshots are intentionally not included in the public repository. | Change present in development archive; PR merge and final verification pending. Formal Round 1 provenance unconfirmed. |

## Evidence rules

- Use the original counterpart critique record as the source for every formal Round 1 row. Do not infer or invent reviewer comments from internal team discussion.
- For each formal critique, record the original wording or faithful summary, the team's agree/disagree decision, GitHub issue link, PR link, and either passing verification evidence or the required **Not changed** reason and root README Known Issues entry.
- A code change is not complete evidence until it is merged and the required passing test or screenshot is linked.
- Do not upload private Messenger conversations to the public repository. They may be retained privately as team context, but they do not replace formal review evidence.
