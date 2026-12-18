# Final Laboratory 1.1 — Recap Questions

1. **Distinguish error, defect, and failure, with one example of each from your system.**
   - **Error:** A human mistake made while coding or designing (e.g., forgetting to add `WHERE user_id = ?` when writing the notifications SQL query).
   - **Defect:** The actual flaw sitting in the source code as a result of that error (e.g., `GET /api/notifications` querying the `notifications` table without filtering by `req.user.id`).
   - **Failure:** The observable wrong behavior when the system runs (e.g., Student 2 calling `GET /api/notifications` and seeing Student 1's private notification `M2-S1-SECRET`).

2. **Give an example from your system at each of the four testing levels (unit, integration, system, acceptance).**
   - **Unit:** Testing `validateReservation()` in isolation with boundary lengths (4, 5, 255, 256 characters) without touching the database.
   - **Integration:** Running `GET /api/notifications` or `GET /api/reports/dashboard` through Supertest against the `ebs_db_test` database to verify routing, authentication, role middleware, and SQL queries working together.
   - **System:** Running the full app end-to-end in a browser (login -> submit reservation -> view/manage status) and checking HTTP status codes in DevTools.
   - **Acceptance:** Having the group, instructor, or end-user verify during the sprint review/showcase that all "Must" requirements work as expected before deployment.

3. **Why does every test case cite a requirement?**
   So you have **traceability** — you can prove every "Must" requirement is tested, avoid testing things that don't matter, and immediately see which requirement is broken when a test fails.

4. **Give a low-severity, high-priority defect and explain why it is both.**
   A typo in the main login page heading or school name (e.g., "Registar Office" instead of "Registrar Office"). It is **low severity** because it does not break functionality, cause data loss, or expose security, but **high priority** because it is immediately visible on the very first screen during a showcase or demo and looks unprofessional.

5. **What makes a defect report reproducible?**
   Exact **preconditions/account role**, numbered **steps to reproduce** with **exact input data**, the **environment/build** (commit hash, browser, OS), and clearly stated **actual vs. expected results** backed by evidence (screenshot or status code).

6. **Why do AI-generated features need tests written by you, from the requirement?**
   If you write tests by reading the AI-generated code, you end up testing what the AI *wrote* instead of what the system is *supposed* to do — so you risk mirroring the AI's own bugs or blind spots. Writing tests from the requirement independently verifies whether the generated logic actually meets the spec.