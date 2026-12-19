# Act 1.4 Evidence Index — EBS

This index distinguishes existing project context from evidence that must still be collected during Act 1.4.

| Evidence file / source | What it supports | What it does not prove |
|---|---|---|
| `docs/evidence/round1-internal-c01.png` | Messenger discussion in which Junel identifies the new-account administrator-approval behavior, Hazel confirms it, and Hazel reports deployment of institutional-email verification with staff approval retained for reservations. | It does not independently prove this was a formal counterpart Round 1 critique, nor does it prove the PR was merged or the deployed behavior passed a controlled retest. |
| `GROUP11HaNiJu copy.pdf` (original planning document, 9 pages; supplied separately) | Original system purpose, stakeholder roles, interview/observation findings, functional requirements, use cases, inclusive requirements and AI verification log. Use as baseline for UAT and sprint review. | It is planning evidence, not proof that each planned feature is implemented or tested. |
| GitHub PR #1 screenshot supplied in chat | At the time of the screenshot, PR #1 was open and GitHub reported a conflict in `client/src/main.jsx`. | It does not establish the current PR status or a successful merge. |
| `docs/round2/uat.md` | UAT task prompts and session recording structure. | A blank template is not evidence of completed UAT. |
| `docs/round2/critique-draft.md` | Security-review checklist for the counterpart system. | A blank checklist is not evidence that the review was performed or that vulnerabilities were found. |

## Original requirements to use as the UAT baseline

The supplied planning PDF identifies student borrowers, faculty instructors, and equipment custodians/laboratory technicians as primary users/operators (pages 2–3). Its functional requirements include searchable real-time inventory (FR-2), reservation requests with pickup/return times and academic purpose (FR-3), QR/barcode checkout and return (FR-4), condition/damage recording (FR-5), reminders (FR-6), overdue handling (FR-7), and usage/damage reports (FR-8). Use only features that actually exist in the deployed test build when preparing a participant task; do not promise a feature that is not available.
