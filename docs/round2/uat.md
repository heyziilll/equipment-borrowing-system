# User Acceptance Testing (UAT) — Equipment Borrowing System

**Course:** CCIT 106  
**Project:** Automated Equipment Borrowing System (EBS)  
**Group:** 11  
**Test environment:** Deployed EBS public HTTPS URL — [insert verified live URL]  
**Build / commit tested:** [record commit or deployment identifier]  
**UAT status:** Preparation template — sessions have not yet been recorded in this file.

## 1. UAT purpose and rules

UAT checks whether intended users can complete their real Equipment Borrowing System tasks without coaching. The application is being tested, not the participant.

- Recruit **two or three people who match actual EBS user roles**. Prefer at least one student borrower and one staff member (custodian). A faculty borrower may be the third participant.
- Do not use groupmates as UAT participants unless they independently qualify as intended users and are not helping the participant complete the task.
- Tell each participant the session takes about 15 minutes, participation is voluntary, and their name will not be recorded.
- Use a dedicated test account and fictional records only. Do not use real student names, IDs, email addresses, or personal records.
- Give the participant the goal below, then remain silent. Do not tell them which button, menu, or page to use.
- Record completion, elapsed time, hesitations longer than about five seconds, wrong turns, questions asked aloud, and any failure. If the participant is stuck for more than two minutes, mark that task **Not completed** and move on.
- After each task ask: **“What was confusing?”** and **“What did you expect to happen?”**
- Turn every observed finding into a defect or enhancement in the team's defect log, with severity and priority. Link the defect from this UAT record.

## 2. Participant invitation script

> Hi! Our group is testing the Equipment Borrowing System. Could you try one task that matches how students/faculty/staff would normally use it? It should take about 15 minutes. We are testing the system, not you. Your name will not be recorded, and you can stop at any time. We will give you a goal and observe how the system works without guiding you through it. We will use fictional demo information only.

## 3. Task cards — use only the card matching the participant's real role

### UAT task: Student borrower

**Goal to read aloud (do not add button instructions):**

> You have an upcoming class activity and need to borrow an available piece of equipment. Find an item that fits your need, submit a reservation for the provided fictional schedule and purpose, then find out the current status of your request.

**Test data to prepare before the session:** A dedicated fictional student account and a demo equipment item confirmed available in the test environment. Do not record the password in this file.

**Expected observations (not instructions to the participant):** The participant can identify suitable equipment and availability, provide a valid pickup/return schedule and purpose, submit the reservation, and locate its status. A newly submitted request is expected to await custodian/administrator approval; submission is not the same as an approved checkout.

### UAT task: Faculty borrower

**Goal to read aloud:**

> You need equipment for an upcoming class demonstration. Find a suitable available item, request it for the provided fictional schedule, and check whether the request has been approved or is still awaiting review.

**Test data to prepare:** A dedicated fictional faculty account and a demo equipment item confirmed available in the test environment.

**Expected observations:** The participant understands the equipment details and availability, submits a reservation with a valid schedule and purpose, and locates the request status/notification. Do not coach.

### UAT task: Custodian / staff

**Goal to read aloud:**

> A borrower has requested equipment for an upcoming activity. Find the pending reservation for the fictional borrower provided to you, review the request and equipment availability, and decide whether it should be approved or declined. If you decline it, provide a clear reason.

**Test data to prepare:** A dedicated fictional custodian account and a pre-created pending reservation belonging to a fictional test borrower. Make sure the test record is safe to approve/decline and will not affect actual campus inventory.

**Expected observations:** The participant can locate the pending request, understand its details, take the appropriate approval/decline action, and confirm the recorded outcome. If approved, do not treat that as a physical checkout; checkout/return is a separate staff workflow.

## 4. Individual session record

Copy this section once per participant. Use anonymous labels such as `UAT-P01`; never enter the participant's name.

### Participant [UAT-P01]

- Date / time: [actual date and time]
- Anonymous participant label: [UAT-P01 / P02 / P03]
- Intended role: [Student / Faculty / Custodian]
- Device and browser: [actual device / browser]
- Build / live deployment: [commit or deployment identifier]
- Task given verbatim: [paste the exact goal shown above]
- Result: [Completed / Not completed]
- Time taken: [minutes and seconds]

| Timestamp | Observation type | What happened (objective wording) | Participant quote (anonymous) | Defect / enhancement link |
|---|---|---|---|---|
| [mm:ss] | Hesitation / wrong turn / question / failure / success | [What was seen; no interpretation presented as fact] | [Exact short quote or None] | [DEF-xxx / issue URL / pending] |

**After-task question — “What was confusing?”**  
[Record answer]

**After-task question — “What did you expect to happen?”**  
[Record answer]

**Observer notes:** [Record relevant context; do not coach or identify the participant.]

**Evidence:** [Screenshot path, if permitted; invented data only. Never include names, IDs, emails, or credentials.]

---

## 5. UAT summary — complete after all sessions

| Participant | Intended role | Task completed? | Time taken | Findings recorded | Defect / enhancement IDs |
|---|---|---|---|---|---|
| UAT-P01 | [role] | [Yes/No] | [mm:ss] | [count] | [IDs or None] |
| UAT-P02 | [role] | [Yes/No] | [mm:ss] | [count] | [IDs or None] |
| UAT-P03 (if used) | [role] | [Yes/No] | [mm:ss] | [count] | [IDs or None] |

- Participants: **[actual count; at least two intended users]**
- Tasks attempted: **[actual count]**
- Tasks completed: **[actual count]**
- Completion rate: **[completed ÷ attempted × 100]%**
- Median task time: **[calculate from actual recorded times]**
- Total hesitations / wrong turns / questions: **[actual count]**
- Defects produced: **[actual count and IDs]**
- Enhancements produced: **[actual count and IDs]**
- Worst finding and impact: **[actual observation]**
- Change made or planned: **[link issue / PR; do not claim merged unless merged]**

## 6. Follow-up and traceability

Every finding from these sessions must be entered in the group's defect log or enhancement tracker with severity, priority, reproduction details, and a link back to this UAT record. Critical and P1 findings must be triaged for closure and retested. Minor findings may be deferred with a clear reason and added to README `Known issues` when appropriate.
