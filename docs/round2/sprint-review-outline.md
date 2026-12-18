# 15-Minute Sprint Review Outline — Equipment Borrowing System

**Course:** CCIT 106  
**Group:** 11  
**System:** Automated Equipment Borrowing System (EBS)

Use the instructor's exact 15-minute agenda. Replace every bracketed field with actual project facts. Do not claim a PR was merged, a defect was fixed, a UAT session occurred, or a live demonstration succeeded unless it is supported by evidence.

| Time | Required agenda | Speaker notes / evidence to prepare |
|---:|---|---|
| 0:00–3:00 | What was planned for Weeks 11–17 and what was delivered | [Planned items] / [Delivered items with issue, PR, test or demo evidence] |
| 3:00–6:00 | What was not delivered and why | [Undelivered items, reason, impact, and honest next step] |
| 6:00–10:00 | Critique-to-change table, row by row | Open `docs/round2/critique-to-change.md`; show the Round 1 item, issue, change/decision, merged PR, and evidence for each row. |
| 10:00–12:00 | UAT results: completion rate, worst finding, what changed | Open `docs/round2/uat.md`; report actual participant count, completion rate, median time, findings, and linked defects. |
| 12:00–14:00 | Known issues and the risk most concerning for the rematch | Show README `Known issues`; explain the highest remaining risk and why it remains. |
| 14:00–15:00 | Show one fix live on the deployed URL | Demonstrate one already-merged, verified fix. Prepare a local fallback if the live URL is unavailable. |

## Rehearsal checklist

- [ ] All six agenda items fit within 15 minutes.
- [ ] Every Round 1 critique item has a row and traceable evidence.
- [ ] All Critical and P1 defects are closed and retested; `npm test` is green on `main`.
- [ ] UAT metrics are based on actual sessions with intended users, not groupmates acting as users.
- [ ] README Known issues is updated and honest.
- [ ] One merged fix is ready to demonstrate on the live URL.
- [ ] A local fallback is ready; repository, test suite, critique table, AI log, and deployed system are available.
