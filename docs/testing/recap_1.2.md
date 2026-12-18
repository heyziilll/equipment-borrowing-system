# Final Laboratory 1.2 — Recap Questions

1. **What does an integration test cover that a unit test does not?**
   An integration test verifies how multiple layers work together — HTTP routing, authentication, CSRF protection, role/ownership middleware, validation, and real database queries — whereas a unit test only checks one isolated function without touching the network or database.

2. **Why must `app.js` export the app instead of calling `listen`?**
   So Supertest can import the Express app directly in memory for automated testing without binding to a fixed port or colliding with a running server (`EADDRINUSE`). `server.js` handles calling `app.listen()` for normal startup.

3. **Why does the helper read the `_csrf` field instead of switching CSRF off in tests?**
   Turning CSRF off disables a real security control during testing, so the tests prove nothing about whether CSRF protection actually works. Reading the hidden `_csrf` value from the form lets tests exercise the app the same way a real user does.

4. **Explain the mutation check in one sentence.**
   A mutation check intentionally introduces small, realistic bugs into the code (such as loosening validation or removing ownership/role checks) to prove that the automated test suite actually catches failures instead of giving false confidence.

5. **Why is 100% coverage not proof of a good suite?**
   Coverage only proves that lines of code were executed — it does not prove that the tests make meaningful assertions, test boundary values, or enforce security rules like ownership and role restrictions.

6. **Name the five inspection roles and the rule about fixes.**
   The five roles are **Author**, **Reader**, **Inspector**, **Recorder**, and **Moderator**. The rule about fixes is **find defects only — never discuss fixes during the inspection**.