const request = require("supertest");
const app = require("../app");
const db = require("../config/db");
const { loginAs } = require("./helpers/session");

describe("API Health & Auth", () => {
    test("GET /health responds with database connected", async () => {
        const res = await request(app).get("/health");
        expect([200, 503]).toContain(res.status);
        expect(res.body.checks.database).toBe("connected");
    });

    test("POST /api/auth/login rejects wrong password", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({ email: "s1@my.cspc.edu.ph", password: "wrong-password" });
        expect(res.status).toBe(401);
    });

    test("POST /api/auth/login succeeds with seeded student account", async () => {
        const res = await request(app)
            .post("/api/auth/login")
            .send({ email: "s1@my.cspc.edu.ph", password: "test-password" });
        expect(res.status).toBe(200);
    });

    test("GET /api/reservations rejects unauthenticated requests", async () => {
        const res = await request(app).get("/api/reservations");
        expect(res.status).toBe(401);
    });

    test("Unknown route returns 404 JSON", async () => {
        const res = await request(app).get("/api/does-not-exist");
        expect(res.status).toBe(404);
        expect(res.body.error).toBe("Route not found.");
    });

    test("Student 2 cannot access Student 1's reservation", async () => {
        const s2 = await loginAs("s2@my.cspc.edu.ph");
        const res = await s2.get("/api/reservations/7");
        expect([403, 404]).toContain(res.status);
    });

    test("Student 2 only receives their own notifications", async () => {
        const [[s1User]] = await db.execute(
            "SELECT id FROM users WHERE email = ?",
            ["s1@my.cspc.edu.ph"]
        );
        const [inserted] = await db.execute(
            "INSERT INTO notifications (user_id, type, subject, body) VALUES (?, 'system', 'M2-S1-SECRET', 'Private for s1')",
            [s1User.id]
        );
        try {
            const s2 = await loginAs("s2@my.cspc.edu.ph");
            const res = await s2.get("/api/notifications");
            expect(res.status).toBe(200);
            expect(Array.isArray(res.body.notifications)).toBe(true);
            const leaked = res.body.notifications.find((n) => n.subject === "M2-S1-SECRET");
            expect(leaked).toBeUndefined();
        } finally {
            await db.execute("DELETE FROM notifications WHERE id = ?", [inserted.insertId]);
        }
    });

    test("Student is refused access to staff/admin route with 403", async () => {
        const s1 = await loginAs("s1@my.cspc.edu.ph");
        const res = await s1.get("/api/reports/dashboard");
        expect(res.status).toBe(403);
    });
});