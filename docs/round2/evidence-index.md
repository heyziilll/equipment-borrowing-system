# Act 1.4 Evidence Index — EBS

This index distinguishes existing project context from evidence that must still be collected during Act 1.4. Do not treat a template, draft, or internal team conversation as proof that a formal activity was completed.

| Evidence file / source | What it supports | What it does not prove |
|---|---|---|
| GitHub Issue #4 | Traceability record for the C-01 registration behavior. | It does not, by itself, prove that C-01 was raised by the counterpart during the formal Round 1 critique, or that the change was merged and verified. |
| GitHub PR #1 | Proposed development-branch changes, including the email-verification registration flow. | The previously supplied screenshot showed an open PR with a conflict in `client/src/main.jsx`; it does not prove a successful merge. Confirm the live PR status before claiming otherwise. |
| `docs/evidence/DEF-002.png` (in the supplied master archive) | Existing screenshot associated with the DEF-002 reservation-time defect. | It does not prove that a candidate fix passed regression tests or that the deployed application is corrected. |
| `docs/evidence/DEF-001.png` and related TC-01 evidence (in the supplied master archive) | Existing evidence associated with the registration-form usability defect. | It does not prove the defect is fixed. |
| `GROUP11HaNiJu copy.pdf` (original planning document, 9 pages; supplied separately) | Original purpose, stakeholder roles, interview/observation findings, functional requirements, use cases, inclusive requirements, and AI verification log. | It is planning evidence, not proof that each planned feature is implemented or tested. |
| `docs/round2/uat.md` | UAT task prompts and session-record structure. | A blank template is not evidence of completed UAT. |
| `docs/round2/critique-draft.md` | Security-review checklist for the counterpart system. | A blank checklist is not evidence that the review was performed or that vulnerabilities were found. |

## Original requirements to use as the UAT baseline

The supplied planning PDF identifies student borrowers, faculty instructors, and equipment custodians/laboratory technicians as primary users/operators. Its functional requirements include searchable real-time inventory (FR-2), reservation requests with pickup/return times and academic purpose (FR-3), QR/barcode checkout and return (FR-4), condition/damage recording (FR-5), reminders (FR-6), overdue handling (FR-7), and usage/damage reports (FR-8). Use only features that actually exist in the deployed test build when preparing a participant task; do not promise a feature that is not available.

## Privacy note

Private Messenger group-chat screenshots are intentionally excluded from the public repository. Use formal GitHub issues, pull requests, commits, test results, and authorized evidence instead.
